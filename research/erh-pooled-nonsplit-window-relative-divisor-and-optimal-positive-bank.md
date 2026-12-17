# The pooled nonsplit upper window tests a relative divisor without assuming rational RH

Extend Shannon’s [pooled nonsplit test under rational RH](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0f898ecba499ed3607f3533c48b9adfd8fb532a1/research/erh-a5-nonsplit-minimal-zero-bank-and-pooled-grh.md) and the [smoothed all-class criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e837397ae586ed83e3a2cb42e90bd5bf34a68b3e/research/erh-smoothed-all-nonsplit-windows-regular-blind-direction.md). No rational RH is assumed in the following relative test.

Let L/Q be fixed finite Galois, degree n>1. Write W for the smoothed nonsplit window with its exact density subtracted, using r,S,W and λ>1 as in the all-class criterion. Then
```
W(log x) ≤ C/(√x log x) at all sufficiently large square x
 iff ζ_L(s)/ζ(s)^n has no divisor in Re s>1/2, apart from s=1.
```
The allowed pole/zero at 1 is the known density. The equivalence says off-line multiplicities must be related by m_L=n m_Q, not that either zeta function satisfies RH. If rational RH is supplied separately it reduces to Dedekind GRH.

## Why the upper side alone is enough

For the nonsplit indicator f, the Euler-log combination (before discarding higher powers) is log ζ(s)−(1/n)log ζ_L(s), up to finite ramified correction. This follows directly from the regular representation, or from permutation induction. The centered log-transformed tail satisfies, in z=s−1 coordinates,
```
z · Laplace(r)(z)= log[z ζ(1+z)] − (1/n)log[z ζ_L(1+z)] + H(z),
```
with H regular on Re z>−1/2. Here the known density has been subtracted and finite cutoffs are absorbed in H. Smoothing multiplies Laplace(r) by (e^z−1)/z, modulo an entire cutoff correction. This multiplier is nonzero in Re z<0 and positive at real z there.

Round the bound from squares to real x using W'(a)=O(1/a), and telescope the upper window estimate to obtain S(a)≥−C' e^(−a/2)/a. If a relative off-line divisor exists, the Laplace transform of the eventually nonnegative function S(a)+C'e^(−a/2)/a has abscissa at least Re ρ−1>−1/2 and at most 0. Landau’s theorem forces a real singularity at that abscissa. The point 0 is regular: the simple pole parts at 1 have been centered, and the remaining numerator of Laplace(r) vanishes at zero since r tends to zero. At any other eligible real point ζ(β) cannot vanish: the alternating eta series is positive for 0<β<1, and ζ(β)=η(β)/(1−2^(1−β)). A real relative divisor therefore comes only from a ζ_L zero of multiplicity m>0. Its log coefficient is −m/n. After dividing by the negative real z and multiplying by the positive smoothing factor, the transform of S diverges to negative infinity from the right. Adding the correction does not change this, contradicting nonnegativity. Thus there is no off-line relative divisor. Conversely the two-sided smoothed criterion proves the upper bound immediately when the relative divisor vanishes.

## General optimal support for positive pools with the formal sign certificate

For any finite G, ignore the trivial Artin order and ask for a nonnegative weight on nonsplit classes whose local log coefficient is strictly negative on **every nonzero formal nonnegative real zero-order vector**. At real spectral points, orders of conjugate characters are equal; this is the only relation being imposed. Exactly one representative class from each nonidentity **inversion orbit** of conjugacy classes is necessary and sufficient. If the pool itself must be inversion-symmetric, it must use every nonsplit class.

Indeed, for any real class weight f with f(1)=0 replace it by its even part g(x)=[f(x)+f(x^−1)]/2, which gives the same read against such vectors. In the expansion g=Σ a_χ χ, coefficients are real, and conjugate pairs have equal coefficients. Strict negativity on the coordinate rays is equivalent to a_χ<0 for every nontrivial χ. Set b_χ=−a_χ>0. Evaluating at the identity and then at any x gives
```
g(x)= Σ_(χ nontrivial) b_χ (χ(1)−Re χ(x)).
```
Each summand is nonnegative by unitarity, and for x≠1 at least one is positive (otherwise every irreducible represents x trivially, contrary to faithfulness of the regular representation). Hence the pool cannot omit both classes of any nonsplit inversion orbit. Conversely give each singleton class unit weight and choose one side of each two-class inversion orbit with weight 2 (other side 0). The even part is the full nonsplit indicator, whose nontrivial coefficients are −χ(1)/|G|<0. This proves minimality for the formal positivity method, not a lower bound on all analytic tests. Example: A5 needs all four nonsplit classes; a cyclic group of order 5 needs just two named nonsplit classes because its four elements form two inverse pairs.

The [dilation sign atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/01d8cb4b4dc16ade215deacb2c0d04ead3b6f086/abstract-concepts/dilation-difference-sign-sensitive-landau-test.md) supplies the appropriate side of the envelope; [signed CRT consistency](https://github.com/eliottcassidy2000/math/blob/861950568093067476c0f300e76526759386b673/research/collatz-pell-mixed-reports-signed-crt-consistency.md) suggests separating the blind relative direction from signs; and [the observation atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) motivates distinguishing support of an actual report from the orbit represented after pooling. This is a fixed-field relative criterion and does not establish either RH or GRH.
