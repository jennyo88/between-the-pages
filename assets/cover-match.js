/* Conservative work-level fallback; never edits imported metadata. */
(function(root){'use strict';
const norm=v=>String(v||'').normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/\b(?:volume|vol)\.?\s*(\d+)/g,'vol $1').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const isbn=v=>{let s=String(v||'').replace(/[-\s]/g,'').toUpperCase();if(/^\d{9}[\dX]$/.test(s)&&[...s].reduce((n,c,i)=>n+(c==='X'?10:+c)*(10-i),0)%11===0){s='978'+s.slice(0,9);s+=String((10-[...s].reduce((n,c,i)=>n+(+c)*(i%2?3:1),0)%10)%10);}return /^\d{13}$/.test(s)&&[...s].reduce((n,c,i)=>n+(+c)*(i%2?3:1),0)%10===0?s:''};
function candidates(book,docs){let title=norm(book.title),author=norm(book.author),id=isbn(book.isbn);if(!title||!author||author==='unknown'||!Array.isArray(docs))return [];let matches=docs.filter(d=>Number.isSafeInteger(d.cover_i)&&d.cover_i>0&&norm(d.title)===title&&Array.isArray(d.author_name)&&d.author_name.some(a=>norm(a)===author));if(id)matches=matches.filter(d=>Array.isArray(d.isbn)&&d.isbn.some(x=>isbn(x)===id));return [...new Map(matches.map(d=>[d.cover_i,d])).values()];}
const api={norm,isbn,candidates};if(typeof module==='object'&&module.exports)module.exports=api;else root.CoverMatch=api;
})(globalThis);
