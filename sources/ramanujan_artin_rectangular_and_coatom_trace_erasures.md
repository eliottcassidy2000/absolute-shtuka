# Rectangular Frobenius erasures factor; coatoms can hide arbitrarily many factors

This extends the [prime-chain ambiguity rank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f3e5c6bcb67789d3708feec3650568d5d477e288/sources/artin-dedekind-prime-chain-trace-erasure-sharp-rank.md) and [first-collision classification](https://github.com/eliottcassidy2000/abstract-structures/blob/15ed293ee4d62356b0b203a0ec93df43f5419bb8/concepts/same-address-descent/artin-chain-trace-erasure-first-collision-count.md). This is about permutation Frobenius of order dividing m, with rank always read. The [released trace-to-local-determinant interface](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M41335.lean#L32-L43) remains the input, not a Lean assertion about this erasure model.

## Erasing a Cartesian product of prime-exponent sets

Write m=M∏p_i^(J_i), with the p_i distinct and coprime to M. Fix b|M. Erase precisely b∏p_i^(e_i) for exponent tuples in E_1×…×E_k. Do not erase m. Split each E_i into maximal runs. A run starting at a has one-axis price 2p_i^(a+1) if its upper endpoint is below J_i, or p_i^a if it reaches J_i. Let C_i be the least price in coordinate i. If the erasure set is nonempty, the first ambiguous rank is
```
b rad(M/b) · 2^(omega(M/b)−1) · product_i C_i .
```
At that rank there is one binary collision, except when the p=2 axis ties between its earliest closed run and its terminal run. There are then two separate binary collisions, never a three-way fiber.

For the proof, invert the divisor traces into cycle masses. On the erased coordinates apply one first difference in each varying prime exponent. If z_e is the resulting mixed difference, the cycle-mass differences at bq∏p_i^e_i are the same z_e multiplied by μ(q) for squarefree q|M/b; the other coordinates are zero. Integrality is equivalent to b rad(M/b)∏p_i^e_i dividing z_e. Equal rank makes the collision cost half the total absolute mass, hence 2^(omega(M/b)−1) times Σ|z_e|. Products of maximal runs have disjoint difference supports, as a closed run extends by just its first retained coordinate. On each such extended block, the sum along any closed axis is zero for every fixed choice of the other coordinates. Conversely those zero sums allow one to integrate the difference and recover support in the erased box.

Normalize out the common divisor b rad(M/b). Induct on the number of axes. If the last axis is terminal, any nonzero slice occurs at i≥a and its norm is at least p_i^a times the lower-dimensional minimum. If the axis is closed, take its highest nonzero slice; its index is at least a+1. It has norm at least p_i^(a+1) times that minimum, and the other slices together have at least as much norm, since they must cancel it coordinate by coordinate. The product lower bound follows. It is attained by multiplying the one-axis minimizers: at a terminal axis one jump at a, and at a closed axis opposite jumps of size p_i^(a+1) at a and a+1. Equality in the argument forces exactly those last-axis slice locations, so by induction a minimizing run box has a unique witness up to changing its sign. Minimum boxes are products of minimum runs. A tie between runs occurs only when p_i=2 and their starts differ by exactly two, as in the chain result. The two boxes then occupy disjoint binary exponent bands. A surviving trace at the gap exponent and at the least occupied exponent in every other axis is positive on the earlier pair and zero on the terminal pair. Thus they do not form a common fiber.

Example: m=72, erase exponent tuples {0,2,3}×{0,1} for (2,3). The first rank is 12. Six fixed points plus one 6-cycle collide with three 2-cycles plus two 3-cycles. Separately three 4-cycles collide with one 12-cycle. The retained trace at 2 distinguishes the pairs.

## Erasing incomparable coatoms is very different

Choose k distinct primes p dividing m and erase only the traces at m/p. These are the immediate proper divisors, so all cycle counts at other proper divisors are still determined by Möbius inversion. The unknown counts satisfy one rank equation: after subtracting known mass, their contribution divided by m is c_m+Σ_p c_(m/p)/p. In a difference of two such solutions, reduce that equation after multiplying by ∏p modulo each p. Each changed count c_(m/p) changes by a multiple of p, costing at least m points in one of the two factors. A change of c_m alone is impossible at equal rank. Therefore the first ambiguous rank is exactly m; at that rank the single ambiguous fiber has **k+1 factors**, namely one m-cycle or p copies of an (m/p)-cycle for each erased coatom p. This excludes any uniform two-way bound once a Cartesian pattern is dropped. The first three-way example is m=6 with traces 2 and 3 lost: three 2-cycles, two 3-cycles, or one 6-cycle.

A small replay for both examples:
```js
function test(m,lost,R0,wanted){
 const D=Array.from({length:m},(_,i)=>i+1).filter(d=>m%d===0);
 const keep=D.filter(d=>!lost.includes(d));
 for(let R=1;R<=R0;R++){
  const A=new Map;
  function visit(i,r,c){
   if(i===D.length){
    if(r)return;
    const k=keep.map(t=>D.reduce((s,d,j)=>s+(t%d===0?d*c[j]:0),0)).join();
    A.set(k,1+(A.get(k)??0));return;
   }
   for(let n=0;n*D[i]<=r;n++)visit(i+1,r-n*D[i],[...c,n]);
  }
  visit(0,R,[]);
  const got=[...A.values()].filter(x=>x>1).sort((a,b)=>a-b);
  if(got.join()!==(R<R0?'':wanted.join()))throw Error([m,R,got]);
 }
}
test(72,[1,3,4,8,12,24],12,[2,2]);
test(6,[2,3],6,[3]);
```
