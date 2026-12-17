# An uncut pair histogram takes one adaptive five-symbol mark

Keep all 23 unordered pair observations at displacement d on the [506 moving Witt charts](https://github.com/eliottcassidy2000/absolute-shtuka/blob/43ec56d8ed71f308a6e5f0b034ff4cfe6cf66505/sources/project11-prime23-punctured-pair-histogram-decoder.md), including both edges incident to zero. The full histogram gives exactly the dilation t and primitive value G(a) at the hidden origin a. **No combination of unpunctured pair histograms recovers a.** After that histogram, one authenticated named charge encoded in **five symbols** recovers the chart, and five are necessary. With sites fixed in advance, one full charge never suffices and there are exactly **99 valid pairs** of sites.

For packet budget alone the adaptive mark costs one bit. Fixed sites still need two charges, with 209 valid pairs. The spare flag needs none. These are clean histograms. The authenticated encoder is supplied the histogram fiber and chosen site; the five-symbol claim is not a global color lookup on an unnormalized raw value.

For fixed t,G(a), substitute u=a+x/t in the two endpoints; the full histogram becomes the values of t(G(u)−G(a)) and t(G(u+d/t)−G(a)) for all u. This proves the upper limit on distinctions at every displacement. At d=1 the check gives 286 different histograms, exactly the number of (t,G(a)) fibers. Simultaneously scaling addresses and values gives the result at any nonzero displacement. The 286 fibers have sizes 1,2,3,4,5 with multiplicities 198,22,22,22,22. In every fiber there are at least nine sites whose scalar charges are pairwise distinct on that fiber. Choose one and rank its replies locally. The largest fiber forces five symbols; for the budget target there are at most two possible budgets in each fiber. With a uniform chart prior and locally chosen optimal binary prefix codes, the average extra length is (44+110+176+264)/506 = 594/506 bits.

```js
const p=23, V=Array.from({length:p},(_,i)=>i), U=V.slice(1), M=x=>(x%p+p)%p;
const inv=[0,...U.map(x=>U.find(y=>x*y%p===1))];
const H=[2,11,20,21,22], pop=x=>x===0?5:x===8?2:H.includes(x)?0:1;
const ell=V.map(x=>{let z=1,v=0;for(const j of U){z=z*x%p;v=M(v+z*inv[j])}return v});
const G=V.map(c=>c?M(U.reduce((s,d)=>s+pop(d)*c*ell[d*inv[c]%p],0)):0);
const rows=U.flatMap(t=>V.map(a=>({t,a,q:V.map(c=>M(t*(G[M(a+c*inv[t])]-G[a])))})));
function histFull(r){
 return V.map(c=>{const x=r.q[c],y=r.q[M(c+1)];return p*Math.min(x,y)+Math.max(x,y);})
 .sort((a,b)=>a-b).join();
}
const A=new Map(),J=new Set();
for(const r of rows){
 const k=r.t+","+G[r.a];if(!A.has(k))A.set(k,[]);A.get(k).push(r);J.add(histFull(r));
}
const fibers=[...A.values()];
if(A.size!==286||J.size!==286||fibers.some(A=>new Set(A.map(histFull)).size!==1))
 throw Error("histogram partition");
const f1=r=>r.a,f2=r=>pop(r.a),f3=r=>G[r.a]===7;
function good(B,D,f){
 const Y=new Map();for(const r of B){
  const k=D.map(d=>r.q[d]).join();if(Y.has(k)&&Y.get(k)!==f(r))return false;Y.set(k,f(r));
 }
 return true;
}
let one=[],two=[],least=[],max=[];
for(const f of [f1,f2,f3]){
 one.push(U.filter(d=>fibers.every(g=>good(g,[d],f))).length);
 let q=0;for(const a of U)for(const b of U)if(a<b&&fibers.every(g=>good(g,[a,b],f)))q++;
 two.push(q);
 least.push(Math.min(...fibers.map(x=>U.filter(d=>good(x,[d],f)).length)));
 max.push(Math.max(...fibers.map(x=>new Set(x.map(f)).size)));
}
if([one,two,least,max].map(x=>x.join()).join(";")!=="0,0,22;99,209,231;9,20,22;5,2,1")
 throw Error([one,two,least,max]);
```

The [one-cut ternary mark](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a076cf75c8a0c1d9c5e7a10ddefdc60a0d4ff81b/sources/project11-prime23-one-cut-histogram-ternary-mark.md) instead pays for a known puncture with a fixed lookup. The full-histogram result concerns an authenticated adaptive fragment in the fixed-product orbit, not a terminal Witt witness.
