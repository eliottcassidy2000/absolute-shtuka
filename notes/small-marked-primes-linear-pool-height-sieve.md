# Small marked primes force linear pool heights, regardless of the row count

The [sharp large-prime pooling exponent](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7e0fcf5a43908be479fe50e0ec875b7aee89c4d7/notes/same-source-large-prime-hyperplane-cover-sharp-exponent.md) depends essentially on the primes being large. With adversarial small marks, a bank of O(H) primes can block **all** coefficient vectors of height H in any number r≥2 of rows. This is stronger than a logarithmic modification of the large-prime result. There is also a Jacobsthal upper bound independent of the number of rows. Both assertions concern the same rank-one local row module at a finite bank, not global Bézout or the released real comparison estimate.

## A first-coordinate sieve

Write the candidate coefficient as a=(a₁,…,a_r), with every |a_i|≤H, not all zero. At every prime p≤H, choose the local row to be the functional a↦a₁. Consequently any surviving coefficient must have a₁=±1: zero is killed and every other nonunit integer in the box has a prime factor ≤H. This stage uses π(H) marked primes. Take H≥2.

It suffices now to take a₁=1, because global sign does not change which primes kill the candidate. For every j∈[−H,H] choose a different prime greater than 2H and give it the local row a↦a₂−j a₁. These **2H+1** marks kill the whole remaining affine box, whatever the other coefficients. CRT realizes all the local rows by one tuple of r common integer row coefficients. The common divisor of those coefficients is a unit everywhere in the bank, so dividing it out does not change any of the tests.

The second stage is cost-optimal for the stated first-stage convention if every additional prime exceeds 2H. On the survivor slice a₁=1, a nonzero local equation with a nonzero free-variable coefficient kills at most (2H+1)^(r−2) vectors: fix all but that coordinate and use the fact that its interval has distinct residues. If the equation involves only a₁ it kills none. The whole survivor slice has (2H+1)^(r−1) vectors. So it takes at least 2H+1 additional primes, and the parallel cuts attain this.

Thus a bank of π(H)+2H+1 places suffices to force height above H, even if arbitrarily many rows are available. In particular the worst over unrestricted banks of s primes is Ω(s). This does not decide the best constant or whether there is a superlinear example.

## An upper bound with no dependence on the number of rows

Let the integer row coefficients be u₁,…,u_r and let P be the product of the marked primes. Starting with w=u₁, incorporate each next u_i by replacing w with w+t_i u_i. For every marked p, divide the pair (w,u_i) by its common local power of p. If both are exactly zero there is no condition; otherwise at least one normalized coefficient is a unit. The equality
```
v_p(w+t_i u_i)=min(v_p(w),v_p(u_i))
```
excludes either no residue for t_i modulo p, or exactly one. The [pinned two-row Jacobsthal argument](https://github.com/eliottcassidy2000/absolute-shtuka/blob/77c2fe3c83fb8c890dd499cb2b027d59cd17f5e5/notes/same-source-two-row-pool-jacobsthal-and-projective-budget.md) chooses |t_i|≤ceil((j(P)−1)/2) simultaneously. Induction preserves the minimum valuation among all rows seen. Crucially this is w+t_i u_i, not a product of coefficients: every previously chosen coefficient stays unchanged. Thus one pool with a₁=1 has coefficient height at most max(1,ceil((j(P)−1)/2)), independent of r and of the individual prime magnitudes once the Jacobsthal bound is applied. [Iwaniec's bound](https://doi.org/10.1515/DEMA-1978-0121) gives O(s² log²(2s)) for the unrestricted marked bank.

The finite [same-source witness-height example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d3cb4681858d9cdc404b59acf057e75aa233b30c/research/same-source-integral-witness-count-versus-pool-height.md) separates a read count from a physical coefficient bound. The [canonical-context test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c0c2bc6912ed51298fdca6db111aacbcaf879320/notes/canonical-digit-additive-period-and-ring-context-core.md) fixes which arithmetic actions are actually supplied. The [matrix path cost](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3ec38830dbc2f86f3acb87943b78be0cd074fd1f/notes/released-matrix-entropy-tensor-and-signed-gluing.md) likewise distinguishes coefficient magnitudes from the number of observations. In this example it is the small prime marks, not an increased fiber dimension, that spoil the large-prime geometry.
