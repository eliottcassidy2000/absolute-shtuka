# Chebyshev frequencies minimize the worst bounded-noise Artin inverse

The [Jacobi design](https://github.com/eliottcassidy2000/absolute-shtuka/blob/09a8d379f39ec8c64f7734d84f2bd534dbb3077c/research/artin-resonant-d-optimal-jacobi-design.md) maximizes leading determinant volume. For the same minimally determined scalar experiment, the sharp worst bounded-noise design is different, and is explicit. Retain fixed paired low anchors and let the numbers of high sine and cosine reads be fixed, totaling the remaining dimension. Let e be the largest exponent in their disjoint odd/even exponent lists. Only the phase carrying e controls the leading worst-case error. In that phase with n samples, put x=(Ω/ω)² and p=1 for sine, p=2 for cosine. The optimal nodes under individual error bounds ±η and ω≥Ω are:

* **Raw sine**: x_j=cos²(jπ/(2n−1)), j=0,...,n−1.
* **Raw cosine**: let c=cos(π/(2n)); then x_j=[cos(jπ/n)+c]/(1+c), j=0,...,n−1.

These are limits of admissible resonance choices; a resonance grid approximates each fixed ratio. The other phase may use any fixed separated limiting design. With two reads in the controlling phase, the robust frequency ratio is **2 for sine** and **sqrt(1+sqrt(2)) for cosine**, versus sqrt(3) and sqrt(2) for determinant volume.

## The leading inverse is one signed interpolation row

Use the [anchored mixed-moment basis](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cb09e179c3636a48556c2eec4d9065834fcd3ccc/research/artin-resonant-conditioning-mixed-high-phase-budgets.md), absorbing alternating signs into its coordinates. Let v_* be the coefficient vector with last coordinate one and every other selected moment and anchor zero. For fixed distinct nodes in each phase, first perform the fixed inverse weighted Vandermonde in that phase, then divide each row by its own power of Ω. The normalized observation matrix converges to the anchored moment map, including when the other phase exhausts its earlier samples. Undoing those steps, the leading inverse is the rank-one map Ω^e v_* times the interpolation row that extracts the highest polynomial coefficient in the controlling phase. The weights of that row are
```
w_i = 1/[x_i^(p/2) ∏_(j≠i)(x_i−x_j)].
```
For per-reading bounded error, its ℓ¹ norm is the exact leading amplification factor after removing Ω^e||v_*|| (in any fixed target norm). The signs alternate in ordered nodes. Local two-sided perturbations of an interior positive decreasing envelope attain this coefficient, so positivity does not change the result when ηΩ^e→0.

## The weighted monic minimax polynomial

Let E_n be the smallest sup norm on [0,1] of x^(p/2)Q(x) over monic Q of degree n−1. Interpolating such a minimizing polynomial gives 1≤E_n Σ|w_i|. Equality holds if the nodes are its n alternating weighted extrema.

When p=1, put x=y². The target becomes the odd monic polynomial y Q(y²) of degree 2n−1 on [−1,1]. The usual alternating extrema of the normalized Chebyshev polynomial T_(2n−1) give the stated positive nodes and E_n=2^(2−2n). When p=2, the target is a monic polynomial of degree n vanishing at zero. Normalize
```
T_n((1+c)x−c),        c = cos(π/(2n)),
```
to be monic. It vanishes at zero and reaches n alternating extrema before x=1 inclusive; its E_n is 1/[2^(n−1)(1+c)^n]. In either case optimality on the positive x nodes follows directly: a better competitor would force the lower-degree difference after removing the fixed positive weight to have at least n−1 sign changes, more than its degree n−2. Thus the least leading bounded-noise amplification is Ω^e ||v_*||/E_n, with different node placement from determinant optimization.

## Even clustering or rates tending to infinity cannot beat it

The fixed-node calculation alone would not exclude a sequence of changing designs. Here is a uniform hard direction. Keep the anchors exactly zero and require **all raw rows of the other phase to be exactly zero**. To express the latter conditions take exact normalized divided differences from the [multiscale result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3f25059187296f11aeb62822bc84463757bdc59f/research/artin-resonant-conditioning-multiscale-and-clustered-frequency-laws.md). These normalized functionals tend to the other phase's marked moments uniformly for nodes x∈(0,1], even if the divisions used to express the zero constraints are not noise-stable. Prescribe the controlling phase moments, after their alternating signs, as Ω^(e_j−e) times the coefficients of the weighted monic minimax Q, with e_j=p+2j. Then the coefficient direction tends uniformly to v_*: it is the solution of an invertible system converging to the fixed marked moment basis. Its controlling observations are
```
Ω^(−e) x^(p/2) Q(x) + O(Ω^(−e−2))
```
uniformly for x∈(0,1]. This gives a noise-box lower bound Ω^e||v_*||/E_n for every design by taking opposite perturbations along the direction. It matches the alternating-extrema construction. Thus an ill-spaced design cannot win by having smaller nominal rank or determinant in a different coordinate.

The archive transfers are [exact versus noisy trace](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) (B04), retaining the common phase constraint before optimizing (A06), and the shared allocation budget (C14). Here the determinant and the last noisy read really are different objectives: the latter equalizes signed extrema rather than maximizing the distance product. No arithmetic observations or Lean hypotheses are changed.