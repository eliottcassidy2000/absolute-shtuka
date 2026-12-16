# An actual donor arc-mass cap first breaks meets at order B+4 in period two

The [all-span donor lift](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a02103ba2087841e6c9d09fa5f2e1e393a53023a/sources/bombieri-lang-donor-all-span-carry-lattice-and-bipartite-count.md) is a distributive lattice before imposing a global mass cap. At span L=B, an actual cap on total arc-label mass can destroy closure under meet, with no divisor-enabling assumption. For a simple strongly connected digraph of period two and B≥3, the first possible order is **B+4**. At B=3 this is seven vertices.

## Signed mass ledger

An edge u→v has label d(u)+B h_u−h_v for fixed phase digits d and carries h. Since the label lies in [0,B], absolute label mass equals the sum of the labels. The increment from the all-zero-carry mass is the sum of h_v times w_v=B·outdegree(v)−indegree(v). Every carry is binary: on a strongly connected chart each scalar lies in [0,B/(B−1)], as follows by tracing a cycle through the vertex, and B≥3. In particular bidirected graphs have increasing mass, so a sublevel set keeps meets. For a general directed chart, if two admitted lifts have a meet above the cap, their respective increments from that meet are both negative. They have disjoint difference supports, requiring at least two distinct negative-weight vertices. Dually a join failure requires at least two positive-weight vertices.

## Lower bound and construction

All arcs go between the two cyclic shores. A negative vertex has outdegree at least one and indegree at least B+1. If two negative vertices are on opposite shores, each shore has size at least B+1. If they are on the same shore and the whole graph has at most B+3 vertices, their shore has exactly two vertices and the opposite shore exactly B+1. Both negative vertices must have outdegree one, since outdegree two cannot give negative weight at indegree at most B+1. At most two opposite vertices then receive any arc, contradicting strong connectivity. This proves the lower bound.

For attainment, take shores of sizes 3 and B+1. Every large-shore vertex sends an arc to every small-shore vertex. Each of the first two small-shore vertices sends one arc back to a different large vertex, and the third sends to all large vertices. This is strongly connected and has period two. Use phase digits (0,1), with fractions 1/(B²−1), B/(B²−1). Set all other carries to zero and independently choose the first two small-shore carries. All four lifts are admissible, and their masses are 3(B+1), 3(B+1)−1 twice, and 3(B+1)−2. At cap 3(B+1)−1 the singleton lifts pass but their meet fails.

This cap is on affine arc labels, not the original Lean polynomial coefficient size.

```js
for(let B=3;B<=50;B++){
 const n=B+4,E=[[0,3],[1,4]];
 for(let j=3;j<n;j++){E.push([2,j]);for(let i=0;i<3;i++)E.push([j,i]);}
 for(let v=0;v<n;v++){
  const seen=new Set([v]);for(let k=0;k<n;k++)for(const [i,j] of E)if(seen.has(i))seen.add(j);
  if(seen.size!==n)throw Error("strong");
 }
 for(let mask=0;mask<4;mask++){
  const h=i=>i<2?(mask>>i)&1:0;
  const label=E.map(([i,j])=>Number(i>=3)+B*h(i)-h(j));
  if(label.some(x=>x<0||x>B)||label.reduce((a,b)=>a+b,0)!==3*(B+1)-h(0)-h(1))throw Error("mass");
 }
}
```
