'use strict';
/* Browser-local, silent video rendering. Only the prepared canvas cards enter the recording. */
(function(root){
 const formats=['video/mp4;codecs=avc1.42E01F','video/mp4','video/webm;codecs=vp8','video/webm;codecs=vp9','video/webm'];
 const abortError=()=>new DOMException('Video creation stopped.','AbortError');
 function supported(){return typeof MediaRecorder==='function'&&typeof HTMLCanvasElement!=='undefined'&&typeof HTMLCanvasElement.prototype.captureStream==='function'&&formats.some(t=>MediaRecorder.isTypeSupported?.(t));}
 function framePosition(elapsed,duration,count){if(Array.isArray(duration)){const total=duration.reduce((a,b)=>a+b,0),t=Math.max(0,Math.min(elapsed,total));let offset=t,index=0;while(index<count-1&&offset>=duration[index])offset-=duration[index++];return {index,offset,done:t>=total,progress:t/total};}const t=Math.max(0,Math.min(elapsed,count*duration));const index=Math.min(count-1,Math.floor(t/duration));return {index,offset:t-index*duration,done:t>=count*duration,progress:t/(count*duration)};}
 function formatFor(mime){return mime?.toLowerCase().startsWith('video/mp4')?{type:'video/mp4',extension:'mp4'}:{type:'video/webm',extension:'webm'};}
 function recordDeck({count,duration,render,signal,onProgress=()=>{},reducedMotion=false,editorial=null,prepareEditorial=null,width=720,height=1280,fps=24,bitrate=2500000,sound=false,cardId=()=>null}){
  if(!supported())return Promise.reject(new Error('Video recording is unavailable in this browser. Try another browser.'));
  if(!Number.isInteger(count)||count<1||count>20||!(Array.isArray(duration)?duration.length===count&&duration.every(d=>Number.isFinite(d)&&d>=500&&d<=15000):Number.isFinite(duration)&&duration>=500&&duration<=15000))return Promise.reject(new RangeError('Invalid video duration or card count.'));
  if(signal?.aborted||document.hidden)return Promise.reject(abortError());
  return new Promise((resolve,reject)=>{
   let canvas=document.createElement('canvas'),ctx,stream,recorder,raf=0,chunks=[],failure=null,finished=false,stopping=false,current=null,previous=null,active=-1,started=0,lastReport=-Infinity,deck=null,animated=null,audio=null,cued=-1;
   canvas.width=width;canvas.height=height;ctx=canvas.getContext('2d',{alpha:false});
   const total=Array.isArray(duration)?duration.reduce((a,b)=>a+b,0):count*duration;
   const release=()=>{cancelAnimationFrame(raf);signal?.removeEventListener('abort',abort);document.removeEventListener('visibilitychange',visibility);window.removeEventListener('pagehide',abort);stream?.getTracks().forEach(t=>t.stop());audio?.close();audio=null;for(const c of [current,previous,canvas])if(c){c.width=1;c.height=1;}editorial?.releaseMotion(deck);deck=null;if(animated){animated.width=1;animated.height=1;}animated=null;current=previous=null;chunks=[];};
   const finish=(err)=>{if(finished)return;finished=true;let output;try{if(!err){const f=formatFor(recorder.mimeType||chunks[0]?.type);if(!chunks.length)throw new Error('The browser did not produce a video.');const blob=new Blob(chunks,{type:f.type});if(!blob.size)throw new Error('The browser produced an empty video.');output={blob,...f};}}catch(e){err=e;}release();if(err)reject(err);else resolve(output);};
   const stop=(err)=>{if(finished||stopping)return;stopping=true;failure=err||null;cancelAnimationFrame(raf);try{if(recorder?.state==='recording'||recorder?.state==='paused')recorder.stop();else finish(failure||new Error('Recording ended unexpectedly.'));}catch(e){finish(failure||e);}};
   const abort=()=>{if(stopping){failure=abortError();return;}stop(abortError());};
   const visibility=()=>{if(document.hidden)abort();};
   function paint(elapsed){const p=framePosition(elapsed,duration,count),cardDuration=Array.isArray(duration)?duration[p.index]:duration;if(active>=0&&p.index>active+1)throw new Error('The browser was too busy to record every card. Close other tabs and try again.');if(active!==p.index){if(previous){previous.width=1;previous.height=1;}previous=current;if(deck){deck.base.width=1;deck.base.height=1;deck=null;}if(!reducedMotion&&editorial&&prepareEditorial){deck=prepareEditorial(p.index,width,height);if(deck&&!animated){animated=document.createElement('canvas');animated.width=width;animated.height=height;}}current=deck?.full||render(p.index,width,height);if(!current)throw new Error('A card could not be rendered.');active=p.index;if(started)audio?.cue('page');}
    // A short crossfade between complete cards preserves readable typography and all artwork.
    const ratio=reducedMotion||!previous?1:Math.min(1,p.offset/650);ctx.globalAlpha=1;if(previous&&ratio<1){ctx.drawImage(previous,0,0,width,height);ctx.globalAlpha=ratio*ratio*(3-2*ratio);}if(deck&&animated&&p.offset<editorial.motionLength(cardDuration)){editorial.paintMotion(deck,animated,p.offset,cardDuration);ctx.drawImage(animated,0,0,width,height);}else ctx.drawImage(current,0,0,width,height);ctx.globalAlpha=1;if(started&&cued!==p.index&&p.offset>=Math.min(700,cardDuration*.45)){cued=p.index;audio?.cue(cardId(p.index)==='final'?'final':'chart');}return p;
   }
   function loop(now){if(stopping||finished)return;try{if(signal?.aborted||document.hidden){abort();return;}const p=paint(now-started);if(now-lastReport>=250||p.done){onProgress(p.index+1,count,p.progress);lastReport=now;}if(p.done){stop();return;}raf=requestAnimationFrame(loop);}catch(e){stop(e);}}
   try{paint(0);stream=canvas.captureStream(fps);if(sound){audio=root.BTPMotionSound.create(true);audio.ready().catch(e=>stop(new Error('Sound could not be started. Disable sound and retry.')));for(const track of audio.stream.getAudioTracks())stream.addTrack(track);}let startError;
    for(const mimeType of sound?['video/mp4;codecs=avc1.42E01F,mp4a.40.2','video/mp4','video/webm;codecs=vp8,opus','video/webm',...formats]:formats){if(!MediaRecorder.isTypeSupported(mimeType))continue;let candidate;try{candidate=new MediaRecorder(stream,{mimeType,videoBitsPerSecond:bitrate});candidate.start(1000);recorder=candidate;break;}catch(e){startError=e;}}
    if(!recorder)throw startError||new Error('No compatible video encoder is available.');
    recorder.ondataavailable=e=>{if(e.data?.size)chunks.push(e.data);};recorder.onerror=e=>{stop(e.error||new Error('Video encoding failed.'));};recorder.onstop=()=>finish(failure||(!stopping?new Error('Recording ended before the report was complete.'):null));
    signal?.addEventListener('abort',abort,{once:true});document.addEventListener('visibilitychange',visibility);window.addEventListener('pagehide',abort,{once:true});started=performance.now();audio?.cue('page');onProgress(1,count,0);raf=requestAnimationFrame(loop);
   }catch(e){stop(e);}
  });
 }
 const api={supported,framePosition,formatFor,recordDeck};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.BTPMotionVideo=api;
})(globalThis);
