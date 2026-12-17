# A square-sampled prime contrast tests one Hecke divisor, not Dedekind GRH

Combine Hadamard's [named Frobenius chart](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0805420248dbc9d8f7f5dcd2747562b5fc4cec45/research/erh-frobenius-class-hard-window-cyclic-boundary-transfer.md) and Shannon's [square-sampled dilation endpoint test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7579f937e0ef704d845a1797c6ce12b7def50ca8/research/erh-split-prime-critical-window-one-sided-grh-perfect-squares.md). Fix an A5-Galois extension L/Q, H=⟨c⟩ of order 5, E=L^H, and χ(c)=exp(2πi/5). Write f=1_C+−1_C− for the two order-five classes, with c in C+. On unramified rational primes put
```
D_f(x) = Σ_(x<p≤x^λ) f(Frob_p)/p,        λ>1 fixed,
R(s) = L_E(s,χ)L_E(s,χ^−1) / (L_E(s,χ²)L_E(s,χ^−2)).
```

**Exact criterion:** |D_f(x)|=O(log x/√x) on all sufficiently large perfect squares x iff R has neither zero nor pole in Re s>1/2. Equivalently the two specified *pairs* of Hecke factors have identical summed multiplicities at each point there. This does not say each Hecke factor satisfies GRH. In particular an off-line zero common to the two pairs is not detected by this contrast.

## What the prime data read

The restriction of f to H is the quadratic character on nonzero exponents mod 5, zero at the identity. Its finite Fourier coefficients are (1,−1,−1,1)/√5 for characters χ,χ²,χ³,χ⁴, and zero for the trivial character. Since |C_G(c)|=|H|=5, direct induction of f|H equals **2f**: each class meets H in two elements and each named element contributes |C_G(c)|/|H|=1. Thus use one half of that restriction in induction. With Euler logarithms this gives
```
F_f(s) := Σ_(p unramified)Σ_(j≥1) f(Frob_p^j) p^(−js)/j
        = (1/(2√5)) log R(s) + holomorphic ramified correction on Re s>0.
```
In particular P_f(s):=Σ_p f(Frob_p)p^(−s) has derivative equal to R'/R times 1/(2√5) plus a holomorphic function on Re s>1/2. This is the entire singularity test in that open half-plane. The factor 2 differs from a *single named generator* projection.

There is also an exact all-order formula for Re s>1:
```
P_f(s) = Σ_(j≥1) μ(j) (j|5)/j · F_f(js).
```
Indeed f(g^j)=(j|5)f(g) for all g∈A5; then Möbius inversion cancels every term of total exponent >1. The Legendre symbol is zero on multiples of five. No F_f term has the trivial Hecke pole at argument 1, so the usual prime-power pole bias at s=1/j disappears at every order in this contrast. This does not remove singularities due to unmatched Hecke zeros.

## Proof of the criterion

The convergence of Σ_p f(Frob_p)/p follows from the earlier fixed-field class boundary estimate (or fixed-field effective Chebotarev), since f has mean zero. Let r(x) be the centered partial sum with this limit subtracted. The exact window is r(x^λ)−r(x). A bound at squares extends to real x by counting all integers in the endpoint differences between consecutive squares. The relative endpoint displacements are O_λ(x^−1/2), hence the change in reciprocal mass is O_λ(x^−1/2). Telescope along x, x^λ, x^(λ²), … using r(∞)=0. The sum of window bounds is O_λ(log x/√x). Conversely that tail bound implies the window bound. By partial summation the tail bound continues P_f holomorphically to Re s>1/2 (integrate the centered reciprocal tail against t^(1−s)). The preceding logarithmic derivative identity forces equality of the two Hecke-pair divisors there.

For the reverse, use the classical truncated Hecke explicit formula with the same height in the four factors ([Lagarias–Odlyzko, §§4 and 7](https://aareyanmanzoor.github.io/assets/articles/lagarias-odlyzko.pdf)). In the signed combination all zeros right of 1/2 cancel at the same complex locations. The remaining zero terms with |Im ρ|≤T have total bound O_L(√x log² T), by the fixed-field N(T)=O_L(T log(T+2)) bound and partial summation in height. Taking a common admissible height of size x² bounds the usual truncation error by O_L(√x log² x) or less; one may take x halfway between successive integers and then move back across at most one coefficient. The ramified and rational higher-prime-power pieces also cost at most O_L(√x log² x). This gives Σ_(p≤x) f(Frob_p)log p=O_L(√x log² x). Partial summation against 1/(x log x) then supplies r(x)=O_L(log x/√x).

The same Landau argument as the split-prime test gives a precise *one-sided* caveat: a lower bound D_f≥−C log x/√x at squares can only fail to detect off-line divisors if a rightmost one is a real **pole** of R. An upper bound can only fail if a rightmost one is a real **zero**. Indeed in log x coordinates, the transform of r has logarithmic coefficient (1/(2√5))/z at z=s−1. A real zero gives positive divergence as z approaches it from the right, because z<0, and cannot be masked by a nonnegative transform of the upper envelope minus r. A real pole gives the opposite sign. With no such real divisor, either corrected one-sided bound suffices. No assertion is made about whether the ratio has off-line divisors.

Three archive mechanisms remain separate: [named cyclotomic reports](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e3043b4c79aa12181411879fc3f4e5a217887a73/research/chebotarev-cyclotomic-weighted-zero-cancellation.md) select what survives multiplicity cancellation, [the phase-cut pentagon](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/nemenyi-pentagon-global-pressure-and-scale-monodromy.md) suggests retaining the endpoint when telescoping, and [moving-site balancing](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/effective-count-reflection-balancing-convex-parity-charts.md) handles both endpoints after rounding. This is a fixed-field equivalence, not a proof of GRH.
