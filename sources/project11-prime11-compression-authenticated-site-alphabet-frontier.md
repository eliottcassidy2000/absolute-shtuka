# The authenticated alphabet increases after pair-sum compression at 11

Use [the two moving minimum orbits conditioned on g=1](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5742d0a4de5a0eaf2e04cb1ae67a3f77ebfe8ac9/sources/project11-prime11-punctured-histograms-known-top-mark-site-vs-value.md). Fix displacement 1. We receive its histogram with at most one corrupted nonzero charge cell, followed by one authenticated charge label from a site selected using that histogram. The site menu and a **single common** lookup from residue to symbol are fixed in advance. Puncture either the edge starting at zero or both edges incident to zero. Compare reporting full unordered pairs with reporting only their field sums, as in [the earlier persistence contrast](https://github.com/eliottcassidy2000/absolute-shtuka/blob/611ebe9a3d504a97385b052b9ef806c4cc3e0e88/sources/project11-prime11-edge-sum-compression-reverses-persistence.md). The analogous [prime-23 universal coloring](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d96087fd1eabb58f65b92fba9679ceea41293964/sources/project11-prime23-corrupt-one-sided-histogram-universal-coloring.md) prompted the comparison.

| Histogram | Punctures | Pareto pairs (menu size, symbols) for whole chart |
|---|---:|---|
| Full pairs | one | (2,2), (1,4) |
| Full pairs | both | (1,2) |
| Pair sums | one | (2,3), (1,4) |
| Pair sums | both | (2,3), (1,4) |

With full pairs and one puncture, a binary lookup suffices through menu {5,7}. With both punctures, the same binary lookup at site 5 alone suffices. Pair sums destroy that option: three symbols and two sites are needed even though a single site can work with four symbols. Examples of two-site menus are {4,9} after one puncture and {7,9} after both. A one-site four-symbol lookup works at site 2 in both compressed models. Packet budget still takes one site and two symbols in all four models. The spare flag is already determined by either full-pair histogram, but not by either compressed one.

## Exact finite proof and witness conventions

Complete the old zero population to three in each orbit. Dilate each orbit by the unique multiplier giving g=1, and allow any of the eleven origins. For a given corrupted histogram, retain the *true* chart candidates; the side report reads the uncorrupted value even if that site was corrupted in the histogram. For every partition of the eleven charge values into k symbols, a candidate site works on a histogram fiber exactly when all differently labeled chart pairs in that fiber map to different symbols there. Thus the site search is a hitting set of explicit feasible-site masks. Enumerating set partitions as restricted-growth strings covers all lookups up to symbol relabeling; enumerating all nonempty masks of the ten physical sites covers all menus. Keeping separate the histogram fiber and the fixed lookup is essential: the lookup cannot vary with the histogram. For k>4 nothing can improve the lower bound of one site.

The replay prints concrete successful lookups (array entries correspond to residues 0 through 10) and their menus. It also checks the Pareto frontier and the separate packet budgets. This is a finite local read model, not a terminal Witt claim.

```js
function charts(pinned){
const p=11,V=Array.from({length:p},(_,i)=>i),U=V.slice(1),D=U.slice(0,5),M=x=>(x%p+p)%p;
const I=[0,...U.map(x=>U.find(y=>x*y%p===1))];
const ell=V.map(x=>{let z=1,v=0;for(const j of U){z=z*x%p;v=M(v+z*I[j])}return v});
const bases=[[3,1,1,1,1,1,1,0,0,2,0],[3,0,1,0,1,1,1,1,1,1,1]];
const rows=[];
for(const [o,base] of bases.entries()){
 const G=V.map(c=>c?M(U.reduce((s,d)=>s+base[d]*c*ell[d*I[c]%p],0)):0);
 const g=M(U.reduce((s,u)=>s+u*base[u],0));
 const hs=V.filter(u=>base[u]===0);if(!hs.every(u=>G[u]===G[hs[0]]))throw Error("hole");
 for(const t of U)if(!pinned||M(t*g)===1)for(const a of V){
 const q=V.map(c=>M(t*(G[M(a+c*I[t])]-G[a])));
 rows.push({o,t,a,q,g:M(t*g),W:11-base[a],sp:G[a]!==G[hs[0]]});
 }
}
return rows;
}
function groups(rows,type,omit){
const p=11,V=Array.from({length:p},(_,i)=>i), index=new Map(), M=x=>x%p;
for(let i=0;i<rows.length;i++)for(const j of V)for(const x of V){
 const w=rows[i].q,L=[];
 for(const k of V){
  const h=M(k+1);if(!k||omit===2&&!h)continue;
  const a=k===j&&k?x:w[k], b=h===j&&h?x:w[h];
  L.push(type==="sum"?M(a+b):p*Math.min(a,b)+Math.max(a,b));
 }
 const h=L.sort((a,b)=>a-b).join();
 if(!index.has(h))index.set(h,new Set());index.get(h).add(i);
}
return [...new Map([...index.values()].map(s=>{const a=[...s].sort((a,b)=>a-b);return[a.join(),a]})).values()];
}
function opt(groups,rows,key){
 const Q=rows.map(r=>r.q),U=Array.from({length:10},(_,i)=>i+1), V=Array(11).fill(0), pop=Array.from({length:1024},(_,i)=>i.toString(2).replaceAll("0","").length);
 const g=groups.map(a=>U.map(j=>a.flatMap((u,i)=>a.slice(i+1).filter(v=>key(u)!==key(v)).map(v=>[Q[u][j],Q[v][j]])))).filter(a=>a[0].length);
 const result=[];
 for(let k=1;k<=4;k++){
  let best=11,win=null,num=0;const covers=[...Array(1024).keys()].slice(1).sort((a,b)=>pop[a]-pop[b]);
  function test(){
   const L=[];
   for(const a of g){let mask=0;for(let j=0;j<10;j++)if(a[j].every(([u,v])=>V[u]!==V[v]))mask|=1<<j;
   if(!mask)return;L.push(mask);}
   const c=covers.find(m=>pop[m]<=best&&L.every(x=>x&m));
   if(c===undefined)return;
   if(pop[c]<best){best=pop[c];num=0;}
   num++;win={c:U.filter((_,j)=>c>>j&1),v:V.slice()};
  }
  function gen(j,n){if(j===11){if(n===k)test();return;}if(n+11-j<k)return;
   for(let i=0;i<Math.min(n+1,k);i++){V[j]=i;gen(j+1,Math.max(n,i+1));}
  }
  gen(1,1);result.push({k,best,win,num});
  if(best===1)break;
 }
 return result;
}
const R=charts(true), cases=[["full",1],["full",2],["sum",1],["sum",2]];
if(R.length!==22)throw Error("charts");
const outs=cases.map(([t,m])=>[opt(groups(R,t,m),R,i=>i),opt(groups(R,t,m),R,i=>R[i].W)]);
const expected=[[11,2,2,1],[11,1],[11,11,2,1],[11,11,2,1]];
if(JSON.stringify(outs.map(z=>z[0].map(q=>q.best)))!==JSON.stringify(expected))throw Error("frontier");
if(outs.some(z=>String(z[1].map(q=>q.best))!=="11,1"))throw Error("budget");
console.log(JSON.stringify(outs));
```
