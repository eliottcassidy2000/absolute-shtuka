# Sharp collision ranks for rectangular erasures of divisor traces

The [prime-chain result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f3e5c6bcb67789d3708feec3650568d5d477e288/sources/artin-dedekind-prime-chain-trace-erasure-sharp-rank.md) extends to a full box across any number of prime exponents, in [both](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d89de2c39f4f663a202c66b090b0ee7ca73a10ee/sources/artin-rational-prime-chain-erasure-exact-rank.md) permutation and rational sectors. The factors multiply despite possible cancellation across layers. This is a divisor-trace reconstruction statement for a finite-order operator, not an absolute descent theorem.

Write m=M ∏ p_i^(J_i), with distinct p_i not dividing M, and fix d|M. Read all divisor traces except exactly d∏p_i^(j_i) with j_i∈[a_i,b_i] for every i. Retain T(m), so disallow d=M with every b_i=J_i. Put R=rad(M/d), k=ω(M/d).

The exact first common rank for two different factors agreeing on all retained reads is
```
 permutation: d R    2^(k−1) ∏ C_i
 rational:    d φ(R) 2^(k−1) ∏ H_i

 closed axis (b_i<J_i): C_i=2 p_i^(a_i+1), H_i=2 φ(p_i^(a_i+1))
 terminal    (b_i=J_i): C_i=H_i=p_i^a_i.
```
Only this rectangular erasure set is asserted; arbitrary unions of boxes need not reduce to a minimum over boxes.

For example, when m=180, erase traces 6,12,18,36 (the terminal 2×2 corner at the primes 2 and 3, with M=5). The first ambiguous rank is **30 for permutations** and **24 for rational representations**. In the permutation sector five 6-cycles and one 30-cycle have that common rank and agree on every retained trace. The trace difference at each of the four erased reads is 30, and it is zero everywhere else among divisors of 180.

## Why the layer lower bounds multiply

Let A_j be the difference of the traces on the d-strand, indexed by the exponent vector j, with negative-index values set to zero. Let D_j be its mixed first difference, applying the first-difference operator on every varying prime axis. Möbius inversion says that the signed cycle mass at d s∏p_i^(j_i) is μ(s)D_j for squarefree s|M/d, and is zero elsewhere. The exact integrality condition is dR∏p_i^(j_i) | D_j. Write D_j=dR (∏p_i^(j_i)) z_j.

The original A is recovered by weighted prefix sums of z on all axes. Being supported in the erased box means that the weighted prefix along any single axis vanishes outside its interval for every transverse index. Necessity follows by undoing the prefixes in the other axes; sufficiency follows by reapplying them. Hence this describes the admissible array by **one-axis fiber conditions**. For permutations put Y_j=(∏p_i^(j_i)) z_j. The rank norm is dR 2^(k−1) times the unweighted absolute sum of Y. In this basis each axis has zero entries before a; for a closed axis the fibers have sum zero, entries can continue only through b+1, and the first nonzero entry at level j must be divisible by p^j. Transverse factors only strengthen this requirement.

For rational factors the triangular basis change on divisors gives instead the suffix array U_i=Σ_(j≥i) z_j, with all inequalities coordinate-wise. Its rank norm is dφ(R) 2^(k−1) times the absolute sum of U weighted by ∏φ(p_i^(i_i)). This follows by the one-chain dimension tally on the unvaried primes and the suffix-sum identity on each varied prime. Each axis's one-dimensional constraints are the same weighted-prefix constraints as in one chain, expressed after that axis's own suffix change of basis. Changes of basis in all other axes preserve them: they are integral linear and invertible, as are suffix changes in the transverse coordinates. Thus every **layer** perpendicular to any one axis satisfies the entire lower-dimensional problem's constraints in the surviving coordinate basis.

Induct on the number of varying primes, using the already known minimum lower-dimensional norm B for a nonzero layer. The permutation normalization on a layer at j includes the p^j divisibility; dividing by p^j frees precisely that factor without affecting the other-axis constraints. On a closed axis there are at least two nonzero layers, and the last j is at least a+1. That layer costs at least p^(a+1)B. All other layers together cost at least as much by the triangle inequality and the zero total vector. On a terminal axis one nonzero layer at j≥a already costs p^a B.

For the rational case, take the last nonzero U layer at j, which equals the last increment layer. On a closed axis the dimension-weighted layer sum vanishes as a vector, and j≥a+1. Thus the last layer and the other layers each cost at least φ(p^(a+1))B. On a terminal axis with j≥a+1 the last layer alone costs at least p^a B. If j=a>0, the retained prefix at a−1 requires the sum of earlier layers, with their dimension weights, to equal p^(a−1) times the last layer. By the triangle inequality these layers cost at least p^(a−1)B, giving p^a B together with the last. When a=0 the last layer alone gives B. These vector inequalities prevent cancellations between the other axes from beating the product.

Finally tensor the one-axis extremizers: take the normalized increment sequence z_a=p, z_(a+1)=−1 for a closed axis, and z_a=1 alone for a terminal axis. The product gives an admissible integer array attaining every bound. Split the resulting virtual representation into positive and negative parts; rank is equal because T(m) is retained, and arbitrary common fixed points pad every larger rank. The construction requires order dividing m, not necessarily exact order m.
