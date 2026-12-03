'use strict';
/* Shared scope and evidence policy. Pure functions; no storage or network. */
const UniversalAnalytics=(()=>{
 const validDate=d=>typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d)&&Number.isFinite(Date.parse(d+'T00:00:00Z'))&&new Date(d+'T00:00:00Z').toISOString().slice(0,10)===d;
 const count=(available,total)=>({available,total,state:!total?'no-records':!available?'unavailable':available===total?'complete':'partial'});
 const number=n=>typeof n==='number'&&Number.isFinite(n);
 const sum=rs=>rs.reduce((a,b)=>a+b,0);
 const knownFormat=r=>['Ebooks','Audiobooks','Physical books'].includes(readingFormat(r.book_type));
 // A lifetime view includes known undated finishes; a calendar edition never assigns them to a year.
 function scope(d,{match=()=>true,lifetime=false,readFilter=()=>true,includeActivity=true}={}){
  const candidates=d.reads.filter(readFilter), eligible=r=>validDate(r.ed)?match(r.ed):lifetime;
  const finished=candidates.filter(r=>r.status==='DONE'),abandonedAll=candidates.filter(r=>r.status==='GIVE_UP');
  const done=finished.filter(eligible),abandoned=abandonedAll.filter(eligible),sessions=d.sessions.filter(s=>validDate(s.d)&&match(s.d)&&number(s.elapsed_sec)&&s.elapsed_sec>0&&readFilter(s.r));
  const clockSessions=sessions.filter(s=>Number.isInteger(s.h)&&s.h>=0&&s.h<24&&number(s.read_started_at));
  const active=[...new Set([...sessions.map(s=>s.d),...(includeActivity?(d.streak||[]).filter(x=>validDate(x)&&match(x)):[])])].sort();
  const pageReads=done.filter(r=>r.page_type==='PAGE'&&number(r.total_page)&&r.total_page>0),ratedReads=done.filter(r=>number(r.star)&&r.star>0&&r.star<=5),datedReads=done.filter(r=>validDate(r.sd)&&validDate(r.ed)&&r.sd<=r.ed),formatReads=done.filter(knownFormat),authorReads=done.filter(r=>author(r.b).some(a=>a&&a!=='Unknown'));
  const progressReads=abandoned.filter(r=>r.positionKnown!==false&&number(r.page)&&number(r.total_page)&&r.total_page>0&&r.page>=0&&r.page<=r.total_page);
  const coverage={completionDates:count(finished.filter(r=>validDate(r.ed)).length,finished.length),startAndEnd:count(datedReads.length,done.length),pageLengths:count(pageReads.length,done.length),ratings:count(ratedReads.length,done.length),formats:count(formatReads.length,done.length),authors:count(authorReads.length,done.length),genres:count(done.filter(r=>genres(r.b).length).length,done.length),tropes:count(done.filter(r=>tropes(r.b).length).length,done.length),clock:count(clockSessions.length,sessions.length),abandonmentProgress:count(progressReads.length,abandoned.length)};
  const model=d.model,cap=model?.source?.capabilities||{},loggedSeconds=sessions.length?sum(sessions.map(s=>s.elapsed_sec)):null, pages=pageReads.length?sum(pageReads.map(r=>r.total_page)):null;
  const undatedFinished=finished.filter(r=>!validDate(r.ed)).length,undatedAbandoned=abandonedAll.filter(r=>!validDate(r.ed)).length;
  return {done,abandoned,sessions,clockSessions,active,pageReads,ratedReads,datedReads,formatReads,authorReads,progressReads,coverage,loggedSeconds,pages,undatedFinished,undatedAbandoned,lifetime,canCountAbandonment:cap.abandonment===true||(cap.abandonment!==false&&abandonedAll.length>0),hasActivity:active.length>0,actualPagesRead:null};
 }
 // Future adapters supply actual calendar dates without inventing midnight timestamps.
 // Namespaced IDs remain separate even when two sources use the same local identifier.
 function project(model){
  ReadingModel.validate(model);
  if(!model.source.libraryId)throw Error('A source-library identifier is required for the universal adapter projection.');
  const namespace=id=>JSON.stringify([model.source.adapter,model.source.libraryId,id]);
  const date=(t,d)=>d||day(t), units={page:'PAGE',time:'TIME',chapter:'CHAPTER',episode:'EPISODE',percent:'PERCENT'},formats={ebook:'eBook',audiobook:'audioBook',physical:'paperBook',other:'Other'},statuses={completed:'DONE',abandoned:'GIVE_UP',reading:'READING',paused:'PAUSE',planned:'WISH',unknown:'UNKNOWN'};
  const collections=new Map(model.collections.map(x=>[namespace(x.id),x.name])),series=new Map(model.series.map(x=>[namespace(x.id),x.name]));
  const books=model.books.map(b=>({id:namespace(b.id),modelId:b.id,title:b.title||'No recorded title',authors:b.authors||[],author:b.authors?.[0]||'Unknown',tags:(b.tags||[]).map(t=>'#'+t).join(' '),collection_keys:b.collectionIds.map(namespace),series_memberships:Object.fromEntries(b.seriesIds.map(id=>[namespace(id),true])),image:b.coverReference||'',isbn:b.isbn||'',created_at:b.createdAtMs,createdDate:b.createdDate||null,reads:[]}));
  const byId=new Map(books.map(b=>[b.modelId,b])),byReading=new Map();
  const reads=model.readings.map(r=>{const b=byId.get(r.bookId),x={b,modelId:r.id,status:statuses[r.status],start:r.startedAtMs,end:r.endedAtMs,sd:date(r.startedAtMs,r.startedDate),ed:date(r.endedAtMs,r.endedDate),star:r.rating??0,page:r.progress?.value??0,total_page:r.length?.value??0,page_type:units[r.length?.unit]||null,positionKnown:!!r.progress&&r.progress.unit===r.length?.unit,book_type:formats[r.primaryFormat]||null,primaryFormat:r.primaryFormat,read_timer_list:[]};b.reads.push(x);byReading.set(r.id,x);return x});
  const sessions=model.sessions.filter(s=>s.durationSeconds!==null&&date(s.startedAtMs,s.startedDate)).map(s=>{let r=byReading.get(s.readingId),x={modelId:s.id,r,d:date(s.startedAtMs,s.startedDate),h:s.startedAtMs===null?null:hour(s.startedAtMs),read_started_at:s.startedAtMs,elapsed_sec:s.durationSeconds};r.read_timer_list.push({read_started_at:s.startedAtMs,elapsed_sec:s.durationSeconds});return x});
  return {model,books,reads,sessions,collections,series,notes:model.notes.map(n=>({bid:n.bookId===null?null:namespace(n.bookId),created_at:n.createdAtMs,text:n.text})),streak:model.activity.map(a=>a.date),goals:model.goals.map(g=>({year:g.year,goal:g.target})),booksById:new Map(books.map(b=>[b.id,b])),localCovers:new Map(),rows:[]};
 }
 function cardReason(id,x,hero){
  const rules={books:x.done.length>0,time:x.sessions.length>0,streak:x.hasActivity,clock:x.clockSessions.length>0,marathon:x.sessions.length>0,oneDay:x.datedReads.length>0,length:x.pageReads.length>0,formats:x.formatReads.length>0,authors:x.authorReads.length>0,taste:x.coverage.genres.available>0,tropes:x.coverage.tropes.available>0,stars:x.ratedReads.length>0,ratings:x.ratedReads.length>0,dnf:x.canCountAbandonment&&x.abandoned.length>0};
  if(Object.hasOwn(rules,id)&&!rules[id])return id==='dnf'&&x.canCountAbandonment?'No recorded abandonments in this edition.':'No qualifying recorded data in this edition.';
  if(hero==='—')return 'No qualifying recorded data in this edition.';return '';
 }
 return Object.freeze({scope,project,cardReason,count,validDate});
})();
