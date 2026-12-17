# A fixed two-phase resonance replaces exactly two powers of high-frequency noise

The [all-high-frequency inverse](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8d135382eb3df3c40cd69bdf7e5b74e1e4b0f25d/research/artin-resonant-grid-sharp-high-frequency-conditioning.md) costs Ω^R in the last direction of an R-bin scalar recovery. Keep L distinct positive **fixed** resonances, observing both raw phases at each, and let r=R−2L>0 be the number of directions still unmeasured. At the remaining frequencies Ω n_j, with fixed distinct positive multipliers and Ω→∞ through grid resonances, the sharp last noise powers are:

| High-frequency reads | Number of high frequencies sufficient | Sharp noise amplification |
| --- | ---: | ---: |
| both raw phases | ceil(r/2) | Ω^r |
| raw sine only | r | Ω^(2r−1) |
| raw cosine only | r | Ω^(2r) |

In all cases the singular values corresponding to the 2L fixed reads are Θ(1). The remaining singular scales are Ω^(-j), j=1,...,r, in the first row; Ω^(-(2j−1)) in the second; Ω^(-2j) in the third. Constants may depend on the fixed grid, anchors and multipliers. Additional fixed-multiplier observations of the same allowed phase types do not change the last noise power. All estimates apply locally around strictly decreasing positive bin weights with deterministic bounded error, for η times the displayed amplification small. This is a scalar inverse theorem, not an arithmetic observation budget.

## The anchored moment matrices have full rank

In the [common Stieltjes frame](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5d38dec2487d605f1d1b325507ca27abb7b5e3bf/research/artin-uniform-bin-resonant-stieltjes-exact-grid-recovery.md), factor out u exp(−ut)(1−exp(−ht)). A row kernel is integrated against each basis function exp(−jht), j=0,...,R−1. The two rows of anchor i have kernels 1/(λ_i+t²) and t/(λ_i+t²), up to observed nonzero frequency factors. After multiplying by P(t)=∏_(i≤L)(λ_i+t²), these span **all monomials of degree less than 2L**.

If both high phases are available, append the first r moment rows 1,t,...,t^(r−1). Multiplying by P now gives the lower monomials together with P(t)t^j, j=0,...,r−1. These span all monomials of degree <R by their triangular leading degrees. Their evaluations on positive ordered t nodes have a nonzero Vandermonde determinant of fixed sign.

For only sine or only cosine, the appended moments are t^(2j+δ), j=0,...,r−1, with δ=0 or 1 respectively. The same fixed-sign property still holds for the evaluations of
```
1,t,...,t^(2L−1),   P(t)t^δ, P(t)t^(2+δ),...,P(t)t^(2r−2+δ).
```
Here is why the gaps between exponents do not introduce cancellation. Expand the evaluation determinant in monomial minors. The first 2L monomial rows must be present, so all remaining exponent rows have degree ≥2L. The nonzero coefficient minors for the appended columns are minors of the lower triangular Toeplitz matrix (p_(i−j)), where ∑p_k X^k=∏(λ_i+X); use exponent 2i+δ as row i. This Toeplitz matrix is totally nonnegative because it is a product of the bidiagonal matrices λ_i I+S with S the lower unit shift, and their minors are nonnegative. Finite truncation suffices, so ordinary Cauchy–Binet applies. The selected leading degrees 2L+2j+δ give a unit triangular minor. Every generalized monomial evaluation determinant on strictly increasing positive nodes is strictly positive: it never vanishes by Descartes' rule for a polynomial with at most R monomials, and its sign is positive as the nodes coalesce by the positive monomial Wronskian. The coefficient expansion therefore has one sign and is nonzero.

In each of the three cases, divide each evaluation row by the positive P(t). Integrate its determinant against the reversed Vandermonde coming from exp(−jht), using the same paired-determinant identity as the resonant inverse. It follows that the coefficient vector is in exact linear correspondence with the **marked anchor readings followed by the indicated moment rows**. This step is necessary: independence of anchored and moment rows was not supplied merely by their counts.

## The exact expansions give the sharp loss

In these anchored coordinates the fixed part of the forward matrix has an identity block. The high part, truncated at the indicated marked moments, has another fixed full-rank Vandermonde sampling matrix times a diagonal whose entries are the listed inverse powers of Ω. The first omitted moment in each phase gives a remainder strictly smaller than the final indicated inverse power, by the bounded-moment expansion in the all-high note. Multiplication by the fixed invertible anchored coordinate map preserves the singular-value orders. For the lower bound on estimation error, choose the nonzero direction annihilating all fixed-anchor rows and all but the last selected moment. Its high response is at most the last power, including for any finite number of additional permitted fixed-multiplier high samples. Perturb a positive strictly decreasing vector on both sides by a small multiple of η times the inverse of that power. Their observation boxes intersect. The singular-value inverse gives the matching upper bound.

The archive transfers are [paired versus separate frame reads](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) (A09), preserving the actual row spaces rather than ranks alone (B02), and the exact/noisy trace distinction (B04). Here the low resonances remove two noise powers apiece only because the joint anchor-and-moment matrix has a common sign certificate. Counting anchored rows without proving that interaction would not establish a noise gain.