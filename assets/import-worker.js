'use strict';
importScripts('./reading-model.js','./core.js','./universal-analytics.js','./csv-import.js');
self.onmessage=async e=>{try{const result=await readBackup(e.data);self.postMessage({ok:true,result})}catch(err){self.postMessage({ok:false,error:String(err.message||err)})}};
