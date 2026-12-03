'use strict';
importScripts('./core.js');
self.onmessage=async e=>{try{const result=await readBackup(e.data);self.postMessage({ok:true,result})}catch(err){self.postMessage({ok:false,error:String(err.message||err)})}};
