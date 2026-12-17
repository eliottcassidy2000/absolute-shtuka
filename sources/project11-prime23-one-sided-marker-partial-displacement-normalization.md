# A partially marked displacement changes the one-sided Witt color budget

The [one-sided raw lookup](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2adc119cab34a35ea9416f061c81c32ae424a825/sources/project11-prime23-one-sided-marker-without-displacement.md) and [normalized patch](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e7373c5b913b91641b177634f4a20d00e1671216/research/project11-prime23-one-sided-puncture-sharp-ternary-fragment.md) are the endpoints. Suppose the encoder sees the raw charge but only the class dH of the marked displacement d, for a subgroup H of F_23^×. The decoder and the router selecting the relative site j still know d. The charge encoder is not told the absolute address j d, which would undo the restriction. All histograms are clean, and only the edge {0,d} is omitted.

**Transport rule.** Let E_j join the two charges at j in any pair of distinct charts with equal one-sided histogram at d=1. For packet budget retain only edges with unequal budgets. For a fixed coset choose a representative c, and divide the charge by c. Its remaining possible scale lies in H. Thus the exact alphabet size is the chromatic number of the graph with all pairs hE_j, h∈H, including impossibility for a loop. Necessity holds separately for each coset; sufficiency uses the same palette in each. This is a union before coloring, not a maximum of independently normalized chromatic numbers. Allowing the router to choose j from the supplied coset alone cannot beat the minimum over j, since all cosets have the same transported graph.

The intermediate marks are displacement up to sign (H={±1}, eleven possible classes), and just the quadratic character (H the squares, two possible classes). The full chart costs:

| Relative site j | Exact d | d up to sign | Quadratic character only | No d mark |
|---:|---:|---:|---:|---:|
| 2 | 3 | 4 | 12 | 12 |
| 5 | 3 | 4 | 9 | 12 |
| 7 | 3 | 5 | 12 | 12 |
| 10 | 4 | 5 | 12 | 23 |
| 12 | 3 | 4 | 12 | 23 |
| 14 | 4 | 4 | 9 | 12 |
| 17 | 3 | 4 | 12 | 23 |
| 19 | 3 | 4 | 9 | 13 |
| 22 (retained neighbor) | 3 | 4 | 9 | 13 |

Other relative sites have a loop already at d=1. At the retained neighbor the packet-budget prices are 2,2,3,3. Hence the character bit saves **four** colors there and **three** after optimizing the site. The original raw-optimal site 2 does not benefit at all from this bit. Knowing d only up to sign cannot get back to three colors. These are independent physical encoders with a fixed-site read, not an encoder that can select a site from the histogram or that can inspect the chart.

Connections used: [folded friezes](https://github.com/eliottcassidy2000/math/blob/53465712fb88a8864ab02e1a5d5d1ba75753ed64/research/heraclitus_frieze_eighth_wedge_factoring_ph_and_mc3_alias_20261215.md) distinguish a complete frame from its square-class bit; [pinned-height conflict graphs](https://github.com/eliottcassidy2000/math/blob/e7a6c114ec72b88e8ef8c21beca47aff4582dc61/research/gilbreath_zero_middle_unbounded_tags_one_bit_apex_union.md) show why one must specify whether conflicts survive a union; [the marked pivot descent audit](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9e6d1737e7d64428587927afbd9b4759e90c1864/sources/project11-auxiliary-pivot-source-coefficient-and-descent-freedom.md) separates normalization freedom from a surviving ratio. No claim about higher Witt elimination or a global shtuka.

## Exact replay

The chart generation and one-sided fibers below are reused from the raw-lookup note. The added coloring search selects a vertex of largest saturation and tries every legal existing color and at most one new color, up to color relabelling. Branches using the incumbent number of colors are unnecessary; the incumbent always has a verified coloring (initially the singleton palette). This gives both upper and lower bounds.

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
const assert=(v,m)=>{if(!v)throw Error(m);};
assert(String([1,2,3].map(k=>all.filter(x=>x.length===k).length))==='440,30,2','fibers');
function edges(j,budget=false){
 return collisions.filter(([a,b])=>!budget||pop(a.a)!==pop(b.a)).map(([a,b])=>[a.q[j],b.q[j]]);
}
function profile(E){
 return [...new Set(E.flatMap(([a,b])=>a&&b?[a*inv[b]%p,b*inv[a]%p]:[0]))].sort((a,b)=>a-b);
}
const good=U.filter(j=>edges(j).every(([a,b])=>a!==b));
assert(String(good)==='2,5,7,10,12,14,17,19,22','eligible sites');
const nonrat=j=>U.slice(1).filter(x=>!profile(edges(j)).includes(x));
assert(String(nonrat(22))==='13,16','retained complement');
for(const j of good){
 const E=edges(j), R=nonrat(j);
 assert(profile(E).includes(0),'zero must be singleton');
 const missing=(a,b)=>R.includes(a*inv[b]%p);
 for(const a of U)for(const b of U)for(const c of U)
  assert(!(a<b&&b<c&&missing(a,b)&&missing(a,c)&&missing(b,c)),'no missing triangle');
}
assert(nonrat(2).includes(22),'antipodes at 2');
const at1=edges(22),C=[0,1,1,1,2,1,1,1,2,1,0,1,0,1,2,0,2,2,0,0,2,1,2];
assert(at1.every(([a,b])=>C[a]!==C[b]),'ternary normalized coding');
assert(String(profile(edges(22,true)))==='4,6','budget ratios');

const {T,Z}=(()=>{

const H11=U.filter(x=>U.some(y=>y*y%p===x));
function exact(E,H){
const nb=Array(p).fill(0);for(const [a,b] of E)for(const h of H){let x=a*h%p,y=b*h%p;if(x===y)return {k:null};nb[x]|=1<<y;nb[y]|=1<<x;}
const popc=x=>{let n=0;while(x){x&=x-1;n++;}return n};
const color=Array(p).fill(-1), bits=Array(p).fill(0);let best=p,mask=V.slice();
function f(open,used){
if(!open){if(used<best){best=used;mask=color.slice();}return;}
if(used>=best)return;
let u=-1,score=-1;
for(const v of V)if(open>>v&1){const k=24*popc(bits[v])+popc(nb[v]&open);if(k>score){score=k;u=v;}}
const more=open^(1<<u);
for(let c=0;c<=used&&c<best-1;c++){if(bits[u]>>c&1)continue;
 const changed=[];color[u]=c;
 for(const v of V)if((nb[u]&more)>>v&1&&!(bits[v]>>c&1)){bits[v]|=1<<c;changed.push(v);}
 f(more,Math.max(used,c+1));
 for(const v of changed)bits[v]^=1<<c;color[u]=-1;
}}
f((1<<p)-1,0);return {k:best,mask};}
const T=[22,2,...good.filter(x=>x!==2&&x!==22)].map(j=>[j,...[[1],[1,22],H11,U].map(H=>exact(edges(j),H))]);
const Z=[22,2].map(j=>[j,...[[1],[1,22],H11,U].map(H=>exact(edges(j,true),H))]);
return {T,Z};
})();
const col=R=>R.map(x=>[x[0],...x.slice(1).map(y=>y.k)]);
assert(JSON.stringify(col(T))==='[[22,3,4,9,13],[2,3,4,12,12],[5,3,4,9,12],[7,3,5,12,12],[10,4,5,12,23],[12,3,4,12,23],[14,4,4,9,12],[17,3,4,12,23],[19,3,4,9,13]]','chart table');
assert(JSON.stringify(col(Z))==='[[22,2,2,3,3],[2,2,2,3,4]]','budget table');
const Ks=[[1],[1,22],U.filter(x=>U.some(y=>y*y%p===x)),U];
for(const [set,budget] of [[T,false],[Z,true]])for(const row of set)
 for(let k=0;k<Ks.length;k++)for(const [a,b] of edges(row[0],budget))for(const h of Ks[k])
 assert(row[k+1].mask[a*h%p]!==row[k+1].mask[b*h%p],'color witness');
console.log({chart:col(T),budget:col(Z)});
```
