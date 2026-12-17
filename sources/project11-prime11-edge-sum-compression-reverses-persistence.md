# Prime 11: pair-sum compression reverses the usefulness of site and value persistence

Use the [22 charts at a supplied top mark g=1](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5742d0a4de5a0eaf2e04cb1ae67a3f77ebfe8ac9/sources/project11-prime11-punctured-histograms-known-top-mark-site-vs-value.md), but replace every unordered pair by its sum mod 11 before taking its histogram. This is the prime-11 counterpart to [Euler's prime-23 pair-sum compression](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e373ac571add64b6690c8f98609a2ee455d715b5/sources/project11-prime23-edge-sum-compression-sticky-and-refreshed.md).

| Persistence | Whole chart fixed/adaptive | Packet budget fixed/adaptive | Spare fixed/adaptive |
|---|---:|---:|---:|
| both fixed | 3/2 | 2/2 | 1/1 |
| site fixed | 5/3 | 4/2 | 1/1 |
| value fixed | 4/2 | 4/2 | 1/1 |
| both refreshed | impossible | impossible | 1/1 |

With full unordered values, fixing the site allows five safe two-query banks while fixing the value allows only two. With sums, the ordering **reverses**: fixed value needs four rather than five fixed queries, and two adaptive rather than three. The only optimal fixed-value chart bank is {1,2,4,5}. The only one-read spare bank under a fault is displacement 3, for every model.

The impossibility for the refreshed sum observer includes the budget itself. Take the doubled orbit at normalized origins 3 and 0, with budgets 10 and 8 and dilution parameter (field multiplier) 2 in both cases. At displacements 1,…,5, the first can choose overwrites (site,value)=(4,7),(5,7),(10,2),(4,0),(10,2), and the other can choose (9,9),(2,0),(8,9),(10,7),(6,10). Their respective histograms agree at each displacement. Their common top mark is unchanged as a supplied external mark because the physical fault affects only a reported charge, not the underlying chart.

The recurrence below retains a state (chart, persistent parameter), intersects the feasible state sets with each actual report, and tries all unread displacements recursively. An unresolved set at depth zero fails. This gives exact adaptive minima, not only a sufficient strategy. The fixed proof uses all pairwise intersection masks independently of the adaptive recurrence.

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
const z=[];for(const c of U){const h=M(c+d);if(!h)continue;const a=c===j?x:w[c],b=h===j?x:w[h];z.push(M(a+b));}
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
 const dyn=(k)=>{
 const memo=new Map();const rec=(S,used,n)=>{
 if(S.every(i=>outputOf(i,k)===outputOf(S[0],k)))return true;
 if(!n)return false;
 const key=used+':'+n+':'+S.join(',');if(memo.has(key))return memo.get(key);
 const allowed=new Set(S);let ok=false;
 for(let d=0;d<5;d++)if(!(used>>d&1)){
  let a=true;for(const L of F[d].values()){
   const T=L.filter(i=>allowed.has(i));if(T.length&&!rec(T,used|1<<d,n-1)){a=false;break;}
  }
  if(a){ok=true;break;}
 }
 memo.set(key,ok);return ok;
 };
 const init=states.map((_,i)=>i);for(let n=1;n<=5;n++)if(rec(init,0,n))return n;return null;
};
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
 const adaptive=dyn(k);
 output[mode][k]={N,bankList,adaptive,B1,amb:next.map(x=>x.length)};
 }
}
return {n:rows.length,rows,output};
}
const r=run(true);
const exp=[[3,2,2,2],[5,3,4,2],[4,2,4,2],[null,null,null,null]];
const got=["both","site","value","fresh"].map(m=>["chart","budget"].flatMap(k=>[r.output[m][k].N,r.output[m][k].adaptive]));
if(JSON.stringify(exp)!==JSON.stringify(got))throw Error(JSON.stringify(got));
console.log(JSON.stringify(r.output));
```
