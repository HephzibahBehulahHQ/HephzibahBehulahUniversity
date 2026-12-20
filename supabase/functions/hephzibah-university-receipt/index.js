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
  const bytes = new Uint8Array(8192);
  let length = 0;
  while (true) {
    const {value,done} = await reader.read();
    if (done) break;
    if (length + value.length > bytes.length) { await reader.cancel(); throw Error(); }
    bytes.set(value,length);
    length += value.length;
  }
  const input = JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes.subarray(0,length)));
  if(input?.action==='latest' && Object.keys(input).length===1) return {};
  if(input?.action!=='submit'||!Number.isSafeInteger(input.attempt)||input.attempt<1||input.attempt>2147483647||
     Object.keys(input).length!==3||!input.evidence||typeof input.evidence!=='object'||
     Object.keys(input.evidence).length!==2) throw Error();
  const {answers,reason}=input.evidence;
  if(!Array.isArray(answers)||answers.length!==4||
     !answers.every(x=>typeof x==='string'&&/^[0-9]{1,8}([.][0-9]{1,8})?$/.test(x))||
     typeof reason!=='string'||!reason.trim()||reason.length>1200||reason.includes('\u0000'))throw Error();
  return {requested_attempt:input.attempt,payload:{answers,reason:reason.trim()}};
}

Deno.serve(async request => {
  if (request.headers.get('origin') !== origin) return reply(403);
  if (request.method === 'OPTIONS') return new Response(null,{status:204,headers});
  if (request.method !== 'POST') return reply(405);
  const authorization = request.headers.get('authorization');
  if (!authorization?.startsWith('Bearer ')) return reply(401);
  if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') return reply(415);
  const input = await parse(request).catch(() => null);
  if (!input) return reply(400);
  const base = Deno.env.get('SUPABASE_URL');
  const key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  try {
    const auth = await fetch(base+'/auth/v1/user',{
      headers:{authorization,apikey:Deno.env.get('SUPABASE_ANON_KEY')},
      redirect:'error',signal:AbortSignal.timeout(6000)
    });
    if (!auth.ok) return reply(auth.status >= 500 ? 503 : 401);
    const user = await auth.json();
    if (!user.id || user.is_anonymous !== false || !user.email_confirmed_at) return reply(403);
    const rpc = 'ee101_receipt';
    const result = await fetch(base+'/rest/v1/rpc/'+rpc,{
      method:'POST',redirect:'error',signal:AbortSignal.timeout(8000),
      headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json',
        'Content-Profile':'hephzibah_university','Accept-Profile':'hephzibah_university'},
      body:JSON.stringify({...input,identity_id:user.id})
    });
    if (!result.ok) return reply(503);
    const data = await result.json();
    if(data.status==='ok')return reply(200,data);
    if(data.status==='empty')return reply(200,{status:'empty'});
    if(data.status==='inactive')return reply(403,{status:'inactive'});
    if(data.status==='conflict'||data.status==='unchanged')return reply(409,{status:data.status});
    if(data.status==='invalid')return reply(400,{status:'invalid'});
    return reply(503);
  }catch{return reply(503)}
});
