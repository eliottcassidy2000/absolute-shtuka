# One missing zero edge needs only a ternary mark

For the [506 moving prime-23 charts](https://github.com/eliottcassidy2000/absolute-shtuka/blob/43ec56d8ed71f308a6e5f0b034ff4cfe6cf66505/sources/project11-prime23-punctured-pair-histogram-decoder.md), keep all unordered pairs at displacement d except the outgoing pair at zero. A *single trit* about the charge on the incoming zero edge restores exact chart identification. A bit cannot suffice, even if its rule is allowed to depend on the histogram already observed.

For d=1, the one-cut histogram has 440 singleton fibers, 30 pairs, and **two triples**. In chart notation (t,a), those triples are
```
(6,2), (6,11), (6,20)      incoming charges 0,14,9
(17,1), (17,6), (17,15)   incoming charges 17,15,3
```
The input token is q(−d), the charge at the tail of the retained incoming edge. Color two field values differently whenever they occur at this token in one histogram fiber. The conflict graph at d=1 has 30 edges and a triangle (already forced by either triple); the following explicit coloring in order 0,…,22 uses only three values:
```
0,1,1,1,2,1,1,1,2,1,0,1,0,1,2,0,2,2,0,0,2,1,2
```
The color, not the full charge, is the only extra report made. For a general d≠0 use the same coloring on d⁻¹q(−d): change coordinates x↦dx and replace t by t/d, so all charge values are divided by d and the one-cut convention is unchanged. This is a clean compression result; it does not make a wrong trit harmless. With a uniform chart prior and reliable histogram, a prefix code can even use no bits on singletons, one on doubletons, and lengths 1,2,2 on each triple, for expected additional cost 70/506 bits.

```js
const p=23, V=Array.from({length:p},(_,i)=>i), U=V.slice(1), M=x=>(x%p+p)%p;
const inv=[0,...U.map(x=>U.find(y=>x*y%p===1))];
const H=[2,11,20,21,22], pop=x=>x===0?5:x===8?2:H.includes(x)?0:1;
const ell=V.map(x=>{let z=1,v=0;for(const j of U){z=z*x%p;v=M(v+z*inv[j])}return v});
const G=V.map(c=>c?M(U.reduce((s,d)=>s+pop(d)*c*ell[d*inv[c]%p],0)):0);
const rows=U.flatMap(t=>V.map(a=>({t,a,q:V.map(c=>M(t*(G[M(a+c*inv[t])]-G[a])))})));
const groups=new Map();
for(const r of rows){
 const key=U.map(c=>{
  const a=r.q[c],b=r.q[(c+1)%p];return p*Math.min(a,b)+Math.max(a,b);
 }).sort((a,b)=>a-b).join();
 if(!groups.has(key))groups.set(key,[]);groups.get(key).push(r);
}
const color=[0,1,1,1,2,1,1,1,2,1,0,1,0,1,2,0,2,2,0,0,2,1,2], profile={},E=new Set();
for(const A of groups.values()){
 profile[A.length]=(profile[A.length]??0)+1;
 if(new Set(A.map(r=>color[r.q[22]])).size!==A.length)throw Error("color");
 for(let i=0;i<A.length;i++)for(let j=0;j<i;j++)
  E.add([A[i].q[22],A[j].q[22]].sort((a,b)=>a-b).join());
}
if([profile[1],profile[2],profile[3],E.size].join()!=="440,30,2,30")throw Error(profile);
```
This is an exact observer of the fixed most economical inventory orbit, not an observer of an arbitrary polynomial or the terminal Witt witness.
