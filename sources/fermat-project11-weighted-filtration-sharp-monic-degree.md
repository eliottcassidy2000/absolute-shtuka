# Project 11’s weighted filtration: a sharp monic degree bound

Pinned reading edition: [WeightedFiltration.lean, 2202f6b6](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/2202f6b698244e2f2cff30b75e00edfbff99a5de/RationalAbc/Elimination/WeightedFiltration.lean). The original [P.M72643:232–262](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M72643.lean#L232-L262) is w063794 in public mirror notation. In both, the filtration is compressed into a finite module and a monic relation is obtained by IsIntegral.of_finite. [P.M79590:391–397](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M79590.lean#L391-L397) invokes that theorem and then w008660 to return the polynomial to the original support. This is a checked comparison of the displayed source passages, not a rerun of the translated Lean or a bound on that final pullback. The newest reading edition separates source recovery from complete checked proofs and still lists elimination and uniform prime selection as teaching-draft inputs.

## A count on the actual weighted generators

Let O be commutative; write x_v for the outer variables and t for the auxiliary polynomial variable. Let Z be generated as an O-module by r named elements z_1,...,z_r. Using the source notation, assign weight u_v to x_v, weight g>0 to each named z_i, and assume a_v u_v=g. In A=O[t,x]/I, the hypotheses say that every product of s+1 members of W=span_O{x_v^a_v}+Z is a sum of terms of weight strictly below (s+1)g, and that t is in some finite piece of the filtration. The latter hypothesis makes the filtration exhaustive.

**Theorem.** A is generated over O by the N monomials
```
x^β · z^α    with    0≤β_v<a_v and |α|≤s,
N=(∏_v a_v) binom(s+r,r).
```
Thus t satisfies a monic polynomial of degree at most N. Over a general ring the displayed list is a generating set, not a claim of freeness or a canonical basis.

**Proof.** A term not on the list has c=Σ_v floor(β_v/a_v)+|α|≥s+1. Extract s+1 factors from its pure powers x_v^a_v and named z_i. Replace their product by its lower-weight expression, and multiply by what was extracted from. Each new term has smaller total integral weight. Strong induction reaches precisely the displayed box times simplex. Since t belongs to the filtration, its powers and all polynomials are covered. Count the box exponents by ∏a_v and the nonnegative exponent vectors α with sum at most s by stars and bars. Finally, on the N chosen generators write multiplication by t as a coefficient matrix T. The adjugate identity for t·I−T shows its monic determinant annihilates every generator, hence also 1 in A. No independence of the generators is needed.

This also gives a conditional coefficient audit: if O=Z and the chosen multiplication-by-t columns have absolute coefficient sum at most B, the coefficient of degree N−j in the determinant has magnitude at most binom(N,j) B^j by principal minors and column-norm bounds. This concerns one common matrix; neither the module finiteness assertion nor the local field calculation alone provides B. Compare [earlier marked Smith lookahead](https://github.com/eliottcassidy2000/absolute-shtuka/blob/33d0de0fd612c7685619b085a9e1a7a19c6654ad/sources/project11-witt-elimination-marked-integral-lift-and-lookahead.md) and [paired marked multiplication tensors](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-binary-matrix-halves/README.md): retaining the same input indices is necessary to compare these minors.

## Sharp under the lemma’s abstract hypotheses

Over Q use the finite point set
```
S = ∏_v {0,...,a_v−1}  ×  {y∈Z_{≥0}^r : Σ_i y_i≤s}.
```
Choose a linear mixed-radix address t distinguishing all points of S (one base larger than all coordinate maxima suffices). Interpolate each y_i by a rational polynomial z_i(t) on the distinct t-values. Let I be the kernel of evaluation of Q[t,x] on these points. The quotient is Q^S, as interpolation in t alone reaches all functions. The identity expressing the mixed-radix address makes t belong to the filtration.

Each x_v^a_v reduces to lower x_v powers by its univariate monic grid polynomial. For every α with |α|=s+1, the product of falling factorials ∏_i (y_i)_(α_i) vanishes on the integer simplex: some y_i<α_i. Its leading term is y^α and all other terms have smaller total y degree. Therefore every product of s+1 factors from W satisfies the required strict weight drop, including products containing at least one outer pure power. Any monic relation on t must vanish at every distinct t-value. Consequently its degree is exactly |S|=N in this model, so the abstract degree bound is sharp. The Newton basis on the grid and simplex also shows the generating count is not an artefact of a crude bound on total weight. For a=(2,3), r=3, s=2, replay checked 60 distinct addresses and all 600 degree-three falling-factorial evaluations.

The rank N is a precise use of the earlier cuboid/simplex dictionary: the cuboid stores the remainders after division by the a_v; the simplex stores the remaining mixed powers of the marked generators. The output is an explicit degree budget for one source lemma. It does not complete higher Witt-coordinate elimination, produce a cross-prime arithmetic carrier, or imply an absolute shtuka exists with the proposed gluing.
