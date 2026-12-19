# Full-cube two-sided marks require linear height

The [full cube construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/89c0bd958d4f992ff62c18b08cfc98d3de865588/research/full-binary-cube-two-sided-integral-projection-without-padding.md) has rank k, size 2^k−1, and entry height at most ceil(k/2) for k≥3. Its height lower bound was restricted to its specific signed-binary realization. For **any** integral projection of this optimal rank preserving the full binary palette on both sides, the entry height H satisfies
```
2^k ≤ Σ_{j=0}^H binom(k+2j−1,2j).
```
Consequently H≥(0.1469076…−o(1))k. In particular the unrestricted minimum in rank 4 is **2**. This establishes the optimal order of growth, not the optimal constant.

## Proof

The argument works for any integer matrix M of real rank k and mod-2 rank k whose rows and columns modulo 2 both enumerate all nonzero vectors in their respective rank-k spaces. For the integral idempotent, mod-2 rank is k because image and kernel form an integral direct sum; preserving every axis and pair in both directions at 2 gives distinct nonzero projected vectors. Since there are 2^k−1, the palettes are full.

Append an all-zero row and column. Factoring the augmented matrix modulo 2 as a product of full-rank factors, the two label banks now each enumerate F₂^k. Thus the **entrywise parity sign** matrix W=(-1)^M is a full Walsh matrix up to independent row and column permutations. Its rows are orthogonal: for unequal a,a' the sum of (-1)^((a−a')·b) over b vanishes by pairing b and b+e_i for a distinguishing coordinate i. So rank_R W=2^k.

On integers from −H to H, the parity sign can be interpolated by an even polynomial of degree at most 2H: interpolate the H+1 values (-1)^i at x²=i². Factor the original augmented matrix over ℝ, and write each entry as x·y in k coordinates. Then the matrix with entries (x·y)^(2j) factors through the homogeneous monomials of degree 2j, a space of dimension binom(k+2j−1,2j). Sum these rank bounds over the interpolation polynomial. No assumption is made about how large the original two factors' coefficients are, or which signs they use. The zero row and column are appended to the *rank test*, not to the projection under consideration.

For the asymptotic, put α=2H/k. The sum costs at most H+1 times its last term for k≥2. Stirling gives the normalized base-2 logarithm (1+α)log₂(1+α)−αlog₂α+o(1) for bounded positive α. Comparing to 1 gives α≥0.2938153733…−o(1), the positive root of this equation; if H/k is unbounded the claim is automatic. For k=4 and height one the right-hand side is 1+10=11<16, and the known construction reaches height two. The same rank test rules out height two at k=10 (771<1024), and height three at k=16 (58277<65536).

Three archive roles: [the paired lattice marks](https://github.com/eliottcassidy2000/abstract-structures/blob/493fc9c8e1ccd431125261b7dacc4839f689abcd/concepts/marked-integral-lattice/paired-projection-spreads-and-smith-gluing.md) identify the two retained label banks; [the Boolean moment lift](https://github.com/eliottcassidy2000/absolute-shtuka/blob/72b1013a068e43e8f14d90820b1e7ac61a8c2465/research/gauss-coordinate-hypergraph-boolean-moment-lift.md) uses monomials to add comparison power, whereas interpolation here uses monomial dimension to lower-bound cost; the [tiling-to-matrix atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/weil-foundations.md) keeps the reference shores separately, just as this proof needs both full palettes. This is a finite rank-height obstruction, not Frobenius descent.
