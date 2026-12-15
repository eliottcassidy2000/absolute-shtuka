# Exactly 288 geometric pair reads protect the ternary pencil chart

This answers the physical pairing question in [Nemenyi's sparse-read bank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d3ae1bed6b66efa1be13a5b269c272316bb61d97/notes/project11-hesse-full-chart-two-secants-per-coded-read.md#free-ternary-contrast-180-pair-reads-for-120-free-symbols). Work on the named [complementary-pencil fixture](https://github.com/eliottcassidy2000/absolute-shtuka/blob/669d99277cb9a807860dcfa8abfe08de6075f9f0): all graph–pencil incidences are trusted; 96 graph–graph meetings have two independent ternary defect coordinates each. Two coordinates can share a report only if their meetings share a named graph. The two coordinates of one meeting are therefore allowed to share a report. For a fixed linear bank against one wrong ternary report, exactly **288** suffice and are necessary at each digit. This is not a bound on adaptive or unknown-fixture reads.

**Lower bound.** The report code needs distance at least three. Each of the 192 independently assignable coordinates appears at least three times, so reports involving at most two cost at least 288.

**Construction.** Let G be the bipartite graph with the 27 graph labels in each cover and the 96 meetings as edges. Assign one defect coordinate of a meeting to each endpoint. At each vertex of G, join the coordinates assigned there around a cycle, in any cyclic order. Also join the two coordinates of each original meeting by a matching edge. Every pair in this graph of coordinates obeys the named-graph restriction. There are 192 cycle edges and 96 matching edges. On a cycle read consecutive differences except on one designated edge where we read their sum. On matching edges read differences. The sign product on each vertex cycle is minus one. This construction uses both sums and differences over F3.

**Why the distance is three.** The fixture graph G has degree three or four, and deleting any two edges leaves it connected. Its vertex deletion graph G minus v is connected as well: each hypothetical component would have at least three edges to v, but v has degree at most four. The graph of coordinates therefore has no cut of size below three. If no vertex cycle splits across the cut, this is precisely the cut statement for G. If a cycle splits, it contributes at least two edges. Two split cycles already contribute at least four. With only one split cycle at v, a size-at-most-two cut has no matching edge across it. Because G minus v is connected, all other cycles must be wholly on the same side. At least one coordinate of the split cycle is opposite to its matching partner, contradiction.

For a difference word with proper nonempty support, each coordinate-graph edge leaving the support gives a nonzero read. If every coordinate is nonzero, each vertex cycle gives a nonzero read, since exact zero would propagate around a cycle with sign product minus one in odd characteristic. A one-coordinate difference has just three nonzero reads. The code thus has minimum distance three. Decoding can try zero or one altered report and solve the linear equations; distance ensures uniqueness. No information about the original Lean-selected pivot is assumed.

**Fixture certificate.** The list below is the graph–graph subset extracted from the fixed ternary change of basis and graph banks in the pinned source. Label the left family 0…26 and the right 27…53 by the lexicographic coefficient triple. Meet when the corresponding two vector planes share a residue line in F3^5. The source's finite rank calculation establishes that the reported coordinates really are free even after the trusted pencils are held fixed. For the graph step we replay all 4,560 distinct two-edge deletions:

```js
const E=[[0,31],[0,30],[0,53],[0,35],[1,37],[1,47],[1,46],[1,34],[2,28],[2,49],[2,43],[3,33],[3,28],[3,53],[3,34],[4,30],[4,33],[4,35],[4,50],[5,37],[5,35],[5,48],[6,37],[6,32],[6,53],[6,40],[7,50],[7,28],[7,45],[7,33],[8,42],[8,36],[8,44],[8,34],[9,35],[9,47],[9,40],[9,43],[10,42],[10,36],[10,39],[11,50],[11,46],[11,51],[12,51],[12,40],[12,27],[12,45],[13,49],[13,39],[13,32],[14,39],[14,51],[14,27],[15,45],[15,31],[15,44],[16,32],[16,49],[16,38],[16,29],[17,40],[17,44],[17,48],[17,31],[18,27],[18,46],[18,38],[19,41],[19,45],[19,29],[19,43],[20,47],[20,48],[20,52],[21,42],[21,36],[21,39],[22,41],[22,29],[22,51],[22,32],[23,44],[23,33],[23,52],[24,29],[24,38],[24,31],[24,30],[25,41],[25,30],[25,49],[26,38],[26,27],[26,50],[26,52]];
const d=Array(54).fill(0);
for (const [u,v] of E) {d[u]++;d[v]++;}
if (E.length!==96 || new Set(E.map(String)).size!==96 || d.some(x=>x!==3&&x!==4)) throw Error("fixture");
for(let i=0;i<96;i++)for(let j=i+1;j<96;j++){
 const A=Array.from({length:54},()=>[]);
 E.forEach(([u,v],k)=>{if(k!==i&&k!==j){A[u].push(v);A[v].push(u);}});
 const Q=[0], seen=new Set(Q);
 for(const u of Q)for(const v of A[u])if(!seen.has(v)){seen.add(v);Q.push(v);}
 if(Q.length!==54)throw Error("small cut: "+i+","+j);
}
```

The abstract move relates the [fixed-route recoloring](https://github.com/eliottcassidy2000/math/blob/0743a63b53d85cdaf7dcc1dc66d8e0d13efa9c3a/research/erdos151_fixed_routes_read_order_from_implication_reachability.md) and [planar signed frustration](https://github.com/eliottcassidy2000/math/blob/414809a19ab9b2cedca328aeab4b96ccb55c19db/research/erdos151-planar-signed-cut-beyond-hall.md) to read design: here we deliberately put one frustrated product on each real local cycle, rather than minimizing existing frustration. The construction does not require the isolated defect coordinates to respect a common multiplier.

## Stronger restriction: different meetings in every report

[Ramanujan's independent sharp construction](https://github.com/eliottcassidy2000/math/blob/21dd96648d78e2d2e9a63cea0b2dda93d99fadc0/research/ramanujan_project11_ternary_same_graph_pair_bank_288.md) asks whether the matching-edge reads can also be made to involve *different* meetings. Yes, at the same exact budget, using only sums.

Every connected graph with an even number of edges admits an orientation with every indegree even: orient arbitrarily and, from the leaves of a spanning tree back to its root, flip the parent edge if the current vertex has odd indegree. The root is then even by total parity. At each graph vertex v, pair the incoming edges arbitrarily. For two of them e=uv and f=wv, replace the two within-meeting pairs by the crossed pairs
```
(u,e) with (v,f)
(w,f) with (v,e).
```
Both reports mix distinct meetings sharing v. The new pairs still form a matching on all 192 coordinates. On contracting the untouched vertex cycles, this matching gives exactly the original graph G: its two edges still go from u to v and w to v. The same small-cut proof applies. For full support under sums, the 24 degree-three vertex cycles are disjoint triangles, each forcing a nonzero read. Thus we still have distance three using all sums and never pairing components of one meeting. This also explains the role of evenness: it is sufficient for the edge-ownership construction, not a necessary condition on every conceivable strict bank.

Append this to the fixture replay to construct and check the strict labeled bank:

```js
const owner=E.map(([u])=>u), P=Array(54).fill(null),seen=new Set([0]),Q=[0];
for(const u of Q)E.forEach(([v,w],k)=>{const b=v===u?w:w===u?v:-1;if(b>=0&&!seen.has(b)){seen.add(b);Q.push(b);P[b]=k;}});
const par=Array(54).fill(0);owner.forEach(u=>par[u]^=1);
for(const u of Q.slice(1).reverse())if(par[u]){const k=P[u],other=E[k].find(v=>v!==owner[k]);par[owner[k]]^=1;par[other]^=1;owner[k]=other;}
if(par.some(Boolean))throw Error("odd block");
const X=Array.from({length:54},()=>[]);
E.forEach((e,i)=>{X[owner[i]].push(i);});
const idx=(e,u)=>2*e+E[e].indexOf(u);
const match=[];
for(let v=0;v<54;v++)for(let j=0;j<X[v].length;j+=2){
 const [e,f]=X[v].slice(j,j+2),u=E[e].find(x=>x!==v),w=E[f].find(x=>x!==v);
 match.push([idx(e,u),idx(f,v)],[idx(f,w),idx(e,v)]);
}
const all=match.slice();
for(let u=0;u<54;u++){
 const L=[];E.forEach((e,i)=>{if(e.includes(u))L.push(idx(i,u));});
 L.forEach((x,i)=>all.push([x,L[(i+1)%L.length]]));
}
if(match.length!==96||new Set(match.flat()).size!==192||all.length!==288||
 all.some(([a,b])=>a>>1===b>>1||!E[a>>1].some(u=>E[b>>1].includes(u))))throw Error("illegal pair");
const ownSizes=X.reduce((h,L)=>(h[L.length]=(h[L.length]||0)+1,h),{});
console.log(ownSizes, d.filter(x=>x===3).length);
```

## All graph–pencil meetings as well: 360 sums, still no repeated meeting

[Shannon's independent signed prism](https://github.com/eliottcassidy2000/math/blob/c62aefe1cf06436fdd9cc0b477368d29bbc80d7d/research/project11_ternary_pencil_same_named_graph_sparse_optimal_prism.md) also prices the entire 120-meeting fixture. The crossed-pair construction gives the same exact 360 bound and needs only sums. Add all eight named pencil lines as vertices, four per side. Each has three distinct graph-line neighbors across the pair of covers: its three noncore points lie on distinct opposite graph lines, since a line meeting it in two points would be the same line. There are no noncore pencil–pencil meetings since the marked pencil planes meet only in the core. Thus adding these vertices preserves 3-edge-connectivity, all graph vertices have degree four, and eight vertex cycles are triangles. The full 120-edge meeting graph is still even for the ownership argument. The same all-sums distance proof and three-occurrence lower bound apply to the 240 free reported scalars with the named reflection/coordinate conventions of the fixture.

Full fixture: append the following extra edges to E; increase the number of original vertices to 62 and the expected matching size, coordinate count and total reads to 120, 240 and 360 in the crossing replay above.
```js
E.push(...[[2,59],[5,58],[10,60],[11,59],[13,58],[14,60],[15,60],[18,61],[20,59],[21,58],[23,61],[25,61],[54,43],[54,36],[54,41],[55,28],[55,46],[55,37],[56,42],[56,34],[56,53],[57,47],[57,48],[57,52]]);
```
