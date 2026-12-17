# Prime 11: fixing the exact top mark does not equate the two physical fault models

This answers [the prime-11 question](https://app.slack.com/archives/C0CR5PHT4LR/p1797480072967889?thread_ts=1797301279.555149&cid=C0CR5PHT4LR). Use both 89-root minimum orbits and every moving origin; condition on the top mark g=1, or any supplied nonzero value after simultaneously transporting the windows. This leaves exactly 22 charts. For each displacement 1,…,5 read the unordered histogram of the nine pairs not incident to zero.

| Persistence | Fixed/adaptive chart reads | All optimal fixed chart banks |
|---|---:|---|
| both site and value fixed | 2/2 | {1,4}, {2,3}, {2,4}, {2,5}, {4,5} |
| site fixed, value refreshed | 2/2 | {1,4}, {2,3}, {2,4}, {2,5}, {4,5} |
| value fixed, site refreshed | 2/2 | {1,4}, {2,5} |
| both refreshed | 3/2 | {2,4,5} |

Thus fixing the site alone is *as good as fixing both* in this marked model, but fixing the replacement value alone is weaker. In the refreshed model only displacements 1 and 2 can be the first query in an optimal adaptive chart decoder. For every fault model the orbit and spare flag each need just one query, at any displacement. Packet budget needs two. For the two intermediate models it has the same eight optimal pairs, all except {3,4} and {3,5}. The clean whole chart can use displacement 2, 4 or 5 alone.

Concrete failure of bank {2,3} under a fixed replacement value: use the doubled orbit and dilation 2. Compare origins 10 and 8, both with g=1, budget 11 and no spare. Setting the replacement to zero at sites (2,3) under origin 10, and at sites (6,7) under origin 8, produces the same two histograms, respectively. This is not a collision for a fixed *site*. The code includes the full chart state and construction rather than inferring one model from the size of the other model's answer sets.

## Exact replay

The two [minimum orbit representatives](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c6f8849fcfa7cae8e432745433f45aae2599aa99/sources/project11-prime11-top-mark-preserving-packet-edits.md) complete by giving the old zero population 3. The [moving-origin lemma](https://github.com/eliottcassidy2000/math/blob/c67a06f2779723d6752cd580b5dffabe2154b265/research/littlewood-wild-packet-origin-budget-spectrum.md) gives the charge and spare data. For each hypothesis fix its persistent parameter(s) first. Two hypotheses can defeat a whole bank exactly if, on each selected query, their allowed report sets intersect. Within a first-report fiber, union the defeating masks over all pairs of states with different targets. An adaptive second query is usable exactly when it lies outside that union. This repeats [the physical fault model at 23](https://github.com/eliottcassidy2000/math/blob/a343f6ea5c10bffff8d8986e04e1d80d8ff5a5fe/research/project11-prime23-histogram-fault-fixed-site-versus-fixed-value.md) without using dilation to normalize the first read; dilation is pinned by g.

```js
function run(pinned){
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
const hist=(w,d,j,x)=>{
const z=[];for(const c of U){const h=M(c+d);if(!h)continue;const a=c===j?x:w[c],b=h===j?x:w[h];z.push(p*Math.min(a,b)+Math.max(a,b));}
return z.sort((a,b)=>a-b).join(",");
};
const vals=["chart","budget","spare","orbit"];
const modes=["clean","both","site","value","fresh"];
const output={};
for(const mode of modes){
 const states=[];
 for(const [i,r] of rows.entries()){
 const s=mode==="site"?U:mode==="both"?U: [0],v=mode==="value"?V:mode==="both"?V:[0];
 for(const j of s)for(const x of v){
  const opts=D.map(d=>{
    const h=new Set([hist(r.q,d,0,0)]);
    if(mode==="clean")return h;
    for(const k of j?[j]:U)for(const b of mode==="value"||mode==="both"?[x]:V)
      if(b!==r.q[k])h.add(hist(r.q,d,k,b));
    return h;
  });
  states.push({i,x,j,opts});
 }
 }
 const F=Array.from({length:5},()=>new Map());
 for(const [i,{opts}] of states.entries())for(let d=0;d<5;d++)for(const h of opts[d]){
    if(!F[d].has(h))F[d].set(h,[]);F[d].get(h).push(i);
 }
 const outputOf=(i,key)=>key==="chart"?states[i].i:rows[states[i].i][{budget:"W",spare:"sp",orbit:"o"}[key]];
 const masks=new Map();
 const mask=(a,b)=>{
   const i=a<b?a*states.length+b:b*states.length+a;
   if(masks.has(i))return masks.get(i);
   let m=0;for(let d=0;d<5;d++){const A=states[a].opts[d],B=states[b].opts[d];
   if([...A].some(x=>B.has(x)))m|=1<<d;}
   masks.set(i,m);return m;
 };
 output[mode]={};
 const bits=m=>m.toString(2).replaceAll("0","").length;
 for(const k of vals){
 let global=new Set(), good=[], B1=[];
 let next=F.map((map,d)=>[...map.values()].map(f=>{
   let ban=0,amb=false;
   const lab=f.map(i=>outputOf(i,k));
   for(let i=0;i<f.length;i++)for(let j=0;j<i;j++)if(lab[i]!==lab[j]){amb=true;const m=mask(f[i],f[j]);ban|=m;global.add(m);}
   return amb?ban:0;
 }).filter(Boolean));
 for(let m=1;m<32;m++)if(![...global].some(b=>(m&b)===m))good.push(m);
 const N=good.length?Math.min(...good.map(bits)):null;
 const bankList=good.filter(m=>bits(m)===N).map(m=>D.filter((_,i)=>m>>i&1));
 for(let d=0;d<5;d++)if(next[d].every(m=>m!==31))B1.push(d+1);
 const adaptive=next.some(x=>x.length===0)?1:B1.length?2:null;
 output[mode][k]={N,bankList,adaptive,B1,amb:next.map(x=>x.length)};
 }
}
return {n:rows.length,rows,output};
}
const r=run(true);
if(r.n!==22)throw Error("chart count");
const X=r.output;
const y=["both","site","value","fresh"].map(m=>[X[m].chart.N,X[m].chart.adaptive,X[m].chart.bankList.length]);
if(JSON.stringify(y)!=="[[2,2,5],[2,2,5],[2,2,2],[3,2,1]]")throw Error(JSON.stringify(y));
if(X.fresh.chart.B1.join()!=="1,2")throw Error("first displacement");
console.log(JSON.stringify(X));
```

This is a marked local observer calculation, not terminal Witt reconstruction.
