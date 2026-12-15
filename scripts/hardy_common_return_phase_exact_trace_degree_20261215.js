// Run with node. Enumerates circuit coset traces and section changes, r=2..10.
const assert = require("node:assert/strict");
function parity(x) { let p=0; for(;x;x&=x-1) p^=1; return p; }
for(let r=2;r<=10;r++){
  const n=1<<r, hs=[...Array.from({length:r},(_,i)=>1<<i),n-1];
  const masks=[new Set(),new Set()];
  for(let u=0;u<n;u++){
    const w=hs.reduce((s,h,i)=>s|(parity(u&h)<<i),0);
    masks[0].add(w); masks[1].add(w^n);
  }
  for(let b=0;b<2;b++) {
    assert.equal(masks[b].size,n);
    assert([...masks[b]].every(w=>parity(w)===b));
  }
  for(let omit=0;omit<=r;omit++){
    const mask=(2*n-1)^(1<<omit);
    const z=masks.map(s=>new Set([...s].map(w=>w&mask)));
    assert(z.every(s=>s.size===n));
    assert([...z[0]].every(w=>z[1].has(w)));
  }
  for(let g=0;g<n;g++){
    let fixed=0, trace=0;
    for(let i=0;i<=r;i++){
      const h=hs[i], pivot=h&-h;
      for(let x=0;x<n;x++) if(!(x&pivot)){
        let y=x^g;
        const crossed=Boolean(y&pivot);
        if(crossed)y^=h;
        if(y===x){fixed++;trace+=i===r&&crossed?-1:1;}
      }
    }
    const expected=g===0?(r+1)*n/2:hs.includes(g)?n/2:0;
    assert.equal(fixed,expected);
    assert.equal(Math.abs(trace),expected);
    assert.equal(trace<0,g===n-1);
  }
  console.log({rank:r,arity:r+1,addresses:(r+1)*n/2,translations:n});
}
