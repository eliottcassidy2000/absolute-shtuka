# Forgetting both ratio sign and endpoint order costs a fourth clean color

For the clean one-sided histogram on the 506 moving prime-23 charts, a [projective pair of side charges](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fa21c023675e6ccc5ce6f3619fdc36d1f47dbabb/sources/project11-one-sided-projective-fragment-without-displacement.md) removes the need to tell the encoder the numerical displacement. This note asks which further physical labels it can forget. Use one fixed pair of distinct nonzero relative sites j,k for all charts. The side encoder sees only the designated quotient of the two authenticated charge values. It neither sees the displacement nor the histogram.

- **Unordered projective pair:** three colors still suffice, e.g. on {1,2}.
- **Sign-blind ordered ratio:** three colors still suffice, e.g. on {2,12}.
- **Both sign and order hidden:** precisely five pairs work even with unlimited alphabet. The best needs **four colors**, attained on {2,12} or {10,16}. At {2,12} one bit still determines the packet budget.
- The **quadratic character of the ordered ratio**, even distinguishing both ways to hit a zero coordinate and the zero vector, cannot recover the whole chart from any fixed pair.

## Exact equivalence relations

For two nonzero charges a,b let r=a/b. Interchanging endpoints sends r to r⁻¹. Hiding the sign of the ratio identifies r and −r. Hiding both therefore reports the orbit {r,−r,r⁻¹,−r⁻¹}; equivalently report (a⁴+b⁴)/(a²b²). Indeed r² and r⁻² are the two roots of a quadratic with that sum and product 1. Report a single distinct symbol for one zero when order is hidden, and another for two zeros. When order is retained, distinguish which coordinate is zero. These rules concern deliberately discarded report information, not actual charge faults.

The move x=d y and replacement of chart scale t by t/d multiply every charge by the same d. All the fragments in this note are projective, so it suffices to take displacement 1 and keep the one-sided histogram uncompressed. The 30 double and two triple histogram fibers give 36 unordered confusable chart pairs. For each relative-site pair, join their projected labels. A loop means the pair fails at every alphabet size; otherwise the minimum alphabet is the chromatic number. Exhaust all 231 site pairs and use a backtracking coloring of their small exact graphs. The right column counts only those usable with exactly the universal lower bound of three:

| Values retained | Usable pairs | Pairs allowing three colors |
|---|---:|---:|
| Ordered projective | 80 | 68 |
| Unordered projective | 16 | 3 |
| Sign-blind ordered | 41 | 6 |
| Sign-blind unordered | 5 | 0 |
| Quadratic character, ordered zero flags kept | 0 | 0 |

The five unordered sign-blind pairs and exact budgets are {2,12}:4, {3,22}:5, {4,20}:5, {9,16}:5, and {10,16}:4. The packet-budget bit on {2,12} can report whether the minimum representative of the nonzero ratio orbit is 1 or 5; zeros report 0. These exact orbit graphs complement the [absolute-charge alphabet bounds](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2adc119cab34a35ea9416f061c81c32ae424a825/sources/project11-prime23-one-sided-marker-without-displacement.md). This is a clean finite read, not a statement about the terminal Witt witness.

```js
const p=23, V=Array.from({length:p},(_,i)=>i), U=V.slice(1), M=x=>(x%p+p)%p;
const inv=[0,...U.map(x=>U.find(y=>x*y%p===1))];
const H=[2,11,20,21,22], pop=x=>x===0?5:x===8?2:H.includes(x)?0:1;
const ell=V.map(x=>{let z=1,v=0;for(const j of U){z=z*x%p;v=M(v+z*inv[j])}return v});
const G=V.map(c=>c?M(U.reduce((s,d)=>s+pop(d)*c*ell[d*inv[c]%p],0)):0);
const rows=U.flatMap(t=>V.map(a=>({t,a,q:V.map(c=>M(t*(G[M(a+c*inv[t])]-G[a])))})));
const D=new Map();
for(const r of rows){
 const key=V.slice(1).map(x=>{const a=r.q[x],b=r.q[M(x+1)];return Math.min(a,b)*p+Math.max(a,b);}).sort((a,b)=>a-b).join();
 if(!D.has(key)) D.set(key,[]);
 D.get(key).push(r);
}
const all=[...D.values()], collisions=all.flatMap(Q=>Q.flatMap((a,i)=>Q.slice(0,i).map(b=>[a,b])));
const edges=collisions;
function label(a,b,mode){
 if(!a&&!b)return 24;
 if(!a||!b)return mode.includes('swap')?0:(a?23:0);
 const r=a*inv[b]%p,i=inv[r];
 if(mode==='leg')return (U.some(x=>x*x%p===r)?1:2);
 const x=[r];if(mode.includes('sign'))x.push(p-r);
 if(mode.includes('swap')){x.push(i);if(mode.includes('sign'))x.push(p-i);}
 return Math.min(...x);
}
function color(E,K){
 const nodes=[...new Set(E.flat())],A=new Map(nodes.map(x=>[x,new Set()]));
 for(const [a,b] of E){if(a===b)return null;A.get(a).add(b);A.get(b).add(a);}
 nodes.sort((x,y)=>A.get(y).size-A.get(x).size);
 const C=new Map();
 function dfs(j){
  if(j===nodes.length)return true;
  const x=nodes[j];const lim=Math.min(K-1,1+Math.max(-1,...C.values()));
  for(let k=0;k<=lim;k++)if([...A.get(x)].every(y=>C.get(y)!==k)){C.set(x,k);if(dfs(j+1))return true;C.delete(x);}
  return false;
 }
 return dfs(0)?[...C]:null;
}
const T=[];
for(const [mode,ngood,nthree] of [['raw',80,68],['swap',16,3],['sign',41,6],['swapsign',5,0],['leg',0,0]]){
 const got=[];
 for(const x of U)for(const y of U)if(x<y){
  const E=edges.map(([a,b])=>[label(a.q[x],a.q[y],mode),label(b.q[x],b.q[y],mode)]);
  if(E.some(([a,b])=>a===b))continue;
  let k=1,C;while(!(C=color(E,k)))k++;
  got.push([x,y,k,C]);
 }
 if(got.length!==ngood||got.filter(x=>x[2]===3).length!==nthree)throw Error(mode);
 if(mode==='swapsign'){
   if(String(got.map(x=>x.slice(0,3)))!=='2,12,4,3,22,5,4,20,5,9,16,5,10,16,4')throw Error('signed unordered budgets');
   const B=edges.filter(([a,b])=>pop(a.a)!==pop(b.a)).map(([a,b])=>[label(a.q[2],a.q[12],mode),label(b.q[2],b.q[12],mode)]);
   if(!color(B,2)||color(B,1))throw Error('packet budget');
 }
 T.push([mode,got.length,got.filter(x=>x[2]===3).length]);
}
console.log(T);
```
