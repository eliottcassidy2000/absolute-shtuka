# Anisotropic height ceilings for marked robust banks

The [isotropic robust-lift ceiling](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f4c77522b944e019d533994462eff49fa8133d3b/sources/marked-robust-banks-polylogarithmic-height-ceiling.md) allows a common offset width. A named pivot in each bad-prime test gives a product criterion with different column widths. This is useful when some designated columns have a much tighter height budget than others.

Let J range over a fixed finite family of required column sets, each of size strictly greater than k, and assume simultaneous local feasibility over every prime and in the marked chart modulo M. Pre-sieve the finitely many small primes as in the isotropic proof, with step B=O(M). In column j independently let each of its k offsets range over 1,…,R_j. Write R_* for the smallest width and R^* for the largest. For each J sort its widths as r_1≤…≤r_m. If the widths also satisfy R^*≤A R_* for a fixed A, then uniformly as R_*→∞ there is a positive fraction of good lifts in the box, provided each J satisfies
```
r_1 r_2 ⋯ r_(m−k) ≥ K log(2 B R^*) / log R_*
```
with a sufficiently large fixed K depending only on sizes, A and the family. Each column j has height O(B R_j). The family may be all retained m-subsets, or only a specified list.

Here is the large-prime modification. For a rank-(k−1) failure mod p>R_*, select a named independent pivot and expose it and one extra column first. Its determinant is identically nonzero as a polynomial in the offsets, so its chance to vanish over Z is at most k/R_* by the ordinary polynomial zero-count on a product grid. Otherwise the determinant has O(log(2BR^*)/log R_*) possible prime divisors above R_*. At such a prime the other m−k columns must land in the pivot hyperplane. Each column j has probability at most 1/p+1/R_j, by fixing its other entries and reading one coefficient that is nonzero. If p lies below some large width, this is only O(1/p), not O(1/R_j).

To preserve the product bound, divide the candidate primes at R^*. For p>R^* multiply the 1/R_j factors and use the determinant count. For R_*<p≤R^*, ignore the determinant entirely. Each residue assignment has probability at most ∏_(j∈J)(1/p+1/R_j)^k≤(2/R_*)^(km), but this alone is too crude. Instead condition on a rank-(k−1) pivot at p and require all m−k+1 unexposed columns to lie in its hyperplane, yielding the stronger bound ∏_(j outside pivot)(1/p+1/R_j). A simple sufficient variant, proved below, removes the intermediate prime range without assuming equal widths.

**Precise product ceiling with bounded anisotropy.** Assume additionally R^*≤A R_* for a fixed A. Then for every p>R_* and every column j, 1/p+1/R_j≤(A+1)/R_j, so the determinant proof applies directly, with no intermediate-prime discrepancy. Smaller ranks reduce to the top k−1 rows by induction, and each extra exposed hyperplane condition gains at least R_* in the width product. The primes p≤R_* are handled exactly as in the isotropic proof: the residue distributions are bounded pointwise by (2/p) per entry. A fixed pre-sieve and a sufficiently large K make combined failure probability less than 1/2. The product criterion is asserted here **only with bounded anisotropy**.

**Unbounded anisotropy.** Without a ratio cap, the same proof still supplies a useful hybrid sufficient criterion: for every J, require the determinant bound with the full width product for p>R^*, and require the sum
```
Σ_(R_*<p≤R^*) ∏_(i=1)^(m−k+1) (1/p+1/r_i)
```
to tend to zero. For each intermediate p, select independent columns of whatever rank the failing bank actually has, at most k−1. Every other column lies in their span, hence in at least one fixed proper hyperplane chosen after the pivot; the product from m−k+1 of them bounds its probability because the factors are ≤1. A union bound over the finitely many pivots finishes this range. For p>R^*, use the determinant count with denominator log R^*, and the analogous induction for lower ranks. Thus in the hybrid variant the first displayed product condition may use log R^* in place of log R_*. No absolute-shtuka auxiliary-section hypothesis is obtained.
