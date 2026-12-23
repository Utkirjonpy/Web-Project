global.window=global;for(const n of[1,2,3,4])require('./lessons-'+n+'.js');require('./tables.js');require('./parse.js');
let e=0,q=0,ex=0,m=0;const ids=new Set;
for(const s of STATIONS){if(ids.has(s.id))console.log('dup',s.id),e++;ids.add(s.id);
 if(!s.rules.length||s.ex.length<3||s.gaps.length<4||s.bad.length<2)console.log('thin',s.id,s.ex.length,s.gaps.length,s.bad.length),e++;
 for(const g of s.gaps){q++;if(!g.s.includes('___')||g.o.length!==4||new Set(g.o).size!==4)console.log('gap',s.id,g),e++}
 for(const x of s.ex){ex++;if(!x.en||!x.uz)console.log('ex',s.id,x),e++}
 for(const x of s.bad){m++;if(!x.w||!x.r||!x.why||x.w===x.r)console.log('bad',s.id,x),e++}}
for(const t of TABLES)for(const r of t.rows)if(r.length!==t.h.length)console.log('row',t.id,r),e++;
console.log(LINES.length,'lines',STATIONS.length,'stations',q,'gaps',ex,'examples',m,'mistakes',TABLES.reduce((a,t)=>a+t.rows.length,0),'rows; errors',e);
