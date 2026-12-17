# One authenticated bit jointly repairs both metadata fields after pair-sum compression

In the [prime-11 authenticated frontier](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f3a49db2f4cc0ae12ecbfb08eb618f3a93550f6f/sources/project11-prime11-compression-authenticated-site-alphabet-frontier.md), the top mark is supplied and one physical charge cell in the histogram may be overwritten. Reading only pair sums, neither puncture convention determines the spare flag. Nevertheless **the same fixed site and the same one-bit lookup jointly recover the packet budget and spare flag in both conventions**. This is not an inference from their separate individual optima.

Use relative site 8 and return zero for charge residues {0,5,6,9}, one otherwise. In each histogram fiber for either puncture convention, any two charts with different ordered metadata (budget, spare) have different bits. The bit is necessary: a compressed histogram leaves two different spare flags, and hence leaves different joint metadata. The receiver uses the histogram's stated puncture convention; the side encoder need not know it. This does not recover the whole chart, which has a larger authenticated alphabet frontier.

The finite replay inherits the chart and observer definitions from the linked source, then takes the union of the two families of fibers before testing a single lookup. There are 24 valid binary tables up to exchanging colors among the tables permitting at least one common fixed site. The concrete site-8 table is replayed independently of that enumeration.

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

const R=charts(true), G=[...groups(R,"sum",1),...groups(R,"sum",2)];
const key=i=>R[i].W+":"+R[i].sp;
const bit=i=>[0,5,6,9].includes(R[i].q[8]);
for(const s of G)for(const i of s)for(const j of s)
 if(key(i)!==key(j)&&bit(i)===bit(j))throw Error([i,j]);
const T=opt(G,R,key);
if(T.length!==2||T[0].best!==11||T[1].best!==1||T[1].num!==24)
 throw Error(JSON.stringify(T));
```

The joint-fiber criterion is the important distinction: two independently optimal metadata decoders need not fit into one shared bit. Here the single bit separates the union of the pair constraints rather than reporting the two answers separately. No statement about terminal auxiliary-polynomial nonvanishing is implied.
