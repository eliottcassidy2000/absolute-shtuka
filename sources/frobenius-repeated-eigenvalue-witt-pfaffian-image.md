# Exact joint distribution of Witt wedge lifts by alternating Smith factors

The [split-plane wedge model](https://github.com/eliottcassidy2000/math/blob/b3b93940af4a7b4b31de03585d688dc8c760a6e6/research/frobenius-split-plane-witt-many-marks-plucker-image.md) gives a rank test and a single-plane content law. There is also an exact full joint probability formula, including coincident eigenvalues and short jet horizons. Each Fourier probe keeps its entire marked alternating matrix through the Vandermonde map, *then* computes its Smith factors. No independence of the individual pairings is assumed.

Set R=W(k)/2^b, q=|k|, and use a primitive additive character ψ (so the pairing (x,y)↦ψ(xy) is perfect). For ℓ names, test an alternating Gram Ω against an alternating matrix C via the upper-triangle pairing Σ_(a<c) C_ac Ω_ac. For one uniform pair of rows u,v in R^ℓ, Ω=u∧v. Its Fourier coefficient is
```
E ψ(<C,Ω>) = E ψ(u^t C v) = |ker C|/|R|^ℓ.
```
Indeed the average over v is one precisely when C u=0 and zero otherwise. If the nonzero alternating Smith blocks of C have weights 2^α_i (each repeated twice in ordinary Smith form), this is q^(−2 Σ_i(b−α_i)). The alternating block decomposition follows by taking a minimum-valuation entry, normalizing its unit and clearing its two rows and columns using divisibility, then iterating.

For r independent zero planes at a shared eigenvalue, the transform is the r-th power, not a product over the marked *edges*. More generally let the j-th jet be Γ_j=Σ_i 2^(2n_i) λ_i^j Ω_i from independent zero balls of depths n_i. At the joint test (C_0,...,C_h), form
```
D_i=2^(2n_i) Σ_j λ_i^j C_j
```
over R. The joint Fourier coefficient equals ∏_i |ker D_i|/|R|^ℓ. Finite Fourier inversion over all (h+1) alternating test matrices gives the exact probability of *each* target, even if the jet map has a nontrivial kernel. A repeated eigenvalue combines only after the probes have been transported to the same named comparison. If D_i=0, its factor is one.

## Four names and two zero planes over F₂

The three possible ranks of Γ_0 have exact counts 3376, 42000 and 20160 among the 65536 pairs of independently sampled two-row planes. They can also be computed without enumerating the row pairs: the dual alternating test matrices have ranks 0, 2, 4 with multiplicities 1, 35, 28. The last two eigenvalues of the transform are 1/16 and 1/256. The zero-target count is therefore 65536(1+35/16+28/256)/64=3376. The rank-4 count follows by counting independent ordered four-column bases in F₂^4, giving 15·14·12·8=20160, and the rest have rank two. Thus even two planes do not give uniform pairings on the full attainable space.

These are exact local finite probabilities. They do not supply a global height or transport estimate.
