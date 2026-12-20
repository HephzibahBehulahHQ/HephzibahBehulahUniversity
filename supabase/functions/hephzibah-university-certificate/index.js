const origin = 'https://hephzibahbehulahuniversity.hephzibahbehulah.com';
const headers = {
  'Access-Control-Allow-Origin': origin,
  'Access-Control-Allow-Headers': 'authorization, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Cache-Control': 'no-store'
};
const reply = (status, data = {status:'unavailable'}) => Response.json(data,{status,headers});

async function parse(request) {
  const reader = request.body.getReader();
  const bytes = new Uint8Array(512);
  let length = 0;
  while (true) {
    const {value,done} = await reader.read();
    if (done) break;
    if (length + value.length > bytes.length) { await reader.cancel(); throw Error(); }
    bytes.set(value,length);
    length += value.length;
  }
  const input = JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes.subarray(0,length)));
  if(input?.action==='mine'&&Object.keys(input).length===1)return {mine:true};
  if(input?.action==='check'&&Object.keys(input).length===2&&typeof input.code==='string'&&
    /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(input.code))return {lookup_code:input.code};
  throw Error();
}

Deno.serve(async request => {
  if (request.headers.get('origin') !== origin) return reply(403);
  if (request.method === 'OPTIONS') return new Response(null,{status:204,headers});
  if (request.method !== 'POST') return reply(405);
  const authorization = request.headers.get('authorization');

  if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') return reply(415);
  const input = await parse(request).catch(() => null);
  if (!input) return reply(400);
  const base = Deno.env.get('SUPABASE_URL');
  const key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  try {
    let body;
    if(input.mine){
      if(!authorization?.startsWith('Bearer '))return reply(401);
      const auth=await fetch(base+'/auth/v1/user',{
        headers:{authorization,apikey:Deno.env.get('SUPABASE_ANON_KEY')},
        redirect:'error',signal:AbortSignal.timeout(6000)
      });
      if(!auth.ok)return reply(auth.status>=500?503:401);
      const user=await auth.json();
      if(!user.id||user.is_anonymous!==false||!user.email_confirmed_at)return reply(403);
      body={identity_id:user.id};
    }else body={lookup_code:input.lookup_code};
    const rpc='ee101_certificate';
    const result = await fetch(base+'/rest/v1/rpc/'+rpc,{
      method:'POST',redirect:'error',signal:AbortSignal.timeout(8000),
      headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json',
        'Content-Profile':'hephzibah_university','Accept-Profile':'hephzibah_university'},
      body:JSON.stringify(body)
    });
    if (!result.ok) return reply(503);
    const data = await result.json();
    if(!['valid','revoked','held','unknown'].includes(data.status))return reply(503);
    if(!input.mine||data.status==='unknown')return reply(200,{status:data.status});
    return reply(200,{status:data.status,code:data.code,issuedAt:data.issuedAt});
  }catch{return reply(503)}
});
