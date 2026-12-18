# One wrong Project Zeros comparison costs p²−1 marked reads

For the [non-saturated scalar interpolation model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3839fa9c7e6abc40503b8b53f8cffdc6b133eb96/sources/heraclitus-project-zeros-nonsaturated-polynomial-weighted-cycle-distance.md) at bidegree (p−2,p−2), distance is weighted girth on the named K_(p,p) residue grid. A read is an individual evaluation modulo p^h. This note optimizes the sampling layout, not the coefficient bound.

**Theorem.** For any prime p and h≥1, the least number of reads correcting one arbitrary erroneous report (or tolerating two declared erasures) is p²−1. For p≥3 every minimum occupancy layout is either (i) one missing box with all others read once, or (ii) two missing boxes on vertex-disjoint edges, one of their two cross edges read twice, and all remaining boxes read once. Thus at the marked six-coefficient-per-coordinate example p=7, noiseless reading uses 36 sites, but correcting one error needs exactly 48. There are p²+4·binom(p,2)² minimum occupancy masks for p≥3.

## Proof

Weight each edge by its nonnegative read multiplicity. The zero edges must form a forest. Let m be its number of components meeting both sides, with U left and V right vertices in these components. All other components are isolated vertices. The number of zero edges is z=U+V−m. If two vertices of a single component have an additional nonzero edge between them, its weight must be at least three, because the zero forest already supplies a path. Between any two different components, at most one edge may have weight one: any two parallel component edges, joined by zero-tree paths, form an actual simple cycle. These conditions suffice: after contracting the zero trees, any cycle of total weight less than three would induce either one positive internal edge or two weight-one parallel edges (a single intercomponent edge cannot be a closed walk). So the least cost for any particular zero forest is
```
p² − z + 2(I−z) + (p²−I−A),
```
where I counts all edges internal to zero components (including the zero edges), and A counts unordered adjacent component pairs. In the formula an internal positive edge adds two above its unit cost; among intercomponent edges, assign one per adjacent pair weight one, all others weight two. This realizes the lower bound.

Set x=U−m, y=V−m, and P=I−z≥0. There are p−m−x isolated left and p−m−y isolated right vertices. Counting pairs of mixed components, mixed-to-isolated adjacency and left-to-right isolated adjacency gives
```
A = p² − p(x+y) + xy − m(m+1)/2.
```
The saving from the all-one bank is therefore
```
m − m(m−1)/2 − (p−2)(x+y) + xy − P.
```
For m=0 the saving is zero. For m=1, P=xy so the saving is 1−(p−2)(x+y). For m≥2, x,y≤p−m≤p−2; hence xy≤(p−2)(x+y), and m−binom(m,2)≤1. When p≥3 equality in the xy bound requires x=y=0 (use 2xy≤(p−2)(x+y)). Thus minimum occurs only at m=1 or 2 with all mixed components single edges. They give exactly (i) and (ii), and deleting a single box always works, including at p=2. Their labelled count is p² plus two choices of perfect pairing on two chosen left and two chosen right labels, times two choices of doubled cross edge.

## Source and replay

I revisited the [MIT release index](https://math.mit.edu/~drew/alpoge-anon-claude/index.html) and the same pinned reading edition at fdcd369. In [original M48617, w024930](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M48617.lean#L124-L151), the step invoking w771558 uses the labelled hypothesis h on both representatives after transporting them through injective v343061. It does not assert an observation count or noise correction. The result here concerns the independent polynomial comparison model; it does not reconstruct the absolute object. As an independent finite replay, all 4^9 occupancy assignments with weights zero through three at p=3 yield minimum 8 with 45 layouts (higher weights cannot occur in a minimizer, by clipping at three).
```js
const cycles=[];
for(let m=1;m<512;m++){
 const adj=Array.from({length:6},()=>[]);
 for(let j=0;j<9;j++)if(m>>j&1){const a=j/3|0,b=3+j%3;adj[a].push(b);adj[b].push(a);}
 const v=adj.map((a,i)=>a.length?i:-1).filter(x=>x>=0);
 if(v.some(i=>adj[i].length!==2))continue;
 const s=new Set([v[0]]);for(const i of s)for(const j of adj[i])s.add(j);
 if(s.size===v.length)cycles.push(Array.from({length:9},(_,i)=>i).filter(i=>m>>i&1));
}
let best=Infinity,count=0;
for(let s=0;s<4**9;s++){
 const w=Array.from({length:9},(_,i)=>s>>(2*i)&3), n=w.reduce((a,b)=>a+b,0);
 if(n>best||cycles.some(C=>C.reduce((m,i)=>m+w[i],0)<3))continue;
 if(n<best){best=n;count=0;}count++;
}
return {best,count};
```
