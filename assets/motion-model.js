/* Pure playback state, shared by the player and regression tests. */
(function(root){'use strict';
 const bounded=(v,min,max)=>Math.max(min,Math.min(max,v));
 function create(count,duration=10000,autoplay=true){if(!Number.isInteger(count)||count<1||count>20)throw new RangeError('Expected 1–20 cards');return {count,index:0,duration:duration>0&&Number.isFinite(duration)?duration:10000,elapsed:0,playing:!!autoplay,ended:false};}
 function seek(s,i){return {...s,index:bounded(Number.isFinite(i)?Math.trunc(i):s.index,0,s.count-1),elapsed:0,ended:false};}
 function pause(s){return {...s,playing:false};}
 function toggle(s){return s.ended?{...seek(s,0),playing:true}:{...s,playing:!s.playing};}
 function speed(s,duration){if(!Number.isFinite(duration)||duration<=0)return s;return {...s,duration,elapsed:Math.min(duration,s.elapsed/s.duration*duration)};}
 function tick(s,delta){if(!s.playing||s.ended||!Number.isFinite(delta)||delta<0)return s;const elapsed=s.elapsed+delta;if(elapsed<s.duration)return {...s,elapsed};if(s.index===s.count-1)return {...s,elapsed:s.duration,playing:false,ended:true};return seek(s,s.index+1);}
 const api={create,seek,pause,toggle,speed,tick};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.BTPMotion=api;
})(globalThis);
