# Split binary corner forms are Frobenius-stable maximal tori

Let q be a power of two, L≥4 a power of two, and B=F_q[x_1,...,x_n]/(x_i^L).
Retain the corner product of x_i^(L−2). This note classifies the **split-linear family** of quotient candidates, not every rank minimizer in dimension n≥4. In dimension three, [filtered rigidity](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9fd3f8f54dea4f3f7ca77f436f7aae3d99c5b055/sources/witt-binary-ternary-corner-filtered-rigidity.md) says this family is exhaustive.

## Forms, corner, and descent

Take an unordered set of n independent linear factors over the algebraic closure, viewed as projective lines, stable under q-Frobenius. There is exactly one product g with squarefree coefficient 1 (factor scalings disappear under normalization). The squarefree coefficient of any product in characteristic two is the determinant of the coefficient matrix, so is nonzero. Thus the normalized g is Frobenius fixed. The quotient B/Ann(g) retains the corner: pairing g with the marked corner leaves coefficient 1 at the top monomial.

After extension, the n factors u_i are a basis change. Frobenius makes the truncated relation ideal invariant under that change, so the quotient is the box with relations u_i^(L−1), of dimension (L−1)^n. The factor lines are intrinsic to the quotient, even as a filtered algebra: recover the tangent of its maximal ideal, then in the degree-(L−1) relation space take precisely the lines whose (L−1)st powers lie there. For a combination with two nonzero variables the coefficient of u_i^(L−2)u_j is nonzero since L−1 is odd. Therefore only the factor lines qualify. Consequently the least degree of a finite splitting extension is the lcm of the cycle lengths of Frobenius on the lines.

## Exact arithmetic orbit counts

There is one orbit under GL_n(F_q) per partition λ of n. To see existence and uniqueness without any cohomology, on a cycle of length d choose a vector on one of its factor lines over F_(q^d), and use its successive conjugates as basis for that block. Coefficients of a fixed vector on that block are exactly the conjugates of a single F_(q^d) coefficient. Two cycles of equal length therefore have identical descended linear structures. The projective stabilizer on a cycle is F_(q^d)^× times the d cyclic relabelings in cardinality. Identical cycles may permute. For m_d cycles of length d the exact labelled count is
```
|GL_n(F_q)| / product_d [ d^(m_d) m_d! (q^d−1)^(m_d) ].
```
Normalizing the product identifies the stabilizer of the set of lines with the stabilizer for the normalized action. Distinct partitions remain nonisomorphic as local filtered quotients, by the intrinsic tangent-space test.

These frames are the eigenline sets of rational maximal tori. The total q^(n(n−1)) is the classical Steinberg count, not a new torus theorem; see [Church–Ellenberg–Farb, §5.3](https://www.math.uchicago.edu/~farb/papers/Pn-FqT.pdf) and [Fulman's generating-function proof](https://dornsife.usc.edu/jason-fulman/wp-content/uploads/sites/224/2023/06/stabilityFINAL.pdf). Directly, divide the total by |GL_n| and take the coefficient of T^n in A(T)=product_(j≥1)(1−T q^(−j))^(−1). Its exponential expansion gives the partition weights above, and A(T/q)=(1−T/q)A(T) gives coefficient q^(−n)/product_(i=1)^n(1−q^(−i)). Restricting the permitted parts d to divisors of b gives the exact count of candidates that split over F_(q^b).

For q=2,n=3 the counts 28,28,8 recover the observed 64. For q=2,n=4 they are 840,1680,280,960,336 for cycle types 1111,112,22,13,4, totaling 4096 labelled quartics and five rational types. At cutoff L=4 each of these costs 81 dimensions. An exact integer partition replay checked the count for q=2,4,8,16 and every n from 1 to 12. This proves neither a lower bound nor rigidity for nonsplit-linear quartic multipliers.

## Which rational types come from a smaller field?

Under extension degree b, a cycle of length d gives gcd(d,b) cycles of length d/gcd(d,b). There is an exact inverse test. For each target cycle length r let
```
b_[r] = product over primes ell dividing r of ell^v_ell(b).
```
A target partition μ descends to F_q if and only if the number M_r of its parts of length r is divisible by b_[r] for each r. A source cycle contributing r has length rg and contributes g copies, where g|b and gcd(r,b/g)=1. These g are precisely b_[r] times the divisors of b/b_[r], so divisibility is necessary. Bundling in groups of the smallest permitted size b_[r] proves sufficiency. Moreover the number of distinct source types over a fixed target is the product over r of the numbers of partitions of M_r into these permitted g's. The ordinary generating series for the image of base change on rational types is product_(r≥1)(1−T^(r b_[r]))^(−1).

For four axes and a quadratic extension, the only image types are 1111, 22 and 13. Their numbers of preimages are respectively 3, 1 and 1. In particular 112 over the larger field is a valid split-linear form but cannot descend, even though 112 itself is a valid type over the smaller field. This inverse test concerns isomorphism classes, not the survival of an individual set of marked coordinates. [Gauss independently identified](https://github.com/eliottcassidy2000/abstract-structures/blob/3ea277281b71e0eaba37e19b61ca0628dbfe51e3/abstract-concepts/witt-split-box-rigidity-and-maximal-torus-dictionary.md) the split-box torus dictionary in the same session and additionally treats filtered perturbations in the split-leading stratum.

## Archive crosswalk

- The [March metagraph cycle-index enumerator](https://github.com/eliottcassidy2000/math/blob/ec04ab6fe99634336cae6e5811d94965843aeca7/04-computation/turbo_metagraph_s258.py) sums over odd partitions: an even-cycle permutation can reverse an arc. Frobenius here permits **all** partitions. The shared cycle-index operation does not identify the two objects.
- The [March even-graph comparison](https://github.com/eliottcassidy2000/math/commit/a73d80dbd75b52005ddf3aea03185608b86ca3fa) verifies equal counts without an isomorphism of flip graphs, another caution against inferring a natural tournament identification from 64.
- The [July anisotropic determinant gate](https://github.com/eliottcassidy2000/math/blob/3b6eb8d92d41a23cbd9703c136d32d69515411d7/07-reflections/the-anisotropic-determinant-gate-heegner-rigidity-of-codexs-rank-two-residual-boxeph-S216.md) uses a rank-two norm form to retain a residual constraint. Here the field norm is the actual product of the conjugate linear factors on a cycle; the Archimedean residual estimate does not transfer.
- The [ramified Frobenius atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/ramified-frobenius/README.md) suggested treating the splitting order as an observable in its own right. These are finite chart examples, not global absolute-shtuka or Gilbreath proofs.
