/* Editorial composition system. All artwork is local vector drawing; numbers come from snapshots. */
(function(root){
'use strict';
const serifThemes=new Set(['academia','journal','midnight','vintage','artdeco','scrapbook','eink','press']);
const rankings=new Set(['authors','series','taste','collections','tropes']);
const family=id=>['intro','final'].includes(id)?'bookplate':id==='books'?'statement':id==='time'?'illustration':rankings.has(id)?'ranking':id==='stars'?'gallery':['marathon','length','tbr'].includes(id)?'spotlight':'chart';
function render(s,i,w,h,motion=false){
 const c=s.cards[i],d=s.design||{},[paper,ink,accent]=c.colors,theme=s.theme,serif=serifThemes.has(theme),display=serif?'Georgia, serif':'system-ui, sans-serif',sans='system-ui, sans-serif',f=family(c.id);
 const cv=document.createElement('canvas');cv.width=w;cv.height=h;const g=cv.getContext('2d');g.scale(w/1080,w/1080);const H=h*1080/w, M=(w===1072&&h===1448?d.kobo:d.story)==='roomy'?100:78, W=1080-M*2;
 const tr=t=>typeof btpTranslate==='function'?btpTranslate(String(t??''),s.language):String(t??'');
 const weight=d.weight==='heavy'?900:d.weight==='clean'?650:800, spacing=d.spacing==='compact'?.88:d.spacing==='airy'?1.12:1, sizePref=(w===1072&&h===1448?d.kobo:d.story)==='large'?1.10:1;
 const font=(size,wt=500,face=sans,italic=false)=>{g.font=`${italic?'italic ':''}${wt} ${size}px ${face}`;};
 function wrap(t,size,wt,face,width){font(size,wt,face);let out=[],line='';for(let word of String(t).split(/\s+/)){if(!word)continue;let a=line?line+' '+word:word;if(line&&g.measureText(a).width>width){out.push(line);line=word;}else line=a;while(g.measureText(line).width>width&&line.length>1){let n=line.length-1;while(n>1&&g.measureText(line.slice(0,n)).width>width)n--;out.push(line.slice(0,n));line=line.slice(n);}}if(line)out.push(line);return out;}
 function fit(t,max,width,wt=weight,face=display){font(max,wt,face);return Math.max(12,Math.min(max,max*width/Math.max(1,g.measureText(t).width)));}
 function line(x,y,x2,y2,col=ink,alpha=1,lw=2){g.save();g.globalAlpha=alpha;g.strokeStyle=col;g.lineWidth=lw;g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.stroke();g.restore();}
 function rect(x,y,a,b,col,alpha=1,r=0){if(a<=0||b<=0)return;g.save();g.globalAlpha=alpha;g.fillStyle=col;g.beginPath();if(r&&g.roundRect)g.roundRect(x,y,a,b,r);else g.rect(x,y,a,b);g.fill();g.restore();}
 function outline(x,y,a,b,col=accent,alpha=1,lw=2){g.save();g.globalAlpha=alpha;g.strokeStyle=col;g.lineWidth=lw;g.strokeRect(x,y,a,b);g.restore();}
 function circle(x,y,r,col,alpha=1,fill=true,lw=2){g.save();g.globalAlpha=alpha;g.beginPath();g.arc(x,y,r,0,Math.PI*2);if(fill){g.fillStyle=col;g.fill();}else{g.strokeStyle=col;g.lineWidth=lw;g.stroke();}g.restore();}
 function path(pts,col,alpha=1,stroke=false,lw=2){g.save();g.globalAlpha=alpha;g.beginPath();pts.forEach(([x,y],j)=>j?g.lineTo(x,y):g.moveTo(x,y));g.closePath();if(stroke){g.strokeStyle=col;g.lineWidth=lw;g.stroke();}else{g.fillStyle=col;g.fill();}g.restore();}
 function star(x,y,r,col=accent){path(Array.from({length:8},(_,j)=>{let a=j*Math.PI/4-Math.PI/2,v=j%2?r*.24:r;return[x+Math.cos(a)*v,y+Math.sin(a)*v];}),col);}
 function text(t,x,y,size,wt=weight,col=ink,face=sans,align='left',italic=false){font(size,wt,face,italic);g.fillStyle=col;g.textAlign=align;g.textBaseline='top';g.fillText(t,x,y);g.textAlign='left';}
 // Themes share composition but have their own print treatment, display face and framing.
 rect(0,0,1080,H,paper);let motif=s.motif;
 if(serif){outline(25,25,1030,H-50,accent,.55,2);outline(38,38,1004,H-76,accent,.24,1);}
 if(['orbit','frame','bookcloth','deco'].includes(motif)){for(let k=0;k<4;k++){star(58+k*18,64,k%2?3:6,accent);star(1022-k*18,H-64,k%2?3:6,accent);}}
 if(motif==='deco'){for(let k=0;k<3;k++){let z=43+k*8;line(z,110,z,55,accent,.7,2);line(z,55,110,z,accent,.7,2);line(1080-z,H-110,1080-z,H-55,accent,.7,2);line(1080-z,H-55,970,H-z,accent,.7,2);}}
 if(motif==='modernist'||motif==='manga'){rect(0,0,motif==='manga'?22:16,H,accent);rect(1080-13,0,13,H,ink,.8);}
 if(motif==='riso'||motif==='rings'){for(let j=0;j<8;j++)line(870+j*22,0,1080,210-j*22,accent,.10,13);}
 if(motif==='scrapbook'){rect(50,50,980,H-100,accent,.045);for(let j=0;j<5;j++)rect(835+j*21,50,13,36,accent,.22);}
 // A quiet deterministic paper/ink grain, never an external image.
 if(serif||motif==='riso'){let seed=31337+i;for(let j=0;j<1400;j++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;let x=seed/4294967296*1080;seed=(Math.imul(seed,1664525)+1013904223)>>>0;let y=seed/4294967296*H;rect(x,y,1.5,1.5,ink,.075);}}
 const k='BETWEEN THE PAGES  /  '+s.label+(s.demo?' · DEMO':'');text(k,M,57,fit(k,25,W,700,sans),700,ink);line(M,98,1080-M,98,accent,.65,2);
 const footer=String(i+1).padStart(2,'0')+' / '+s.cards.length;line(M,H-94,1080-M,H-94,accent,.65,2);text('YOUR READING STORY',M,H-69,23,700,ink);text(footer,1080-M,H-69,23,700,ink,sans,'right');
 // Capture the unchanged printed background, then record disjoint content regions as the layout draws.
 const regions=[];let base=null;
 if(motion){base=document.createElement('canvas');base.width=w;base.height=h;base.getContext('2d').drawImage(cv,0,0);}
 function region(x,y,bw,bh,kind='fade'){if(!motion||bw<=0||bh<=0)return;const z=w/1080, x0=Math.max(0,Math.floor(x*z)),y0=Math.max(0,Math.floor(y*z)),x1=Math.min(w,Math.ceil((x+bw)*z)),y1=Math.min(h,Math.ceil((y+bh)*z));if(x1>x0&&y1>y0)regions.push({x:x0,y:y0,w:x1-x0,h:y1-y0,kind});}
 let plan=typeof graphicPlan==='function'?graphicPlan(c,s.coverConfig?.art):null;
 const covers=typeof coverEntries==='function'?coverEntries(c.coverBooks,s.coverConfig,s.coverData):[];
 const art=s.coverConfig?.art!==false, bespoke=art&&['intro','books','time','final'].includes(c.id),rank=rankings.has(c.id)&&c.items.some(m=>Number.isFinite(m.b));
 const decorative=bespoke||(!covers.length&&plan?.decorative&&art), showPlan=!bespoke&&!rank&&plan&&(!plan.decorative||!covers.length)&&(!plan.decorative||art);
 // Keep all quantitative items unless the rendered chart already labels them.
 let used=new Set(showPlan?plan.used:[]);if(rank)c.items.forEach((m,j)=>{if(Number.isFinite(m.b))used.add(j)});
 let metrics=c.items.filter((m,j)=>!used.has(j));
 // Five-star titles are kept as a legible list (even for missing artwork).
 const hasVisual=bespoke||showPlan||rank||covers.length;
 function drawBook(x,y,bw,bh,k){g.save();g.translate(x,y);g.rotate((k%2?-.018:.016));rect(6,9,bw,bh,ink,.16,10);rect(0,0,bw,bh,k%2?accent:ink,1,10);rect(bw*.09,7,bw*.88,bh-14,paper,1,4);for(let n=1;n<6;n++)line(bw*.12,bh*n/6,bw*.94,bh*n/6,ink,.23,1);rect(0,0,bw*.09,bh,k%2?accent:ink,1,8);line(bw*.045,8,bw*.045,bh-8,paper,.55,3);line(bw*.10,3,bw*.98,3,k%2?ink:accent,.7,3);g.restore();}
 function bookArt(x,y,bw,bh){g.save();g.translate(x,y);g.scale(bw/800,bh/420);let cy=350;if(c.id==='books'){for(let j=0;j<3;j++){let width=[650,590,505][j],xx=[65,135,210][j];drawBook(xx,cy-j*83,width,70,j);}path([[530,184],[580,184],[580,330],[556,311],[530,330]],accent);star(116,85,24);star(175,42,12);}else if(c.id==='time'){let cx=400,yy=194,r=162;circle(cx,yy,r+18,accent,.24,false,3);circle(cx,yy,r,accent,1,false,8);circle(cx,yy,r-16,accent,.6,false,2);for(let j=0;j<60;j++){let a=j*Math.PI/30;line(cx+Math.sin(a)*(r-(j%5===0?35:24)),yy-Math.cos(a)*(r-(j%5===0?35:24)),cx+Math.sin(a)*(r-18),yy-Math.cos(a)*(r-18),accent,j%5===0?1:.55,j%5===0?5:2);}line(cx,yy,cx,yy-104,accent,1,11);line(cx,yy,cx+90,yy+48,accent,1,9);circle(cx,yy,10,accent);drawBook(65,331,315,48,0);drawBook(93,282,260,43,1);star(640,98,24);star(678,152,10);}else{let center=400;circle(center,205,174,accent,.6,false,2);circle(center,205,155,accent,.35,false,1);if(c.id==='final'){path([[190,42],[610,42],[610,310],[400,410],[190,310]],accent,.12);path([[190,42],[610,42],[610,310],[400,410],[190,310]],accent,1,true,3);}let left=[[210,122],[260,105],[330,116],[400,147],[400,320],[336,289],[262,278],[210,293]],right=left.map(([a,b])=>[800-a,b]);path(left,accent);path(right,accent);for(let side of [-1,1])for(let j=0;j<5;j++){let x1=400+side*35,x2=400+side*153;line(x1,169+j*23,x2,139+j*23,paper,.8,3);}line(400,148,400,322,paper,1,4);star(400,66,26);star(176,84,13);star(624,84,13);for(let j=0;j<5;j++){let a=(j+1)*Math.PI/10;circle(400+210*Math.cos(a),205-210*Math.sin(a),3,accent);circle(400-210*Math.cos(a),205-210*Math.sin(a),3,accent);}}g.restore();}
 function gallery(x,y,bw,bh){if(!covers.length)return;let rows=c.id==='stars'&&covers.length>3?2:covers.length>5?2:1,cols=Math.ceil(covers.length/rows),gap=20,rowH=(bh-gap*(rows-1))/rows;for(let j=0;j<covers.length;j++){let a=covers[j],row=Math.floor(j/cols),n=Math.min(cols,covers.length-row*cols),cellW=Math.min((bw-gap*(cols-1))/cols,rowH*.92),start=x+(bw-n*cellW-gap*(n-1))/2,im=a.image;if(!im?.naturalWidth||!im?.naturalHeight)continue;let caption=c.id==='authors'?(c.coverBooks.find(b=>String(b.id)===a.id)?.author||a.title):'',cap=caption?32:0,sc=Math.min(cellW/im.naturalWidth,(rowH-cap)/im.naturalHeight),iw=im.naturalWidth*sc,ih=im.naturalHeight*sc,xx=start+j%cols*(cellW+gap)+(cellW-iw)/2,yy=y+row*(rowH+gap)+(rowH-cap-ih)/2;rect(xx+7,yy+8,iw,ih,ink,.25,3);g.drawImage(im,xx,yy,iw,ih);if(caption)text(caption,start+j%cols*(cellW+gap)+cellW/2,y+row*(rowH+gap)+rowH-cap+4,fit(caption,23,cellW,650,sans),650,ink,sans,'center');region(start+j%cols*(cellW+gap)-2,y+row*(rowH+gap)-2,cellW+13,rowH+13,'cover');}}
 // Measure and draw with the same operations. Shrink together to guarantee fit, even on Kobo.
 function layout(scale,draw,offset=0){let y=132+offset;const gap=n=>{y+=n*scale*spacing};function block(t,n,wt=weight,col=ink,face=sans,center=false,italic=false){t=tr(t);let sz=n*scale*sizePref,ls=wrap(t,sz,wt,face,W);if(draw){ls.forEach((l,j)=>text(l,center?540:M,y+j*sz*1.12,sz,wt,col,face,center?'center':'left',italic));region(0,y-2,1080,ls.length*sz*1.12+4,'fade');}y+=ls.length*sz*1.12;}
 const centered=f==='bookplate'||f==='illustration'||theme==='artdeco'||theme==='press';
 block(tr(c.label).toUpperCase(),24,700,accent,sans,centered);gap(15);
 block(c.h,f==='statement'?84:68,serif?600:weight,ink,display,centered);gap(24);
 const artHeight=Math.min(W*.58,(f==='bookplate'?465:f==='illustration'?470:360)*scale);
 function artwork(){if(!bespoke)return;if(draw){bookArt(M,y,W,artHeight);region(0,y-2,1080,artHeight+4,'rise');}y+=artHeight;gap(20);}
 if(['intro','time','final'].includes(c.id))artwork();
 let hero=tr(c.hero),numeric=/^[+\-−\d.,/%hmp\s]+$/.test(hero)||/^[\d,.]+(?:\s+(?:pages|days))$/.test(hero),max=(f==='statement'?265:f==='bookplate'?hero.length>15?94:176:numeric?165:hero.length>20?76:112)*scale*sizePref;
 // Hero strings can wrap instead of squeezing into unreadably small type.
 if(numeric||hero.length<=12){let n=fit(hero,max,W,serif?700:weight,display);if(draw){text(hero,centered?540:M,y,n,serif?700:weight,accent,display,centered?'center':'left');region(0,y-2,1080,n*1.13+4,'hero');}y+=n*1.13;}else block(c.hero,max/scale/sizePref,serif?600:weight,accent,display,centered);
 gap(10);block(c.lede,36,550,ink,sans,centered);gap(26);
 if(c.id==='books')artwork();
 if(covers.length){let hh=(f==='gallery'?600:f==='spotlight'?450:220)*scale;if(draw)gallery(M,y,W,hh);y+=hh;gap(24);}
 if(rank){let rows=c.items.filter(m=>Number.isFinite(m.b));let rh=(covers.length?72:102)*scale;for(let [j,m] of rows.entries()){let n=String(j+1).padStart(2,'0'),val=tr(m.v),name=tr(m.l),vW=Math.min(W*.40,Math.max(90,g.measureText(val).width));if(draw){if(c.id==='collections'){rect(M,y,W,rh-11*scale,accent,.08,6);rect(M,y,8*scale,rh-11*scale,accent,.9);}else if(c.id==='authors'||c.id==='series')text(n,M,y+6*scale,29*scale,700,accent,display);let vx=1080-M-6*scale,vs=fit(val,35*scale,W*.36,700,sans);font(vs,700,sans);vW=g.measureText(val).width+20;let nx=M+(['authors','series'].includes(c.id)?67: c.id==='collections'?24:0)*scale,ns=fit(name,36*scale,vx-vW-nx,650,display);text(name,nx,y+2*scale,ns,650,ink,display);text(val,vx,y+4*scale,vs,700,accent,sans,'right');let yy=y+rh-22*scale;if(c.id!=='collections'&&c.id!=='series'){line(nx,yy,vx,yy,ink,.20,2);let end=nx+(vx-nx)*Math.max(0,Math.min(1,m.b));if(m.b>0)line(nx,yy,end,yy,accent,1,c.id==='tropes'?4*scale:10*scale);if(c.id==='tropes')circle(end,yy,7*scale,accent);}else if(c.id==='series')line(nx,yy,vx,yy,ink,.3,2);region(0,y,1080,rh,'rank');}y+=rh;}gap(14);}
 if(showPlan){let width=Math.min(W, W*scale*1.12),hh=width*plan.H/plan.viewW;if(draw){drawGraphic(g,plan,(1080-width)/2,y,width,c.colors);region(0,y-2,1080,hh+4,c.id==='ratings'||c.id==='length'?'rise':'wipe');}y+=hh;gap(18);}
 if(!hasVisual&&art){if(draw){star(540,y+30*scale,25*scale);region(0,y,1080,60*scale,'fade');}y+=60*scale;}
 if(metrics.length){let cols=metrics.length===1?1:2,tw=(W-(cols-1)*32)/cols;for(let j=0;j<metrics.length;j+=cols){let yy=y,height=0;metrics.slice(j,j+cols).forEach((m,k)=>{let x=M+k*(tw+32),ls=wrap(tr(m.l),26*scale,550,sans,tw),vs=wrap(tr(m.v),39*scale,700,display,tw),a=ls.length*30*scale,b=vs.length*45*scale;if(draw){line(x,yy,x+tw,yy,accent,.5,2);ls.forEach((l,z)=>text(l,x,yy+12*scale+z*30*scale,26*scale,550,ink));vs.forEach((l,z)=>text(l,x,yy+17*scale+a+z*45*scale,39*scale,700,accent,display));}height=Math.max(height,22*scale+a+b);});if(draw)region(0,yy,1080,height+8*scale,'fade');y+=height+19*scale;} }
 // Preserve source-specific qualifications, not just the headline.
 if(c.detail){gap(8);block(c.detail,24,450,ink,sans,false);}
 return y;}
 let scale=1.85;while(layout(scale,false)>H-120&&scale>.25)scale*=.94;const measured=layout(scale,false);if(measured>H-112)return null;layout(scale,true,Math.max(0,(H-120-measured)*.34));return motion?{full:cv,base,regions}:cv;
}
// At most 2.3 seconds of entry motion, with enough reading time even at the fastest speed.
function motionLength(duration){return Math.min(2300,Math.max(0,duration*.38));}
function revealProgress(elapsed,duration,index,count){const total=motionLength(duration);if(total<=0||elapsed>=total)return 1;const delay=total*.60*index/Math.max(1,count-1),t=Math.max(0,Math.min(1,(elapsed-delay)/(total*.40)));return t*t*(3-2*t);}
function paintMotion(deck,target,elapsed,duration){const g=target.getContext('2d'),{full,base,regions}=deck;g.globalAlpha=1;if(elapsed>=motionLength(duration)){g.drawImage(full,0,0);return;}g.drawImage(base,0,0);regions.forEach((r,j)=>{const p=revealProgress(elapsed,duration,j,regions.length);if(p<=0)return;let {x,y,w,h}=r;g.globalAlpha=p;if(r.kind==='rise'){let n=Math.max(1,Math.round(h*p));y+=h-n;h=n;}else if(r.kind==='wipe'||r.kind==='rank'){w=Math.max(1,Math.round(w*p));}g.drawImage(full,x,y,w,h,x,y,w,h);});g.globalAlpha=1;}
function prepareMotion(s,i,w,h){return render(s,i,w,h,true);}
function releaseMotion(deck){if(!deck)return;for(const cv of [deck.full,deck.base])if(cv){cv.width=1;cv.height=1;}}
root.BTPEditorial={family,render,prepareMotion,paintMotion,releaseMotion,motionLength,revealProgress};if(typeof module==='object')module.exports={family,serifThemes,motionLength,revealProgress};
})(typeof globalThis!=='undefined'?globalThis:this);
