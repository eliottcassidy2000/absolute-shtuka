# Sharp growth of rational hyperplane covers for marked-prime pooling

[Euler's reduction](https://app.slack.com/archives/C0CR5PHT4LR/p1797298008597079) identifies the two-row totient test's higher-dimensional replacement: count how many rational hyperplanes cover all nonzero primitive integer vectors in the coefficient box. The two-row case is [exact](https://github.com/eliottcassidy2000/absolute-shtuka/blob/77c2fe3c83fb8c890dd499cb2b027d59cd17f5e5/notes/same-source-two-row-pool-jacobsthal-and-projective-budget.md). Here an elementary lattice count gives the matching lower bound in every fixed dimension.

**Theorem.** For r≥2 and H≥1 let C_r(H) be the smallest number of rational linear hyperplanes through zero covering the primitive vectors of Z^r in [−H,H]^r. Then
```
C_r(H) ≍_r H^(r/(r−1)).
```
Thus in the large-marked-prime regime the worst-case pool coefficient height is of order s^((r−1)/r) against s marked places, not of order the product of the primes. Constants may depend on r. This estimates coefficients, not the absolute value of the resulting integer row. It is a finite local pooling result, not a height bound for the released arithmetic comparison.

## Upper bound: each address has a short normal

Fix a nonzero x with coordinates bounded by H. The (B+1)^r integer vectors in [0,B]^r have integer dot products with x in an interval of length at most 2rHB+1. Take B=O_r(H^(1/(r−1))) large enough that two dot products coincide. Their difference is a nonzero normal of sup norm at most B perpendicular to x. Taking all such normals covers the box with O_r(B^r) hyperplanes.

## Lower bound: long normals cannot cover many lattice addresses

For a primitive normal n, let Λ=n^⊥∩Z^r. The covolume of Λ in its hyperplane is ||n||₂. In fact there is u∈Z^r with n·u=1, adjoining u to a basis of Λ gives an integral basis of Z^r, and the height of u above the hyperplane is 1/||n||₂.

The number of points of Λ in [−H,H]^r is
```
O_r(H^(r−1)/||n||₂ + H^(r−2)).
```
To prove it, if those points span at most r−2 dimensions, pack disjoint balls of a fixed radius in that span: distinct integer points are separated by at least 1. Otherwise choose r−1 independent box points and let Λ₀ be the sublattice they generate. Its fundamental parallelepiped has diameter O_r(H). In each coset of Λ₀ in Λ, attach a translate of this parallelepiped to every box point. The interiors are disjoint within that coset and all lie in a hyperplane ball of radius O_r(H). The number per coset is therefore O_r(H^(r−1)/covol Λ₀). There are covol Λ₀/covol Λ cosets, giving the first term.

Now take m distinct covering hyperplanes, use primitive unoriented normals, and sort their lengths. The i-th is at least c_r i^(1/r) by counting integer vectors of bounded norm. Summing the point bound over the m hyperplanes gives
```
O_r(H^(r−1) m^(1−1/r) + H^(r−2) m).
```
The positive coefficient box already contains ≫_r H^r primitive points: require only its first two coordinates to be coprime and use the union bound over common integer divisors d≥2, since Σ_(d≥2) d^(−2)<1. Therefore either m≳_r H^(r/(r−1)) from the first term or m≳_r H² from the second. Since r≥2 this proves the lower bound, without an asymptotic lattice-error estimate.

## Exact finite-prime connection

Given r named rows in a rank-one module and sufficiently large p, their common local pool fails along one hyperplane in F_p^r, after normalizing the common divisor. For p>r^(r/2) H^r every real-independent subset of the box retains rank mod p, by Hadamard's bound on a nonzero maximal minor. So the coefficient vectors that one local chart forbids lie in one rational hyperplane. Conversely an integral primitive normal to any rational hyperplane is nonzero mod every p and forbids its box points; CRT assigns such a normal at each marked place. Thus the exact worst-case number of such primes needed to block height H is C_r(H), and the theorem supplies matching exponents. The fixed-prime threshold is important; small residue fields may collapse distinct rational addresses.

The [same-source integral witness budget](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d3cb4681858d9cdc404b59acf057e75aa233b30c/research/same-source-integral-witness-count-versus-pool-height.md) distinguishes count from cost. The [lattice-degree calibration](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2ac8bcd3c1f5fc97a900daf2a715b228628d0040/notes/finite-lattice-adelic-degree-and-intersection-obstruction.md) distinguishes finite index from real covolume, both used in the counting proof. The [same-address Chowla test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f0de1560fba3005409d937432fa28a928e26db30/notes/chowla-same-address-integral-fiber-and-marked-tournament-test.md) retains the original source factor. None supplies a bound on unmarked prime locations or changes the Chowla local comparison estimate.

## Pinning one coefficient removes the higher-rank gain

Allow r−1 arbitrary remaining coefficients in [−H,H], but require a chosen coefficient to equal 1. If all marked primes are greater than 2H, the exact minimum number of marks that can block this **entire affine coefficient box** is 2H+1, for every r≥2, with no determinant threshold. A nonzero local row either vanishes nowhere on the affine slice (when all the free coefficients are absent from its equation) or, fixing all free variables except one with nonzero local coefficient, forbids at most one value in the interval. Thus one prime can block at most (2H+1)^(r−2) of the (2H+1)^(r−1) vectors. Conversely parallel local equations x₂=j, one for each integer j in the interval (wire the pinned coefficient into the constant), cover the box, and CRT assigns them to different marked primes. This is the fixed-height contrast to the unpinned hyperplane exponent above: adding rows while keeping one coefficient pinned does not change the linear threshold in this regime.
