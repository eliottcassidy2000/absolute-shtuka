# Compression raises the authenticated alphabet at 23

Compare [the one-sided full-pair authenticated menu](https://github.com/eliottcassidy2000/math/blob/d96087fd1eabb58f65b92fba9679ceea41293964/research/project11-prime23-corrupt-one-sided-histogram-universal-coloring.md) and [the sum histogram under physical faults](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e373ac571add64b6690c8f98609a2ee455d715b5/sources/project11-prime23-edge-sum-compression-sticky-and-refreshed.md). The initial histogram suffers at most one nonzero-site overwrite. An authenticated side query reports the true charge at one site selected from a fixed menu after the histogram arrives. The side encoder applies one preassigned lookup to the normalized field value. It does not need the first report, site choice, or chart. The displacement is normalized to 1, with a fixed orientation in the one-sided problem.

| Initial observer | Smallest possible menu | Alphabet on a smallest menu | Absolute alphabet lower bound |
|---|---:|---:|---:|
| one-sided full pairs (prior result) | 2 | 6 | 4 |
| one-sided pair sums | **3** | **5** | **5** |
| two-sided pair sums | **2** | **6** | 4 |

The one-sided compression from 276 possible pair labels to 23 sum labels eliminates the two-site option *even with uncompressed side values*, while requiring a fifth side symbol even when the menu is enlarged. Its five-color optimum is attained by menu **{5,18,22}** and charge colors, in order 0 through 22:
```
[0,2,3,2,2,3,4,0,4,1,1,4,3,1,2,2,3,1,4,1,3,3,4]
```

The two-sided sum observer has precisely three raw-feasible two-site menus: {2,5}, {7,16}, {18,21}. Every five-color lookup fails on each. Six colors suffice on **{2,5}**:
```
[0,1,4,2,1,3,0,3,5,4,2,3,3,4,3,2,2,2,5,1,1,4,4]
```

The distinct ambiguous candidate sets by cardinality are 424,131,23,1 at sizes 2,3,4,5 for one sided, and 364,80,6 at sizes 2,3,4 for two sided. A first-report fiber of size five supplies the one-sided alphabet lower bound before any palette optimization. The exhaustive proof of menu size uses each candidate set's bit mask of injective sites. A menu is legal with raw values iff it hits every mask. To rule out five colors on the two-sided pairs, require some allowed site of each candidate set to have all distinct colors, backtrack over global charge colors, and check that no search reaches its cutoff. This is about the fixed-product observer, not terminal Witt nonvanishing.

## Replay

```js
const get=(cut)=>{
const p=23,M=x=>(x%p+p)%p,V=Array.from({length:p},(_,i)=>i),U=V.slice(1);
const inv=[0,...U.map(x=>U.find(y=>x*y%p===1))],H=[2,11,20,21,22];
const ell=V.map(x=>{let z=1,v=0;for(const j of U){z=z*x%p;v=M(v+z*inv[j])}return v;});
const G=V.map(c=>c?M(U.reduce((s,d)=>s+(H.includes(d)?0:d===8?2:1)*c*ell[d*inv[c]%p],0)):0);
const rows=U.flatMap(t=>V.map(a=>({t,a,q:V.map(c=>M(t*(G[M(a+c*inv[t])]-G[a])))})));
const map=(()=>{
const p=23,U=Array.from({length:cut===2?21:22},(_,i)=>i+1),pair=(x,y)=>M(x+y);
const H=rows.map(({q})=>U.map(x=>pair(q[x],q[(x+1)%p])));
const L=V.slice(1).map(x=>U.flatMap((u,i)=>u===x?[[i,(u+1)%p]]:(u+1)%p===x?[[i,u]]:[]));
const map=new Map;
for(let i=0;i<rows.length;i++)for(let x=0;x<p;x++)for(let y=0;y<(x?p:1);y++){
 const q=rows[i].q;if(x&&q[x]===y)continue;const h=H[i].slice();
 if(x)for(const [j,v] of L[x-1])h[j]=pair(y,q[v]);
 const k=String.fromCharCode(...h.sort((a,b)=>a-b));(map.get(k)??(map.set(k,[]),map.get(k))).push([i,x,y]);
}

return map;})();

const groups=new Map();
for(const b of map.values()){
 const s=[...new Set(b.map(x=>x[0]))].sort((a,b)=>a-b);
 if(s.length>1)groups.set(s.join(","),s);
}

const R=[...groups.values()].map(s=>[null,...U.map(x=>{const a=s.map(i=>rows[i].q[x]);return new Set(a).size===a.length?a:null;})]);
const masks=[...new Set(R.map(s=>U.reduce((m,x)=>s[x]?m|(1<<(x-1)):m,0)))];
let min=24,best=new Set();if(!masks.includes(0)){
 const Q=masks.filter(x=>!masks.some(y=>x!==y&&(x&y)===y)).sort((a,b)=>a.toString(2).replace(/0/g,"").length-b.toString(2).replace(/0/g,"").length);
 function walk(m,n){
  if(n>min)return;
  const q=Q.find(x=>!(x&m));
  if(!q){if(n<min){min=n;best=new Set();}best.add(m);return;}
  for(let v=q;v;v&=v-1)walk(m|(v&-v),n+1);
 }
 walk(0,0);
}
const dist=new Map();for(const s of groups.values())dist.set(s.length,(dist.get(s.length)||0)+1);
return {R,rows,groups,masks,summary:{distinct:map.size,hist:dist.entries().toArray(),sets:groups.size,impossible:R.filter(s=>!s.some(Boolean)).length,menuMin:min,menus:[...best].map(m=>U.filter(x=>m&(1<<(x-1))))}};
};

function calc(R,menu,K,cap){
 const sets=R.map(s=>menu.map(x=>s[x]).filter(Boolean));if(sets.some(a=>!a.length))return null;
 const weight=Array(23).fill(0), adj=weight.map(()=>new Set());
 for(const s of sets){for(const a of s)for(const x of a)weight[x]++;if(s.length===1){const a=s[0];for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){adj[a[i]].add(a[j]);adj[a[j]].add(a[i]);}}}
 const C=weight.map(()=>-1);let calls=0,cut=false;
 const viable=(a)=>{let m=0;for(const x of a)if(C[x]>=0){const a=1<<C[x];if(m&a)return false;m|=a;}return true;};
 function run(done,used){
  if(++calls>cap){cut=true;return null;}if(!sets.every(s=>s.some(viable)))return null;if(done===23)return C.slice();
  let best=-1,v=-1;for(let z=0;z<23;z++)if(C[z]<0){let sat=0;for(const x of adj[z])if(C[x]>=0)sat|=1<<C[x];const w=sat.toString(2).replace(/0/g,"").length*30000+adj[z].size*1000+weight[z];if(w>v){v=w;best=z;}}
  for(let j=0;j<Math.min(used+1,K);j++){
   if([...adj[best]].some(x=>C[x]===j))continue;C[best]=j;const r=run(done+1,Math.max(used,j+1));if(r)return r;C[best]=-1;if(cut)return null;
  }return null;
 }return {menu,K,col:run(0,0),calls,cut};
}
const J=get(1),K=get(2);
for(const [Q,k,expected] of [[J,3,[[2,424],[3,131],[4,23],[5,1]]],[K,2,[[2,364],[3,80],[4,6]]]]){
 if(Q.summary.menuMin!==k||JSON.stringify(Q.summary.hist)!==JSON.stringify(expected))throw Error("raw menu or ambiguity");
}
if(JSON.stringify(K.summary.menus)!=="[[2,5],[7,16],[18,21]]")throw Error("two-site census");
function verify(R,menu,c){
 if(!R.every(s=>menu.some(x=>s[x]&&new Set(s[x].map(y=>c[y])).size===s[x].length)))throw Error("colored menu");
}
verify(J.R,[5,18,22],[0,2,3,2,2,3,4,0,4,1,1,4,3,1,2,2,3,1,4,1,3,3,4]);
verify(K.R,[2,5],[0,1,4,2,1,3,0,3,5,4,2,3,3,4,3,2,2,2,5,1,1,4,4]);
for(const menu of K.summary.menus){const z=calc(K.R,menu,5,50000);if(!z||z.cut||z.col)throw Error("five-color exclusion");}
```
