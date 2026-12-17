# A physical charge fault differs from an arbitrary wrong pair

On [the 506 moving charts](https://github.com/eliottcassidy2000/absolute-shtuka/blob/90cf931bd6d7f643c9e6e8729cd728dc2babf84b/sources/project11-prime23-moving-origin-adaptive-charge-budget.md), use [the anonymous punctured pair observation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/43ec56d8ed71f308a6e5f0b034ff4cfe6cf66505/sources/project11-prime23-punctured-pair-histogram-decoder.md). A single physical charge cell at a nonzero site may be replaced by any field value. The two incident pairs change together; at a site adjacent to the puncture only one surviving pair changes.

**Persistent fault** (same site and replacement on every read): two fixed displacements suffice to recover the full chart. Use 1 and 4; with first displacement 1 every second choice in {4,5,6,7,9,10} works. Two fixed suffice for the budget (any second displacement after 1), and one suffices for just the spare flag. All counts are sharp.

**Fresh fault at each displacement** (one possibly new bad cell and value per read): two adaptive displacements still suffice for the whole chart or the budget. Without feedback the respective sharp counts are four and three, for example {1,2,3,4} and {1,2,3}. The spare flag still needs only one. The error is always in the underlying charge values, not a replacement of a single pair value or a whole histogram.

## Why the census certifies both models

Include the clean state and every site/replacement for each chart. One first query at displacement 1 gives 244,996 histogram states; 398 have more than one chart and 22 have more than one budget. No state crosses spare status. Any distinct first displacement is equivalent via dilation of all indices and an invertible scaling of charge values, which also maps allowed faults bijectively.

A persistent fault carries the exact (chart, site, replacement) states forward. A fresh fault carries only the chart. For the latter, compare the full second-query neighborhoods for each cross-target pair left by the first query. At least two second displacements separate each whole-chart bucket; at least seven separate each budget bucket. For fixed banks, give each cross-target pair a bit at every subsequent displacement where its two neighborhoods still overlap. Failure is exactly containment of the entire later bank in one bad mask: independent faults can realize a common transcript regardless of which distinct observations led to the collision. Enumerate these masks after normalizing a chosen bank element to 1. No triple works for the whole chart, and four does. This gives minimax including lower bounds, not merely a witness for the viable budgets.

## Relation to the repeated slots at 11

In [the 17-root quadratic example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/dda3e04b5f71599c037b08b02bfc7d452facfb97/sources/project11-quadratic-unramified-exact-eleven-root-minimum.md), the first displacement of each rational cluster enters through its sum. There are five rational within-cluster contrast directions invisible to all ten linearized moments: four at the repeated root 1 and one at root 6. On the aggregate residue sums the ten moment rows have rank ten on twelve field dimensions (two rational and five quadratic pairs). Mark the two rational sums to remove the last two aggregate directions: the remaining ten conjugate sites give a square Vandermonde, invertible and Frobenius-equivariant. No separate quadratic trace read is needed for this aggregate inversion. To recover each physically named rational slot, one still needs five independent within-cluster contrasts; symmetric quadratic trace probes cannot say which named rational occurrence moved.

## Replay

```js
const p=23,M=x=>(x%p+p)%p,V=Array.from({length:p},(_,i)=>i),U=V.slice(1);
const inv=[0,...U.map(x=>U.find(y=>x*y%p===1))],H=[2,11,20,21,22];
const ell=V.map(x=>{let z=1,v=0;for(const j of U){z=z*x%p;v=M(v+z*inv[j])}return v;});
const G=V.map(c=>c?M(U.reduce((s,d)=>s+(H.includes(d)?0:d===8?2:1)*c*ell[d*inv[c]%p],0)):0);
const rows=U.flatMap(t=>V.map(a=>({t,a,q:V.map(c=>M(t*(G[M(a+c*inv[t])]-G[a])))})));
function main(rows,G){
const p=23,U=Array.from({length:22},(_,i)=>i+1),steps=U.slice(0,11),A=U.concat(0),pop=a=>a===0?5:a===8?2:G[a]===7?0:1;
const E=steps.map(d=>A.filter(x=>x&&(x+d)%p).map(x=>[x,(x+d)%p]));
const pair=(x,y)=>23*Math.min(x,y)+Math.max(x,y);
const boards=rows.map(({q})=>E.map(edges=>edges.map(([x,y])=>pair(q[x],q[y]))));
const loc=E.map(edges=>A.map(x=>edges.flatMap(([u,v],i)=>u===x?[[i,v]]:v===x?[[i,u]]:[])));
function key(i,x,y,k){const h=boards[i][k].slice();if(x)for(const [j,v] of loc[k][x-1])h[j]=pair(y,rows[i].q[v]);h.sort((a,b)=>a-b);return String.fromCharCode(...h);}
let M=new Map;
for(let i=0;i<rows.length;i++)for(const x of A)for(let y=0;y<(x?23:1);y++){if(x&&y===rows[i].q[x])continue;const k=key(i,x,y,0),v=(i*23+x)*23+y;(M.get(k)??(M.set(k,[]),M.get(k))).push(v);}
const decode=z=>[Math.floor(z/529),Math.floor(z/23)%23,z%23];
function label(i,kind){return kind===0?i:kind===1?pop(rows[i].a):+(G[rows[i].a]===7);}
function split(bucket,k,kind){let out=new Map();
for(const z of bucket){const [i,x,y]=decode(z),q=key(i,x,y,k),l=label(i,kind);
if(out.has(q)&&out.get(q)!==l)return false;
out.set(q,l);}
return true;}
const vals=[...M.values()]; const hist=rows.map((_,i)=>key(i,0,0,0));const results=[];
for(const kind of [0,1,2]){
 const amb=vals.filter(b=>{const h=label(decode(b[0])[0],kind);return b.some(z=>label(decode(z)[0],kind)!==h)});
 const good=amb.map(b=>steps.slice(1).filter(d=>split(b,d-1,kind)));
 let all=steps.slice(1).filter(d=>good.every(g=>g.includes(d)));
 results.push({kind,amb:amb.length,min:good.length?Math.min(...good.map(x=>x.length)):null,none:good.filter(g=>g.length===0).length,all,maxBucket:Math.max(0,...amb.map(b=>b.length)),firstBad:good.findIndex(x=>!x.length)});
}
const needed=new Set();for(const b of vals){const ids=[...new Set(b.map(z=>decode(z)[0]))];if(ids.length>1)for(const i of ids)needed.add(i);}
const neigh=steps.map((d,k)=>{const ds=new Map;for(const i of needed){let ss=new Set([key(i,0,0,k)]);for(const x of U)for(const y of A)if(y!==rows[i].q[x])ss.add(key(i,x,y,k));ds.set(i,ss);}return ds;});
const fresh=[];for(const kind of [0,1,2]){
 const amb=vals.map(b=>[...new Set(b.map(z=>decode(z)[0]))]).filter(b=>b.some(i=>label(i,kind)!==label(b[0],kind)));
 const good=amb.map(b=>steps.slice(1).filter(d=>{for(let i=0;i<b.length;i++)for(let j=0;j<i;j++)if(label(b[i],kind)!==label(b[j],kind)){let a=neigh[d-1].get(b[i]),v=neigh[d-1].get(b[j]);for(const x of a)if(v.has(x))return false;}return true;}));
 const badPairs=[];
 for(const b of amb)for(let i=0;i<b.length;i++)for(let j=0;j<i;j++)if(label(b[i],kind)!==label(b[j],kind)){
 let mask=0;for(const d of steps.slice(1)){let v=neigh[d-1].get(b[i]),w=neigh[d-1].get(b[j]);for(const x of v)if(w.has(x)){mask|=1<<(d-1);break;}}badPairs.push(mask);}
 const triples=[];for(let d=2;d<=11;d++)for(let e=d+1;e<=11;e++)if(!badPairs.some(m=>(m&(1<<(d-1)))&&(m&(1<<(e-1)))))triples.push([1,d,e]);
 let fixedK=0,best=[];for(let k=0;k<=10&&!fixedK;k++){for(let m=0;m<2048;m+=2){let n=0;for(let v=m;v;v&=v-1)n++;if(n===k&&badPairs.every(b=>(b&m)!==m))best.push([1,...steps.slice(1).filter(d=>m>>(d-1)&1)]);}if(best.length)fixedK=k+1;}
 fresh.push({triples,fixedK,best:best[0],numBest:best.length,kind,min:good.length?Math.min(...good.map(g=>g.length)):null,bad:good.filter(g=>!g.length).length,fixed:steps.slice(1).filter(d=>good.every(g=>g.includes(d)))});
}
return {keys:M.size,results,fresh};}

const out=main(rows,G);
console.log(out.keys, out.results, out.fresh.map(({triples,...r})=>r));
```
