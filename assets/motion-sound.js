/* Original short synthesized sounds; no audio files or external requests. */
(function(root){'use strict';
 const Audio=()=>root.AudioContext||root.webkitAudioContext;
 function create(record=false){const C=Audio();if(!C)throw new Error('Sound is unavailable in this browser.');const ctx=new C(),output=record?ctx.createMediaStreamDestination():ctx.destination,master=ctx.createGain();master.gain.value=.20;master.connect(output);let disposed=false;
  function tone(hz,delay,seconds,level=.18){if(disposed)return;const t=ctx.currentTime+delay,osc=ctx.createOscillator(),gain=ctx.createGain();osc.type='sine';osc.frequency.value=hz;gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(level,t+.025);gain.gain.exponentialRampToValueAtTime(.0001,t+seconds);osc.connect(gain);gain.connect(master);osc.start(t);osc.stop(t+seconds+.01);osc.onended=()=>{osc.disconnect();gain.disconnect();};}
  function cue(kind='page',delay=.02){if(disposed||ctx.state!=='running')return;if(kind==='final'){[392,523.25,659.25].forEach((n,i)=>tone(n,delay+i*.11,.42,.15));}else if(kind==='chart'){tone(523.25,delay,.19,.12);tone(659.25,delay+.085,.25,.11);}else{tone(330,delay,.13,.11);tone(440,delay+.045,.15,.07);}}
  return {ctx,stream:record?output.stream:null,ready:()=>ctx.resume(),cue,close(){if(disposed)return;disposed=true;master.disconnect();if(record)output.stream.getTracks().forEach(t=>t.stop());ctx.close().catch(()=>{});}};
 }
 root.BTPMotionSound={create};
})(globalThis);
