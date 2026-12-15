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
