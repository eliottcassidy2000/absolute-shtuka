# The closed-point register: first live digit and independent named tails

This is a generative decomposition of the [joint floor law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4b3e4f13f07b022ada2ce50a4ce5ae5b64bca88e/research/project04-closed-point-depth-joint-enumerator.md) for the [same marked Vandermonde register](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4ed4bb5aa7133ed510a68a12bef78d6358570bfa/notes/project04-vandermonde-norm-register-exact-integral-threshold.md). It identifies where dependence ends and gives a compact exact count of the initial marked subset. No global height or prime distribution law follows from this Haar calculation.

Let S be the comparison DVR, residue F_q, and take distinct named unramified factors, with coprime monic defining polynomials F_i after reduction and degrees d_i. Sample the r marked coefficients of f of degree <r independently uniformly mod π^N. Let M be their minimum valuation, clipped at N. If M=N, all marked depths are N. Otherwise divide f by π^M and call its first nonzero residue polynomial U. Then:
1. M has geometric tail P(M≥m)=q^(−rm) for m≤N.
2. Conditional on M=m<N, U is uniform on the q^r−1 nonzero residue polynomials of degree <r, independently of subsequent coefficient digits. Let J={i: F_i divides U} using residue polynomials. Then D_J=Σ_{i∈J}d_i<r.
3. Conditional on (M,U), each i outside J has value of valuation m. For the named i in J, the extra depths above m+1 are **independent geometric variables** with P(G_i≥t)=q^(−d_i t), clipped at N−m−1. The law of those tails does not depend on U beyond its set J.

For the proof of the final assertion, lift U to a polynomial U₀ and write f/π^m=U₀+π W. The residual coefficient polynomial W is uniform to the remaining precision. At an active factor, evaluation of π^−1 f/π^m is a fixed shift of the evaluation of W. The joint map onto the active factors is onto by the monic CRT, since their total degree D_J is below r. This produces independent uniform evaluation coordinates simultaneously in the same marked polynomial, irrespective of the carry from U₀. If a factor is inactive the first nonzero digit has already fixed its valuation.

## Count the first marked subset without listing residue polynomials

For any proposed J with a= r−D_J>0, its exact probability at the first live digit is
```
(1/(q^r−1)) Σ_{L⊆Jᶜ} (−1)^|L| · (q^max(a−D_L,0)−1).
```
If a≤0 the probability is zero. This is inclusion-exclusion over extra factors dividing U; the subtracted 1 excludes the zero polynomial. To compute it, only coefficients of degree below a in `∏_{i∉J}(1−z^{d_i})` matter. Truncated product multiplication takes O(nr) integer additions for n named factors. Thus there is no need to enumerate the q^r polynomials or all 2^n subsets for a given J.

The all-active probability for a subset of weight A in the first live digit is f(A)=(q^(max(r−A,0))−1)/(q^r−1). For disjoint subsets of weights A and B it satisfies f(A+B)≤f(A)f(B). When A+B<r, the difference after clearing denominators is q^r(1−q^(−A))(1−q^(−B)); otherwise the left side vanishes. The same upper-orthant comparison holds after already forcing any other named factors active, by replacing r with the remaining degree budget. Do not confuse this with independence of the raw depths: they share the geometric common content M. The conditional independent tails start **only after** the first live coefficient digit.

Combining the stages gives exactly the earlier floor formula: while the total active degree is ≥r every corresponding coefficient digit is forced zero; otherwise the active evaluation coordinates are uniform. The new point is the exact stopping rule, the labelled survivor distribution, and the independent post-stop update. For p-adic comparison it supplies an explicit register to test how far a prime-selection estimate departs from Haar behavior, not an assumption that released Lean witnesses sample this way.
