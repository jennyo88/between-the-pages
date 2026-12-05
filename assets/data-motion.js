/* Semantic chart animation: transform measured geometry, not screenshot crops. */
(function(root){'use strict';
const clamp=x=>Math.max(0,Math.min(1,x)), ease=x=>{x=clamp(x);return x*x*(3-2*x)}, stage=(p,a,b)=>ease((p-a)/(b-a));
function numberAt(s,p){if(p>=1)return s;let ratio=String(s).match(/^(\d[\d,]*)\/(\d[\d,]*)$/);if(ratio)return Math.round(+ratio[1].replace(/,/g,'')*clamp(p)).toLocaleString('en-US')+'/'+ratio[2];let duration=String(s).match(/^(\d[\d,]*)h(?:\s+(\d+)m)?$/);if(duration&&duration[2]!==undefined){let minutes=Math.round((+duration[1].replace(/,/g,'')*60+ +duration[2])*clamp(p));return Math.floor(minutes/60)+'h '+minutes%60+'m';}const match=String(s).match(/^([+−-]?)(\d[\d,]*(?:\.\d+)?)(\s*(?:%|\/5|\s*pages|\s*days|h)?)$/);if(!match)return s;const [,sign,n,suffix]=match,dec=(n.split('.')[1]||'').length;return sign+(Number(n.replace(/,/g,''))*clamp(p)).toLocaleString('en-US',{minimumFractionDigits:dec,maximumFractionDigits:dec,useGrouping:n.includes(',')})+suffix;}
/* Curated data illustrations: locally drawn, no remote artwork dependencies. */
function editorialPlan(c,original){
 if(!original||c.hero==='—')return original;
 const ops=[],used=[],add=(kind,o)=>ops.push({kind,...o}),rect=(x,y,w,h,fill='a',opacity=1,r=0,motion)=>add('rect',{x,y,w,h,fill,opacity,r,motion}),line=(x,y,x2,y2,stroke='a',sw=2,opacity=1,motion)=>add('line',{x,y,x2,y2,stroke,sw,opacity,motion}),circle=(x,y,r,fill='a',opacity=1,stroke=null,sw=1,motion)=>add('circle',{x,y,r,fill,opacity,stroke,sw,motion}),text=(x,y,t,size=20,fill='i',align='left',weight=750,motion)=>add('text',{x,y,t:String(t),size,fill,align,weight,opacity:1,motion}),finish=(H,label)=>({ops,used,H,label,decorative:false,viewW:600,viewX:0});
 const measure=l=>c.items.findIndex(m=>m.l===l),percent=l=>{let j=measure(l);return j>=0&&/^\d+(?:\.\d+)?%$/.test(c.items[j].v)?[j,+c.items[j].v.slice(0,-1)]:null;};
 if(c.id==='books'&&original.label.startsWith('Reading skyline:')){
  // Use the original source grouping; tag every individual book layer in its existing bottom-to-top order.
  let layer=-1,lastY=null;const out=original.ops.map(o=>{if(o.kind==='rect'&&o.fill==='i'&&o.opacity===.16){if(lastY===null||o.y>=lastY){layer=0;}else layer++;lastY=o.y;}if(o.kind==='text'||(o.kind==='line'&&o.y===223)){if(o.kind==='text'&&/^\d+$/.test(o.t)){lastY=null;layer=-1;return {...o,motion:{type:'late'}};}return o;}if(layer>=0)return {...o,motion:{type:'stack',step:layer}};return o;});return {...original,ops:out};
 }
 if(c.id==='awards'){let a=percent('Goal progress');if(a){let [j,v]=a,share=clamp(v/100);used.push(j);circle(300,126,96,null,.16,'a',18);if(share>0){let n=Math.max(2,Math.ceil(share*140));add('path',{pts:Array.from({length:n+1},(_,k)=>{let t=-Math.PI/2+2*Math.PI*share*k/n;return[300+96*Math.cos(t),126+96*Math.sin(t)]}),stroke:'a',sw:18,opacity:1,motion:{type:'path'}});}text(300,136,c.items[j].v,53,'a','center',900,{type:'counter'});text(300,165,'GOAL PROGRESS',16,'i','center');let match=String(c.hero).match(/^([\d,]+)\/([\d,]+)$/);if(match){let n=+match[2].replace(/,/g,'')- +match[1].replace(/,/g,'');text(300,268,n>0?n+' '+(n===1?'book':'books')+' to go':'Goal reached!',26,'i','center',850,{type:'late'});}return finish(285,'Annual goal progress: '+c.items[j].v);}}
 if(c.id==='oneDay'){let a=percent('Share of dated finishes');if(a){let [j,v]=a,share=clamp(v/100);used.push(j);text(20,26,c.items[j].v,36,'a','left',900,{type:'counter'});for(let k=0;k<100;k++){let x=20+(k%20)*28,y=46+Math.floor(k/20)*27,fill=clamp(share*100-k);rect(x,y,23,22,'a',.15,3);if(fill>0)rect(x,y,23*fill,22,'a',1,3,{type:'tile',step:k,total:100});}text(20,203,'SAME DAY',18);text(580,203,'100 TILES = ALL DATED FINISHES',16,'i','right');return finish(218,'Same-day finishes: '+c.items[j].v+' of dated finishes, 100-tile scale.');}}
 if(c.id==='length'){let a=measure('Shortest'),b=measure('Median length'),lo=Number(c.items[a]?.v.match(/· ([\d,]+)p$/)?.[1]?.replace(/,/g,'')),mid=Number(c.items[b]?.v.match(/^([\d,]+)p$/)?.[1]?.replace(/,/g,'')),hi=Number(String(c.hero).match(/^([\d,]+) pages$/)?.[1]?.replace(/,/g,''));if([lo,mid,hi].every(Number.isFinite)&&hi>0){used.push(b);line(18,211,582,211,'i',2,.4);[lo,mid,hi].forEach((v,k)=>{let x=110+k*190,h=170*v/hi,bw=75,yy=211-h,m={type:'bookHeight',baseline:211};rect(x-bw/2,yy,bw,h,'a',.95,Math.min(5,h/2),m);if(h>18){rect(x-bw/2+10,yy+5,bw-18,h-10,'p',.65,2,m);line(x-bw/2+15,yy+9,x-bw/2+15,211-5,'a',2,.6,m);}text(x,Math.max(20,yy-10),v.toLocaleString('en-US'),23,'i','center',850,{type:'late'});text(x,239,['Shortest','Median','Longest'][k],17,'i','center');});text(300,268,'Book height represents recorded pages',15,'i','center');return finish(282,'Page lengths: '+lo+', '+mid+', '+hi+'.');}}
 return original;
}
function animatePlan(plan,id,p){if(p>=1)return plan;const ops=[],all=plan.ops, bars=all.filter(o=>o.kind==='rect'&&o.fill==='a'&&o.opacity>=.45),cells=all.filter(o=>o.kind==='rect'),polys=all.filter(o=>o.kind==='poly'), rays=all.filter(o=>o.kind==='line'&&o.stroke==='a');
 const add=o=>ops.push(o), appear=(o,q)=>{if(q>0)add({...o,opacity:(o.opacity??1)*q})};
 const growX=(o,q)=>{if(q>0)add({...o,w:o.w*q,r:Math.min(o.r||0,o.w*q/2,o.h/2)})};
 const growY=(o,q)=>{if(q>0)add({...o,y:o.y+o.h*(1-q),h:o.h*q,r:Math.min(o.r||0,o.h*q/2,o.w/2)})};
 const extend=(o,q)=>{if(q>0)add({...o,x2:o.x+(o.x2-o.x)*q,y2:o.y+(o.y2-o.y)*q})};
 for(const [idx,o] of all.entries()){
  const m=o.motion;if(m){if(m.type==='late'){appear(o,stage(p,.79,.99));continue;}if(m.type==='counter'){add({...o,t:numberAt(o.t,stage(p,.05,.86))});continue;}if(m.type==='tile'){let q=stage(p,.05+m.step/m.total*.75,.15+m.step/m.total*.75);growX(o,q);continue;}if(m.type==='stack'){let q=stage(p,.06+m.step*.12,.30+m.step*.12);if(q>0)add({...o,opacity:(o.opacity??1)*q});continue;}if(m.type==='bookHeight'){let q=stage(p,.05,.78),y=a=>m.baseline+(a-m.baseline)*q;if(o.kind==='rect'){if(q>0)add({...o,y:y(o.y),h:o.h*q,r:Math.min(o.r||0,o.h*q/2,o.w/2)});}else if(o.kind==='line'&&q>0)add({...o,y:y(o.y),y2:y(o.y2)});continue;}}
  if(id==='ratings'){if(o.kind==='rect'){growY(o,stage(p,.08,.74));continue;}if(o.kind==='text'&&o.y<240&&o.y>20){appear(o,stage(p,.74,.97));continue;}}
  if(id==='streak'&&o.kind==='rect'){let j=cells.indexOf(o),q=stage(p,j/cells.length*.78,j/cells.length*.78+.18);if(o.opacity<.3)add(o);else{add({...o,opacity:.15});appear(o,q);}continue;}
  if(id==='streak'&&o.kind==='text'&&/^\d+$/.test(o.t)){appear(o,stage(p,.78,1));continue;}
  if(id==='clock'&&o.kind==='line'&&rays.includes(o)){let j=rays.indexOf(o),q=stage(p,.05+j*.012,.48+j*.012);extend(o,q);continue;}
  if(id==='clock'&&o.kind==='text'&&o.y===139){appear(o,stage(p,.75,.97));continue;}
  if(id==='formats'&&o.kind==='poly'){const n=o.pts.length/2-1, j=polys.indexOf(o);const sweep=clamp(p*1.25-.08),before=polys.slice(0,j).reduce((sum,v)=>sum+arcShare(v),0),share=arcShare(o),q=clamp((sweep-before)/Math.max(.0001,share));if(q>0){const k=Math.max(1,Math.floor(n*q)),outer=o.pts.slice(0,k+1),inner=o.pts.slice(n+1).reverse().slice(0,k+1).reverse();add({...o,pts:[...outer,...inner]});}continue;}
  if(id==='formats'&&o.kind==='text'&&(/\d/.test(o.t)||o.y===159)){appear(o,stage(p,.73,.98));continue;}
  if(['oneDay','awards','dnf','length','books','ratingShift','history','months','genreRatings','ratingLengths'].includes(id)&&o.kind==='rect'&&o.fill==='a'&&o.opacity>=.45){growX(o,stage(p,.10,.80));continue;}
  if(id==='dnf'&&o.kind==='poly'){const q=stage(p,.10,.80),x=24,end=(o.pts[0][0]+o.pts[1][0])/2;add({...o,pts:o.pts.map(([a,b])=>[a-(end-x)*(1-q),b])});continue;}
  if(id==='oneDay'&&o.kind==='line'){let q=stage(p,.10,.80),x=20+(o.x-20)*q;add({...o,x,x2:x});continue;}
  if(id==='length'&&o.kind==='line'&&o.stroke==='p'){extend(o,stage(p,.10,.80));continue;}
  if(id==='tbr'&&o.kind==='line'){extend(o,stage(p,.10,.78));continue;}
  if(id==='tbr'&&((o.kind==='circle'&&o.x>300)||(o.kind==='text'&&o.align==='right'))){appear(o,stage(p,.76,.98));continue;}
  if(o.kind==='path'&&o.pts?.length>1){const q=stage(p,.08,.85),n=Math.max(1,Math.ceil((o.pts.length-1)*q));if(q>0)add({...o,pts:o.pts.slice(0,n+1)});continue;}
  if(id==='stars'&&o.kind==='poly'){const j=polys.indexOf(o);appear(o,stage(p,j*.11,j*.11+.36));continue;}
  if(['oneDay','awards','dnf','length','books','ratingShift','history','months','genreRatings','ratingLengths'].includes(id)&&o.kind==='text'&&/^[-+−]?\d/.test(o.t)&&!/^0$/.test(o.t)){appear({...o,t:numberAt(o.t,stage(p,.10,.80))},stage(p,.1,.24));continue;}
  add(o);
 }
 return {...plan,ops};
}
function arcShare(o){let pts=o.pts,n=pts.length/2-1;if(n<1)return 0;let a=Math.atan2(pts[0][1]-132,pts[0][0]-145),b=Math.atan2(pts[1][1]-132,pts[1][0]-145);return ((b-a+Math.PI*2)%(Math.PI*2))*n/(Math.PI*2);}
const durations={intro:5000,books:7000,time:7000,streak:9000,authors:10000,series:11000,taste:9000,stars:11000,dnf:7000,awards:7000,clock:9000,marathon:8000,oneDay:7000,length:9000,formats:9000,collections:9000,tropes:10000,ratings:9000,tbr:8000,final:14000};
function cinematic(id){return durations[id]||9000;}
function highlights(cards){const ids=['intro','books','time','streak','authors','stars','awards','final'];const selected=new Set(ids.filter(id=>cards.some(c=>c.id===id)));for(const id of ['taste','ratings','series','formats','length','marathon'])if(selected.size<Math.min(8,cards.length)&&cards.some(c=>c.id===id))selected.add(id);for(const c of cards)if(selected.size<Math.min(8,cards.length))selected.add(c.id);return cards.map((c,i)=>selected.has(c.id)?i:-1).filter(i=>i>=0).slice(0,8);}
const presets={compact:{width:540,height:960,bitrate:1500000},standard:{width:720,height:1280,bitrate:2500000},high:{width:1080,height:1920,bitrate:5500000}};
const api={clamp,ease,stage,numberAt,editorialPlan,animatePlan,cinematic,highlights,presets};if(typeof module==='object')module.exports=api;else root.BTPDataMotion=api;
})(globalThis);
