'use strict';
const assert=require('node:assert/strict'),V=require('../assets/motion-video.js');
assert.deepEqual(V.framePosition(0,6000,20),{index:0,offset:0,done:false,progress:0});
assert.deepEqual(V.framePosition(6000,6000,20),{index:1,offset:0,done:false,progress:.05});
assert.deepEqual(V.framePosition(120000,6000,20),{index:19,offset:6000,done:true,progress:1});
assert.equal(V.framePosition(-5,6000,20).index,0);
assert.equal(V.framePosition(999999,6000,20).index,19);
assert.deepEqual(V.formatFor('video/mp4;codecs=avc1.42E01F'),{type:'video/mp4',extension:'mp4'});
assert.deepEqual(V.formatFor('video/webm;codecs=vp8'),{type:'video/webm',extension:'webm'});
assert.equal(V.supported(),false); // Node has no browser canvas encoder.
console.log('Motion video timeline and format selection passed');
