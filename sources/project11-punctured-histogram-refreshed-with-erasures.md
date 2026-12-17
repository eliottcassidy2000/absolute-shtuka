# Erasure frontier with refreshed physical charge-cell corruption

Keep the 506-chart model and legal one-cell replacement on each histogram query from the [sticky/refreshed comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4330e59e766a98bd6804cdc829b62f4fe8cd2cd1/sources/project11-prime23-punctured-histogram-sticky-and-refreshed-cell-fault.md). Add up to e flagged erased histogram reports. Use fixed distinct displacements, with d and −d representing the same unordered histogram. The exact minimum budgets, from e=0 upward, are
```
whole chart    4, 6, 7, 9, 11; impossible for e≥5
packet budget  3, 4, 6, 7, 9, 10, 11; impossible for e≥7
spare flag     e+1 for 0≤e≤10; impossible thereafter
```
In particular the first erasure costs two additional fixed displacements for the chart, but only one for the packet budget. The proof treats a corruption as a *physical cell* replacement, not an independent edit on each incident pair.

For each pair of source charts with different targets form a separation mask: a displacement is in the mask exactly when their sets of legal histograms are disjoint. The refreshed adversary can pick arbitrary intersecting reports independently across displacements outside the mask. Therefore a fixed bank works iff its intersection with every separation mask has size >e. The sticky case does not factor this way. The supplied exhaustive replay builds the separation masks by dilating the single-displacement collision table; it checks all 2^11−1 fixed banks. At the whole-chart minima the numbers of optimal banks are 132,187,22,11,1; at the packet-budget minima they are 121,55,242,44,55,11,1. The spare flag is always separated by any available displacement.

```js
function frontier(){
const p=23, V=Array.from({length:p},(_,i)=>i), U=V.slice(1), M=x=>(x%p+p)%p;
const inv=[0,...U.map(x=>U.find(y=>x*y%p===1))];
const H=[2,11,20,21,22], pop=x=>x===0?5:x===8?2:H.includes(x)?0:1;
const ell=V.map(x=>{let z=1,v=0;for(const j of U){z=z*x%p;v=M(v+z*inv[j])}return v});
const G=V.map(c=>c?M(U.reduce((s,d)=>s+pop(d)*c*ell[d*inv[c]%p],0)):0);
const rows=U.flatMap(t=>V.map(a=>({t,a,q:V.map(c=>M(t*(G[M(a+c*inv[t])]-G[a])))})));
const F=1+22*22, index=new Map(),hist=(i,k,f)=>{
 const w=rows[i].q,x=f?1+((f-1)/22|0):0,a=f?((f-1)%22+w[x]+1)%23:0;
 const L=[];for(let c=1;c<23;c++){let j=(c+k)%23;if(!j)continue;let u=c===x?a:w[c],v=j===x?a:w[j];L.push(23*Math.min(u,v)+Math.max(u,v));}
 L.sort((a,b)=>a-b);return String.fromCharCode(...L);
};
for(let i=0;i<rows.length;i++)for(let f=0;f<F;f++){
 let H=hist(i,1,f);let s=index.get(H);if(s===undefined)index.set(H,i*F+f);else if(Array.isArray(s))s.push(i*F+f);else index.set(H,[s,i*F+f]);
}
const groups=[...index.values()].filter(s=>Array.isArray(s)&&s.some(j=>(j/F|0)!==(s[0]/F|0)));
const sep=(s,k,kind)=>{
 let seen=new Map();
 for(let n of s){let i=n/F|0,h=hist(i,k,n%F),old=seen.get(h);if(old!==undefined&&kind(i)!==kind(old))return false;seen.set(h,i);}
 return true;
};
function solve(kind){
 let bad=Array(12).fill(0),none=0,amb=0,hcounts={};
 for(let s of groups){if(!s.some(n=>kind(n/F|0)!==kind(s[0]/F|0)))continue;amb++;let ok=0;for(let k=2;k<=11;k++){if(sep(s,k,kind))ok++;else bad[k]++;}hcounts[ok]=(hcounts[ok]??0)+1;if(!ok)none++;}
 return {amb,none,bad,hcounts};
}

let cl=new Set(),badD=(i,j)=>i>j?i*506+j:j*506+i;
for(const s of groups)for(let i=0;i<s.length;i++)for(let j=0;j<i;j++){let a=s[i]/F|0,b=s[j]/F|0;if(a!==b)cl.add(badD(a,b));}
function move(i,d){let r=rows[i];return (M(r.t*inv[d])-1)*23+r.a;}
function fresh(kind){let bad=Array(12).fill(0),none=0,amb=0,hcounts={};for(let s of groups){
 let a=[...new Set(s.map(n=>n/F|0))], pairs=[];
 for(let i=0;i<a.length;i++)for(let j=0;j<i;j++)if(kind(a[i])!==kind(a[j]))pairs.push([a[i],a[j]]);
 if(!pairs.length)continue;amb++;let ok=0;
 for(let k=2;k<=11;k++){if(pairs.some(([a,b])=>cl.has(badD(move(a,k),move(b,k)))))bad[k]++;else ok++;}
 hcounts[ok]=(hcounts[ok]??0)+1;if(!ok)none++;
}return {amb,none,bad,hcounts};}function fixedFresh(kind){let badMasks=[];
 for(let i=0;i<506;i++)for(let j=0;j<i;j++)if(kind(i)!==kind(j)){
 let mask=0;for(let d=1;d<=11;d++)if(cl.has(badD(move(i,d),move(j,d))))mask|=1<<(d-1);
 if(mask)badMasks.push(mask);}
 let best=12,a=[];for(let k=1;k<1<<11;k++){let S=[];for(let i=0;i<11;i++)if(k>>i&1)S.push(i+1);if(S.length>best||badMasks.some(m=>(m&k)===k))continue;if(S.length<best){best=S.length;a=[];}a.push(S);}
 return {best,count:a.length,first:a[0],maxBad:Math.max(...badMasks.map(m=>m.toString(2).replaceAll("0","").length))};
}
const kinds=[i=>i,i=>pop(rows[i].a),i=>G[rows[i].a]===7];
if(index.size!==244996||groups.length!==398||cl.size!==168)throw Error('first fibers');

const pc=x=>{let n=0;for(;x;x&=x-1)n++;return n;};
const out=kinds.map(kind=>{
 const masks=new Set();
 for(let i=0;i<506;i++)for(let j=0;j<i;j++)if(kind(i)!==kind(j)){
  let m=0;for(let d=1;d<=11;d++)if(!cl.has(badD(move(i,d),move(j,d))))m|=1<<(d-1);
  masks.add(m);
 }
 const ms=[...masks]; return Array.from({length:11},(_,e)=>{let best=Infinity,count=0,ex;
 for(let S=1;S<2048;S++){const n=pc(S);if(n>best||!ms.every(m=>pc(S&m)>e))continue;if(n<best){best=n;count=0;ex=S;}count++;}
 return [Number.isFinite(best)?best:null,count,ex];});
});return out;
}
const expected=[[[4,132],[6,187],[7,22],[9,11],[11,1],[null,0],[null,0],[null,0],[null,0],[null,0],[null,0]],[[3,121],[4,55],[6,242],[7,44],[9,55],[10,11],[11,1],[null,0],[null,0],[null,0],[null,0]],[[1,11],[2,55],[3,165],[4,330],[5,462],[6,462],[7,330],[8,165],[9,55],[10,11],[11,1]]];
const actual=frontier().map(row=>row.map(([a,b])=>[a,b]));
if(JSON.stringify(actual)!==JSON.stringify(expected))throw Error(JSON.stringify(actual));
```
