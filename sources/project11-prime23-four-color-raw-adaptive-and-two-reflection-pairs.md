# One fixed four-color raw encoder, or a two-option projective router

Use [Hadamard's projective fragment model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fa21c023675e6ccc5ce6f3619fdc36d1f47dbabb/sources/project11-one-sided-projective-fragment-without-displacement.md) and [the one-cell histogram fault](https://github.com/eliottcassidy2000/absolute-shtuka/blob/41b3cd1ad309ae43de11dd7360688a2b7767bdf9/sources/project11-prime23-one-sided-fault-authenticated-fragment.md). The histogram can have one arbitrary overwritten nonzero charge cell. The side reads are authenticated, read from the underlying uncorrupted chart. The router knows the signed displacement d and the observed histogram, but the encoder is histogram-blind and does not know d.

1. **A single authenticated raw charge, chosen adaptively, still needs and suffices with four symbols, even with one fixed lookup.** The lookup accepts just its raw field value, no displacement, site, or other charge.
2. For a displacement-invariant *ratio* encoder, four symbols also suffice using a menu of **just two relative pairs**, (1,−1) and (2,−2). Pick one pair after the histogram. The same fixed lookup works for both. Two options are optimal in the ratio protocol, because no single fixed pair separates all relevant cross-chart collisions even at full projective precision.

The lower bound on alphabet size is a single four-chart faulty histogram fiber. It differs from the five-clique lower bound for a fixed, nonadaptive fragment: the latter joins edges from multiple histograms and need not fit inside one histogram.

## Replay and normalization

At d=1 there are 488 distinct ambiguous chart sets (several reports can give the same set); the largest set has size four. For general d, replacing q(x) by d⁻¹q(dx) transports the chart family, overwrite rule, and histogram buckets. For the raw lookup, replay all 22 scalings of each normalized candidate set. For the projective lookup, the scale cancels and no enlargement is needed. The router chooses a site or pair whose lookup values distinguish every chart still possible. The decoder then uses that same candidate set and query to read the four-symbol answer.

```js
const p=23,M=x=>(x%p+p)%p,V=Array.from({length:p},(_,i)=>i),U=V.slice(1);
const inv=[0,...U.map(x=>U.find(y=>x*y%p===1))],H=[2,11,20,21,22];
const ell=V.map(x=>{let z=1,v=0;for(const j of U){z=z*x%p;v=M(v+z*inv[j])}return v;});
const G=V.map(c=>c?M(U.reduce((s,d)=>s+(H.includes(d)?0:d===8?2:1)*c*ell[d*inv[c]%p],0)):0);
const rows=U.flatMap(t=>V.map(a=>({t,a,q:V.map(c=>M(t*(G[M(a+c*inv[t])]-G[a])))})));
const pop=a=>a===0?5:a===8?2:H.includes(a)?0:1;
const idx=new Map,pair=(a,b)=>23*Math.min(a,b)+Math.max(a,b);
function hist(i,x,y){let Q=rows[i].q,L=U.map(a=>{let b=(a+1)%p;return pair(a===x?y:Q[a],b===x?y:Q[b]);});return String.fromCharCode(...L.sort((a,b)=>a-b));}
for(let i=0;i<rows.length;i++)for(let x=0;x<p;x++)for(let y=0;y<(x?p:1);y++){
 if(x&&rows[i].q[x]===y)continue;
 const k=hist(i,x,y),old=idx.get(k);if(old===undefined)idx.set(k,i);
 else if(Array.isArray(old)){if(!old.includes(i))old.push(i);}else if(old!==i)idx.set(k,[old,i]);
}
const buckets=[...new Map([...idx.values()].filter(Array.isArray).map(x=>[x.join(),x])).values()];
const joints=U.flatMap(i=>U.filter(j=>j!==i).map(j=>[i,j]));
const L=joints.map(([i,j])=>rows.map(({q})=>q[j]?M(q[i]*inv[q[j]]):q[i]?23:24));

const raw=[3,3,0,1,2,0,1,1,0,0,3,3,1,2,2,2,2,0,3,1,1,2,0];
const proj=[1,0,3,2,1,0,2,1,1,1,2,3,3,2,2,0,0,1,2,0,1,3,3,0,3];
const R=[[1,22],[2,21]].map(([i,j])=>L[joints.findIndex(([a,b])=>a===i&&b===j)]);
const separates=(A,get)=>new Set(A.map(get)).size===A.length;
if(buckets.length!==488||Math.max(...buckets.map(B=>B.length))!==4)throw Error("buckets");
for(const A of buckets){
 for(const d of U)if(!U.some(j=>separates(A,i=>raw[M(d*rows[i].q[j])])))throw Error("raw lookup");
 if(!R.some(F=>separates(A,i=>proj[F[i]])))throw Error("ratio lookup");
}
if(L.some(F=>buckets.every(A=>separates(A,i=>F[i]))))throw Error("one pair would suffice");
```

The projective lookup labels 0 through 22 by the finite quotient, 23 by a nonzero numerator with zero denominator, and 24 by the zero pair. Both results observe the moving chart in this finite model; they are not a statement about the terminal Witt construction.
