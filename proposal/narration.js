async function narratedMaster(m,video,voice) {
  const input=new m.Input({source:new m.BufferSource(video),formats:[m.MP4]});
  const track=await input.getPrimaryVideoTrack();
  const sink=new m.EncodedPacketSink(track);
  const target=new m.BufferTarget();
  const output=new m.Output({format:new m.Mp4OutputFormat({fastStart:'in-memory'}),target});
  const frames=new m.EncodedVideoPacketSource('avc');
  const sound=new m.AudioBufferSource({codec:'aac',bitrate:96000});
  output.addVideoTrack(frames,{frameRate:30});
  output.addAudioTrack(sound);
  await output.start();
  const cfg=await track.getDecoderConfig();
  const buffer=new AudioBuffer({length:voice.length,sampleRate:24000,numberOfChannels:1});
  buffer.copyToChannel(voice,0);
  await Promise.all([sound.add(buffer),(async()=>{
    for await(const packet of sink.packets())await frames.add(packet,{decoderConfig:cfg});
  })()]);
  await output.finalize();
  return new Uint8Array(target.buffer);
}
async function addTeacherVoice(video,episode,report){
  const m=await import("https://cdn.jsdelivr.net/npm/mediabunny@1.66.7/+esm");
  const {registerAacEncoder}=await import("https://cdn.jsdelivr.net/npm/@mediabunny/aac-encoder@1.66.8/+esm");
  registerAacEncoder();
  const {KokoroTTS}=await import("https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/+esm");
  const tts=await KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX',{dtype:'q8',device:'wasm'});
  const mix=new Float32Array(24000*duration);
  if(episode.narration.length!==episode.scenes.length) throw Error('Missing narration');
  for(const [i,text] of episode.narration.entries()){
    if(!text.trim())throw Error('Missing speech at scene '+(i+1));
    report.textContent='Narrating scene '+(i+1);
    const a=await tts.generate(text,{voice:'af_heart',speed:1});
    if(a.sampling_rate!==24000||a.audio.length>24000*(sceneSeconds-.2)||!a.audio.some(v=>Math.abs(v)>.01))throw Error('Check voice timing or level at scene '+(i+1));
    mix.set(a.audio.map(v=>Math.max(-32767,Math.min(32767,Math.round(v*32767)))/32767),i*sceneSeconds*24000+2400);
    await new Promise(resolve=>setTimeout(resolve,150));
  }
  return narratedMaster(m,video,mix);
}
