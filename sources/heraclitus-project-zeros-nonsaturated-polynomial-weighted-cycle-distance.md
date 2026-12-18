# Below saturated precision, the marked polynomial code is a bipartite cycle code

The [earlier saturated residue-box test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/74332134d7d47007694a87a520c6aa89eccd3910/sources/heraclitus-project-zeros-saturated-residue-box-exact-error-erasure-distance.md) requires every box to be filled because it admits a primitive polynomial supported on a single box at the final digit. Dropping just the highest degree in **both** coordinates changes that obstruction: the bad support can be a six-cycle or longer, not a singleton or even necessarily a rectangle.

**Exact test.** For prime p and h≥1, let the unknown have bidegree at most (p−2,p−2), with integer coefficients read modulo p^h. Take any multiset of marked integer sample sites, each giving one evaluation modulo p^h. Positions with the same residue coordinates may have arbitrary and independent higher digits. Give edge (a,b) of the labelled bipartite graph K_(p,p) weight equal to the number of sample sites in that residue box. The minimum Hamming distance, with distinct coefficient messages counted even when they have the same report, is exactly the minimum total weight of a simple cycle. Consequently correction of t wrong reports and e declared erasures is possible exactly when that weighted girth is at least 2t+e+1. Zero weights are allowed. In particular exact noiseless recovery holds iff the **empty boxes form a forest**.

### Proof

Evaluation over F_p is injective on bidegrees at most (p−2,p−2), by successive applications of the univariate root bound. Summing any individual coordinate yields zero for every monomial of degree 0 through p−2 in that coordinate (including the constant by p=0). The resulting p×p arrays are exactly the arrays with row and column sums zero: prescribe the upper-left (p−1)×(p−1) block and the margins determine the rest, so their dimension is (p−1)^2, equal to that of the stated polynomials. Regard an array as a flow with edges oriented from row vertices to column vertices. Every nonzero conserved flow has an underlying simple cycle in its support: a leaf of a forest cannot support nonzero flow. Conversely an even simple cycle carries the alternating coefficients ±1, so it gives a nonzero array and hence a polynomial.

For a nonzero message difference modulo p^h, let v<h be the smallest valuation of its coefficients. Divide by p^v and reduce coefficients modulo p. The nonzero image boxes produce nonzero differences at **every** appropriately marked site in those boxes, regardless of higher digits. This proves the weighted-girth lower bound. For equality lift the F_p cycle polynomial with any integral coefficients and multiply by p^(h−1); its support at precision p^h is exactly that marked cycle, independently of jitter. The standard disjoint-ball distance argument gives the error and erasure rule, including failure when the distance is zero.

### Sharp layouts

- Exactly (p−1)^2 noiseless reads suffice: mark the complement of a spanning tree. Necessity follows from the dimension over F_p, or from the fact that a forest has at most 2p−1 edges.
- To survive one disclosed missing read, exactly (p−1)^2+1 sites suffice. Leave two disjoint stars empty, one centered on a row with the other p−1 column vertices as leaves, and one centered on that excluded column with the other p−1 row vertices as leaves. Each component is an induced tree, so any cycle has at least two edges between components. Mark every other box once. The lower bound follows by deleting one site and applying the noiseless lower bound.
- For p≥3 mark the six edges of an induced-in-the-zero-mask hexagon with weight zero, and every other edge of K_(p,p) with weight one. Every rectangle costs at least one, but the actual distance is zero. The four-slot Ferrers checkerboard test cannot stand in for the full cycle test. This is a signless support connection to the [Pollock cycle formulation](https://github.com/eliottcassidy2000/math/blob/4793284ff066dd74f906974a8aea00f18d01b1cf/research/heraclitus-pollock-balanced-arity-five-cycle-threshold.md); orientation and positivity there are additional marks, not properties of these signed finite-field flows.

### Source boundary

The original [M12603, w512847](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M12603.lean#L19-L25) uses a node set with a shared representative. The exact [M48617, w024930](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M48617.lean#L124-L151) compatibility proof passes through the injective node map v343061 and explicitly transports values via h on both chosen and original labels; w595728 injectivity alone does not do this. The [pinned parallel reading file](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/fdcd369af82144e9543786706ea52100278ceea6/Edition/P/PrimeCoordinates/G/GeodesicMixRowInterpolation.lean) still describes a marked row interpolant, not these polynomial constraints. The new finite result answers how much **labelled** scalar data can be lost in a specified two-coordinate test at p-adic precision; neither the degrees nor a Frobenius comparison are inferred from Lean.

### Exact replay

At p=3 and h=2 the following check compares all 6,560 nonzero coefficient differences against all 512 binary occupancy masks at a jittered set of sites, independently of the code proof. Multi-occupancy and all p,h are covered by the proof above.

```js
const pop=n=>n?1+pop(n&(n-1)):0;
function cycles(){
 const L=[];
 for(let m=0;m<512;m++){
  const deg=Array(6).fill(0),adj=Array.from({length:6},()=>[]);
  for(let i=0;i<9;i++)if(m>>i&1){const a=i/3|0,b=3+i%3;deg[a]++;deg[b]++;adj[a].push(b);adj[b].push(a);}
  const V=deg.map((d,i)=>d?i:-1).filter(i=>i>=0);
  if(!V.length||V.some(i=>deg[i]!==2))continue;
  const seen=new Set([V[0]]);for(const i of seen)for(const j of adj[i])seen.add(j);
  if(seen.size===V.length)L.push(m);
 }return L;
}
const L=cycles(), jitter=[[0,0],[3,4],[6,8],[4,0],[7,4],[1,8],[8,0],[2,4],[5,8]];
const supp=new Set();
for(let c=1;c<9**4;c++){
 let [a,b,d,e]=[1,9,81,729].map(k=>Math.floor(c/k)%9),m=0;
 for(let i=0;i<9;i++){const [x,y]=jitter[i];if((a+b*x+d*y+e*x*y)%9)m|=1<<i;}
 supp.add(m);
}
if(supp.has(0))throw Error("not injective");
for(let w=0;w<512;w++){
 const a=Math.min(...L.map(m=>pop(w&m))),b=Math.min(...[...supp].map(m=>pop(w&m)));
 if(a!==b)throw Error([w,a,b]);
}
return {cycles:L.length,nonzeroDifferences:9**4-1,occupancyMasks:512};
```
