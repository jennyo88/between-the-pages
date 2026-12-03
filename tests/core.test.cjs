// Run: node tests/core.test.cjs (Node 20+). Synthetic data only.
const assert=require('node:assert/strict'), fs=require('node:fs'), vm=require('node:vm'), path=require('node:path');
const core=fs.readFileSync(path.join(__dirname,'../assets/core.js'),'utf8');
const ctx=vm.createContext({console,TextDecoder,TextEncoder,Blob,Response,DecompressionStream,Date,Intl,Uint8Array,DataView,Map,Set,performance});
vm.runInContext(fs.readFileSync(path.join(__dirname,'../assets/reading-model.js'),'utf8'),ctx);
vm.runInContext(core,ctx);
vm.runInContext(`
const fixtureDate=Date.UTC(2025,0,2,12);
const fixture=[['books','a',{title:'Fictional A',authors:['Reader Author'],tags:'#Fantasy #Adventure',reads:[{status:'DONE',start:fixtureDate,end:fixtureDate,star:5,page_type:'PAGE',total_page:200,read_timer_list:[{read_started_at:fixtureDate,elapsed_sec:3600}]}]}],['books','b',{title:'Fictional B',reads:[{status:'DONE',start:fixtureDate,end:fixtureDate,star:7,page_type:'PAGE',total_page:100},{status:'GIVE_UP',start:fixtureDate,end:fixtureDate}]}],['books','c',{title:'Fictional C',reads:null}],['streak_caches','2025-01-02',{}]];
const fixtureDB=normalize(fixture);
`,ctx);
const get=expression=>vm.runInContext(expression,ctx);
assert.equal(get('fixtureDB.books.length'),3);
assert.equal(get("fixtureDB.reads.filter(r=>r.status==='DONE').length"),2);
assert.equal(get("sum(fixtureDB.reads.filter(r=>r.status==='DONE').map(r=>r.total_page))"),300);
assert.equal(get('sum(fixtureDB.sessions.map(s=>s.elapsed_sec))'),3600);
assert.equal(get('fixtureDB.reads.filter(r=>r.star===5).length'),1);
assert.equal(get('fixtureDB.reads.filter(rated).length'),1);
assert.equal(get("fixtureDB.booksById.get('a').title"),'Fictional A');
assert.equal(get("days('2024-02-28','2024-03-01')"),2);
assert.equal(get('med([10,30,20,40])'),25);
assert.equal(get('day(Infinity)'),'');
assert.throws(()=>get('normalize({format:"between-the-pages-design"})'),/entry array/);
assert.throws(()=>get('sqliteRows(new Uint8Array(32).buffer)'),/Not a SQLite/);
const started=performance.now();assert.equal(get(`normalize(Array.from({length:20000},(_,i)=>['books',String(i),{title:'Synthetic',reads:[{status:'DONE',start:fixtureDate,end:fixtureDate,read_timer_list:[]}]}])).reads.length`),20000);
console.log('PASS: 20,000 synthetic records normalized in '+Math.round(performance.now()-started)+' ms (local Node runtime; not a browser benchmark).');
console.log('PASS: known counts, pages, timer duration, invalid ratings, missing data, dates, median, invalid files.');

assert.equal(get(`genres({tags:'#Romance #DarkRomance #FantasyRomance #EBook #Seinen #Manga #GreekMythology'}).sort().join(',')`),'Fantasy,Romance');
assert.equal(get(`tropes({tags:'#EnemiesToLovers #Enemies to lovers #Hockey #DarkRomance #SlowBurn'}).sort().join(',')`),'Enemies to lovers,Slow burn');
assert.equal(get(`['eBook','audioBook','paperBook','hardCover','pocketBook','unknown'].map(readingFormat).join('|')`),'Ebooks|Audiobooks|Physical books|Physical books|Physical books|Other / unknown');
assert.equal(get(`ratingDistribution([{star:0},{star:.5},{star:1},{star:1.5},{star:2.5},{star:3.5},{star:4.5},{star:5}]).map(x=>x[1]).join(',')`),'2,1,1,1,2');
console.log('PASS: genre aliases, excluded formats and audience tags, trope normalization, physical format grouping and non-overlapping rating buckets.');
