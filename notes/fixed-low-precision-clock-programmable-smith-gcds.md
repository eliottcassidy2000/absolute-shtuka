# The same low-precision clock code can hide arbitrary Smith profiles

The [projective-pair minimum banks](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f2c8bee9af6e6b91fe4b37d1a1ac27808cc46bb0/notes/projective-pairs-all-minimum-banks-antipodal-smith.md) already separate integer winding zero from winding two among parity-optimal deletions. In a parallel-path clock one can prescribe the entire list of surviving winding gcds, while keeping the physical graph, minimum banks, and **all edge-code outputs at every precision dividing a chosen modulus** unchanged. This is the [clock versus cokernel distinction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/period-vs-cokernel/README.md) on the same named edges, not a cross-prime descent claim.

## Construction

Choose an observation modulus B≥2 and any list g_0,…,g_(B−1) of nonnegative multiples of B (zero allowed). Between two terminals, put two internally disjoint paths in each residue class j, with signed clock windings j and j+g_j on their directed terminal-to-terminal walks. Use a geometric clock modulus M≥3, common terminal phase zero, and equal physical path length L≥M(B−1+max g_j). If comparing several lists take their common maximum in this inequality. A path of winding w≥0 uses Mw forward unit steps followed by zero steps to fill the length; its vertices remain distinct even when phases repeat. Choose L even and at least two if a bipartite simple physical graph is desired. A circuit going forward on a j=1 path of winding 1 and backward on a j=0 path of winding 0 makes the original graph saturated for every list.

An intact pair of paths survives as a simple circuit with winding equal to the difference of their windings. A path broken by exactly one deletion contributes two dangling paths, no circuit. Thus to kill winding modulo B, all intact paths must have one shared residue. With two paths per residue there must be at least 2B−2 physical deletions. Every minimum bank deletes exactly one edge from each of the other paths and leaves both paths in one residue intact. These are **all** the minimum banks, there are L^(2B−2) banks for each of the B choices, and each survivor is connected. Its winding subgroup is exactly g_j Z. At any test modulus D the [normalized rooted code's fiber](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6eb0a440a7520c58e3bf58c20f939ad4cf0f7448/notes/complete-clock-smith-fibers-and-prime-power-erasure-weights.md) therefore has gcd(D,g_j) possible winding values whenever nonempty. This includes D possibilities when g_j=0.

## Equality of whole low-precision codes, even under puncturing

Consider two lists on the same path graph. Their integer normalized carry cochains differ along each path by edge marks whose sum is a multiple of B. Over Z/B, integrate this difference along the paths from the first terminal with potential zero there. Every path assigns potential zero to the second terminal as well, and the internal vertices are private, so these path potentials give one global coboundary. Replacing the rooted vertex potential x by x plus this potential times h identifies the full sets of edge words δx+k h, preserving winding h. The same works modulo each divisor of B. Equality continues to hold after restricting to **any** set of named edges, because the full word sets with each h fixed are equal before restriction. It does not assert that the unshifted named vertex values have equal reports.

For example, on four equal-length paths B=2, the lists (0,0) and (2,2r) are indistinguishable by the entire binary code, including every puncturing. All optimal banks of the first kill integer winding, whereas those of the second split evenly between gcds 2 and 2r. For any fixed r the graphs can have exactly the same labeled physical vertices, edges, path lengths, and deletion costs. Taking larger L permits arbitrarily large r.

## Replay of the residue and Smith combinatorics
```js
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
let cases=0;
for(const B of [2,3,4,6])for(let mask=0;mask<16;mask++){
 const g=Array.from({length:B},(_,j)=>B*((mask>>j&1)?j+1:0));
 const w=g.flatMap((x,j)=>[j,j+x]);
 let best=Infinity, got=[];
 for(let s=1;s<(1<<w.length);s++){
  const I=w.filter((_,j)=>s>>j&1),h=I.reduce((a,b)=>gcd(a,b-I[0]),0);
  if(h%B)continue;
  const cost=w.length-I.length;
  if(cost<best){best=cost;got=[];}
  if(cost===best)got.push(h);
 }
 const sort=l=>l.slice().sort((a,b)=>a-b).join();
 if(best!==2*(B-1)||sort(got)!==sort(g))throw Error("bank profile");
 cases++;
}
if(cases!==64)throw Error("cases");
```
