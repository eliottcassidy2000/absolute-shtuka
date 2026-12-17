# One-sided pair-sum compression costs one more authenticated color at 23

This is the [normalized one-sided universal-coloring experiment](https://github.com/eliottcassidy2000/math/blob/d96087fd1eabb58f65b92fba9679ceea41293964/research/project11-prime23-corrupt-one-sided-histogram-universal-coloring.md) with one change: replace each anonymous unordered pair by its **sum in F_23** before making the histogram. Use displacement +1, omit its oriented zero-incident edge {0,1}, retain {22,0}, and allow one arbitrary overwrite at a nonzero site before the histogram. The side query authenticates the uncorrupted normalized charge. There are 506 marked charts, as before.

For recovering the whole chart, **one adaptive authenticated read still suffices, but now needs five symbols instead of four**. The alphabet and a menu of three possible sites can both be fixed in advance; use **{5,18,22}**, and choose just one of those sites after seeing the histogram. Two possible sites cannot work with **any** alphabet, even if encodings may vary by fiber. Among the 135 feasible raw three-site menus, **only {5,18,22}** supports any universal five-color lookup. For it one lookup in order of normalized charge 0,…,22 is

    0,2,3,2,2,3,4,0,4,1,1,4,3,1,2,2,3,1,4,1,3,3,4.

Thus the smallest global alphabet and the smallest menu are attainable together. This strictly rules out the old two-site/six-symbol tradeoff after compression: adding more symbols does not buy back a two-site menu.

Packet budget still needs just the universal **zero/nonzero bit** at a site picked from the histogram; there are exactly 22 cross-budget candidate sets. The spare flag needs no side read. A different option is two full authenticated reads at sites fixed in advance. That cost and the *sets of valid banks* are unchanged by compression: 99 banks for the whole chart and 209 for packet budget, exactly as for unordered pairs. This follows from inclusion of the full-pair success sets in the less constrained direction and equality of their exhaustive counts: any bank that works on pair sums also works on full pairs.

## Five-way fiber and exact verification

One faulty pair-sum histogram has five possible charts, all at dilation 6. The origins and allowed overwrites, as pairs (site,new value), are

    2: (22,0); 11: (22,14); 20: (22,9); 21: (1,12); 22: (1,6).

Their common histogram, in sorted order, is

    0,1,2,5,7,9,9,11,11,11,12,14,15,15,17,17,17,19,20,21,21,22.

This proves at least five symbols even if encoding may depend on the observed histogram. The exact census gives 214,876 distinct first reports and 579 distinct ambiguous chart sets. This is the unique five-chart candidate set (as a set of charts, not necessarily a unique assignment of fault parameters). Every candidate set has an injective true-charge site; compression thus changes the alphabet without increasing the number of side queries. To exhaust menu choices, count raw injective sites per candidate set. A common coloring works if each candidate set has at least one allowed site at which all candidate colors differ. A depth-first assignment over the 23 raw charges rejects a partial assignment only when all available sites of some candidate set have an already assigned collision. New colors are introduced in canonical order, losing no coloring up to permutation. This verifies menu uniqueness without a search cutoff.

```js
const init=()=>{
const p=23,V=Array.from({length:p},(_,i)=>i),U=V.slice(1),M=x=>(x%p+p)%p,iv=[0,...U.map(x=>U.find(y=>x*y%p===1))],H=[2,11,20,21,22],pop=x=>x===0?5:x===8?2:H.includes(x)?0:1;
const ell=V.map(x=>{let v=0,z=1;for(const j of U){z=z*x%p;v=M(v+z*iv[j])}return v});
const G=V.map(c=>c?M(U.reduce((v,u)=>v+pop(u)*c*ell[u*iv[c]%p],0)):0);
const R=U.flatMap(t=>V.map(a=>({t,a,bu:p-pop(a),sp:G[a]===7,q:V.map(x=>M(t*(G[M(a+x*iv[t])]-G[a])))})));
function obs(r,x,y){
 const A=U.map(u=>{let v=M(u+1);return M((u===x?y:r.q[u])+(v===x?y:r.q[v]));});
 return String.fromCharCode(...A.sort((a,b)=>a-b));
}
const map=new Map();
for(let i=0;i<R.length;i++)for(let x=0;x<p;x++)for(let y=0;y<(x?p:1);y++){if(x&&y===R[i].q[x])continue;let h=obs(R[i],x,y),v=map.get(h);if(v===undefined)map.set(h,i);else if(v instanceof Set)v.add(i);else if(v!==i)map.set(h,new Set([v,i]));}
const Groups=new Map();for(const S of map.values())if(S instanceof Set){const s=[...S];Groups.set(s.join(),s);}
const C=[...Groups.values()],pc=x=>x.toString(2).replace(/0/g,"").length;
return {p,V,U,R,C,obs};
};
const {p,V,U,R,C}=init();
const A=C.map(s=>U.map(x=>{
 const a=s.map(i=>R[i].q[x]);
 return new Set(a).size===a.length?a:null;
}));
const good=A.map(x=>x.reduce((a,b,i)=>b?a|1<<i:a,0));
const raw=(m)=>good.every(g=>g&m);
const triples=[];
for(let i=0;i<22;i++)for(let j=i+1;j<22;j++){
 if(raw((1<<i)|(1<<j)))throw Error("two-site menu");
 for(let k=j+1;k<22;k++)if(raw((1<<i)|(1<<j)|(1<<k)))triples.push([i,j,k]);
}
function solve(menu,H){
 const raw=A.map(s=>menu.map(x=>s[x]).filter(Boolean));if(raw.some(l=>!l.length))return {none:true};
 const constraints=[...new Map(raw.map(v=>{const a=v.map(x=>[...x].sort((a,b)=>a-b)).sort((a,b)=>a.join().localeCompare(b.join()));return [JSON.stringify(a),a];})).values()];
 const adj=V.map(()=>0),col=V.map(()=>-1),wt=V.map(()=>0);
 for(const s of constraints){for(const a of s)for(const i of a)wt[i]++;if(s.length===1){const a=s[0];for(const i of a)for(const j of a)if(i!==j)adj[i]|=1<<j;}}
 let calls=0;
 function viable(a){let m=0;for(const i of a){if(col[i]<0)continue;const b=1<<col[i];if(m&b)return false;m|=b;}return true}
 function rec(assigned,used){calls++;if(!constraints.every(s=>s.some(viable)))return null;if(assigned===(1<<23)-1)return col.slice();let best=-1,v=-1;
 for(const i of V)if(col[i]<0){let s=0;for(let m=adj[i]&assigned;m;m&=m-1)s|=1<<col[31-Math.clz32(m&-m)];let n=s.toString(2).replace(/0/g,"").length*100000+adj[i].toString(2).replace(/0/g,"").length*1000+wt[i];if(n>v){v=n;best=i;}}
 for(let x=0;x<Math.min(H,used+1);x++){col[best]=x;const r=rec(assigned|(1<<best),Math.max(used,x+1));if(r)return r;}col[best]=-1;return null;
 }
 return {col:rec(0,0),calls};
}
const wins=triples.filter(m=>solve(m,5).col).map(m=>m.map(i=>i+1));
const preset=[0,2,3,2,2,3,4,0,4,1,1,4,3,1,2,2,3,1,4,1,3,3,4];
if(C.length!==579 || C.filter(x=>x.length===5).length!==1 ||
 triples.length!==135 || JSON.stringify(wins)!=="[[5,18,22]]" ||
 !A.every(s=>[5,18,22].some(i=>s[i-1]&&new Set(s[i-1].map(y=>preset[y])).size===s[i-1].length)))
 throw Error("authenticated coloring check");
```

The [exact/noisy trace atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/exact-vs-noisy-traces/README.md) separates physical faults from a chosen response alphabet. The [older unnamed Rule 90 observer](https://github.com/eliottcassidy2000/math/blob/cd556f9c2dbfefb3c3477b119f13e0ade3841c25/research/rule90-carousel-arc-noise-and-golay-unnamed-autocorrelation.md) retains punctures when dropping output identities; [the prime-11 unknown-mode test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/89c3e6597a7e4b37843cd6d456e943656eb68134/sources/project11-prime11-known-top-mark-punctured-histogram-persistence.md) shows a different failure of pair-sum compression; [the prime-23 two-sided edge-sum observer](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e373ac571add64b6690c8f98609a2ee455d715b5/sources/project11-prime23-edge-sum-compression-sticky-and-refreshed.md) does not authenticate a side charge at all. Here it is the whole chart alphabet and the menu, not the query count, that pay for compression. No claim is made about the terminal arithmetic witness.

## Exact top mark can route the side site before the histogram

For each supplied top mark g=t≠0, there are **exactly four** raw-charge sites that work across every first histogram compatible with g. These sites can be chosen before any histogram is seen. The lists for g=1,…,11 are below; the lists at −g are identical.

```
1: 8,11,12,15
2: 1,7,16,22
3: 1,10,13,22
4: 2,9,14,21
5: 6,9,14,17
6: 2,3,20,21
7: 8,10,13,15
8: 4,5,18,19
9: 3,7,16,20
10: 5,11,12,18
11: 4,6,17,19
```

For example, knowing g=6 means a single fixed authenticated read at site 2 works; the five-chart fiber above has that *same* top mark throughout, so simply learning g does not shrink the five-symbol lower bound. For a menu of sites shared across all known marks, if the router must choose the site from the mark alone (not from the histogram) its exact minimum size is six. There are 704 such six-site menus, including {1,2,3,5,6,8}. These are raw-charge menus, not a claim about a single common five-color lookup under all these routes. This is a different restriction from the three-site menu of the main theorem, where the router can use the histogram.

Replay by intersecting each ambiguous candidate set with the mark class first, keeping sites that are injective on every resulting nontrivial fiber. Then enumerate six-site transversals of the eleven distinct lists, including smaller menus to certify none. There is a concrete check for the unused mark: the first histogram has exactly five competing origins at g=6 as above, so even conditional on the mark the pure alphabet lower bound does not improve.
