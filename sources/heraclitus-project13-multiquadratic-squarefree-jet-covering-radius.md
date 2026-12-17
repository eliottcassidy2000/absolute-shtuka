# Squarefree jet recovery in a multiquadratic frame is a covering-radius problem

## Source boundary

The remaining component of the verified source bundle is original Project 13 [M29457:264–329](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M29457.lean#L264-L329): `w219115` is the squarefree exponent, `w871552` isolates its exact coefficient, and `w059807` realizes the given squarefree coefficient vector as an integer polynomial of individual degree at most one without increasing its weighted bound. It is the third member of `w327221` / `w423952` (with the declared bundle in [M97681](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M97681.lean#L81-L88)); see [the pinned reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/b6040c98eccabf26088d5d03974e504d9521325a/Edition/P/NumberFields/W/WeightedPolynomialCoefficientBounds.lean#L270-L335). This direction realizes a *known* coefficient vector and evaluates it; it does not say coefficient vectors can be reconstructed from evaluations. The following gives an exact reconstruction threshold in one arithmetic family. Source inspection, not a fresh Lean build.

## The rank formula

Let F=Q(s_1,…,s_r), with s_i=√a_i≠0 and each a_i a nonzero integer; rational square roots are allowed. Write C≤F₂^r for the subgroup of sign changes of these coordinates under Gal(F/Q). Let V be the Q-space of polynomials of individual degree at most one, with basis X^J indexed by subsets of [r]. For strict jet depth m, read all coefficients of P(s+X) of total degree <m, in F. Let B_(m−1)(C) be the union of Hamming balls of radius m−1 about the codewords of C (empty if m=0). Then
```
rank_Q of the named jet map = |B_(m−1)(C)|,
dim_Q kernel = 2^r − |B_(m−1)(C)|.
```
Thus unique rational (and hence integer) recovery starts exactly at strict depth 1+ρ(C), where ρ is the covering radius. The theorem also gives rank at every preceding depth, not just injectivity.

**Proof.** Evaluate a multilinear polynomial on the whole sign cube E={±s_1}×…×{±s_r}. This is a linear isomorphism V⊗_Q F→F^E, since in each coordinate evaluation at s_i and −s_i has determinant −2s_i and tensoring preserves invertibility. At any cube vertex t, the strict jet map of depth m carries exactly the same zero test as evaluation at all vertices differing from t in at most m−1 coordinates. Indeed on a set S of flipped coordinates, the value is a triangular sum over J⊆S of the Taylor coefficients times ∏_(i∈J)(−2t_i). Invert successively by size of S. These are named evaluation slots, not a count of points at which the value happens to vanish.

To compute rank over Q, base change the original jet target from Q to F. The standard isomorphism F⊗_Q F ≅ ∏_(σ∈Gal(F/Q))F sends it to the stacked jet maps at the conjugate vertices. Their joint kernel imposes precisely the independent evaluation zeros in the union of balls around C. Rank is unchanged by base extension. An explicit nonzero kernel element at insufficient depth comes from interpolating the indicator of an uncovered coset of C: invariance of the data and uniqueness of interpolation make its coefficients rational, after which one can clear denominators.

Every binary linear code is realized by a multiquadratic frame: given a generator matrix of row rank d, assign a different rational prime to each row, and let a_i be the product of the primes whose row has a one in column i. Independent sign choices on these primes give exactly the row code; nonzero rational squares give the zero columns.

## Exact examples and integral boundary

With seven coordinates the following are strict-depth ranks, listed until recovery:
```
repeated single square root (repetition code): 2, 16, 58, 128
three-root simplex sign code:                  8, 64, 120, 128
four-root [7,4,3] Hamming sign code:           16, 128
seven independent roots:                     128
```
The middle two use row generators 85,102,120 and 85,102,120,127 respectively in binary encoding. Independent elimination of the derivative matrices over F5 on the corresponding split sign cubes gave these ranks, not just their stated covering radii. In particular a degree-16 frame need not name 128 coefficients: one value and seven first derivatives over that frame recover all 128 rational channels in the Hamming example, while a degree-8 simplex frame needs depth 4.

The same rank gives the integral rank of the jet image. Reduction preserves it at odd primes away from all the a_i: the multiquadratic ring is unramified there, its full residue algebra splits over an algebraic closure into its embeddings, and the two signs remain distinct units in every coordinate. The same triangular proof applies after that base extension. It is **not** an all-primes saturation statement. For example F=Q(√5), r=1, strict depth 1: evaluation of a+bX is injective over Q and has image Z+Z√5 of index two in O_F. Reduction of this full integral map mod 2 has rank one, not two. Rational reconstruction, marked finite extension, and integral gluing are different tests; none supplies the unpublished absolute-shtuka transport.
