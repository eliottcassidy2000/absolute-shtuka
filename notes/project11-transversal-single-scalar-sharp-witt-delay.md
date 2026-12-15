# The single-polynomial Witt delay for common-line transversals

This strengthens the [common-line residue norm test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/64725071e21f390252ecc737e0c3b1b0e4858923/notes/project11-common-line-anisotropic-one-scalar-observer.md) and the answer that the norm itself can lose twice the transverse valuation. **No one integral polynomial scalar whose values are compared for equality can improve that worst-case precision**, even if arbitrarily many points on the line are sampled. This is a statement about the marked integral common-deleted-line chart, not about obtaining a lift of the Lean-selected packet.

Let O be an unramified Witt DVR at p, with residue field of size at least four, and choose λ and 1−λ units. Use the three marked placements (a,b,0), (0,b,a), (λa,b,(1−λ)a), with a a unit. The true direction is v₀=(−1,0,1), and the transverse coordinates are w=(x+z,y). Assume candidate points actually lie on one affine O-line meeting the three slices at distinct residue parameters. Write its transverse path as w(t)=w₀+t p^k u for k≥1, with u primitive (has a unit coordinate).

**Lower bound.** For any integral polynomial F(a,b), choose a primitive u in the exact kernel of the one-row gradient of F at w₀. If the gradient is nonzero, take the rotated gradient and divide by its common power of p; if zero, take any primitive vector. Taylor expansion gives
```
F(w₀+t p^k u) ≡ F(w₀) mod p^(2k)
```
for every integral t. So extra samples do not remove the delay. The adversarial direction is an actual lifted candidate: take a point in the first slice with the desired w₀, choose d with transverse projection u, and use direction v₀+p^k d. Each slice's normal pairing with that direction is a unit, preserving the three separate intersection parameters and the unit radial coordinates. Thus the obstruction is not just a formal tangent vector at a non-realizable input.

This also covers arbitrary integral ambient polynomials whose samples must be equal for every genuine transversal. Their restrictions pulled back from the three slices in the address (a,b) agree on all O-units a and all b, hence agree as polynomials (two one-variable identity arguments over the fraction field). They give a common F on the actual sampled points. If the bank uses a phase-specific decoder that does not test equality on honest transversals, this reduction need not apply. The lower bound is also not against arbitrary discontinuous read rules on the residues.

**Sharp norm and exact precision formula.** Let E/O be the unramified quadratic extension and identify w with a+ωb in an integral basis. Let B(w,u)=Tr(w·conj(u)); expand
```
Norm(w₀+t p^k u) =
  Norm(w₀) + t p^k B(w₀,u) + t² p^(2k) Norm(u).
```
Subtract the first value from the other two. The resulting two-by-two interpolation matrix in the coefficients of t and t² has a unit determinant because the parameters have distinct residues. The ideal of the two differences therefore has valuation **min(k+v_p(B(w₀,u)), 2k)**, taking v_p(0)=infinity. Norm(u) is a unit. Worst-case precision p^(2k+1) is sufficient and is necessary by the lower bound, while a known nonorthogonal frame attains p^(k+1).

**One extra linear scalar removes the delay uniformly at a punctured point.** For odd p take ω of trace zero and keep b alongside the norm. If u_b is a unit, b catches the direction at p^(k+1); if u_b is divisible by p, the norm's linear term is 2 a u_a modulo p and is a unit. At p=2 use ω with unit trace and keep a alongside the norm. If u_a is divisible by 2, the norm's linear term is a·Tr(ω)·u_b modulo 2, a unit. Thus two common scalars can always work at the first departure digit without requiring a separately moved anchor. In fact the b/norm (or a/norm) test detects a differing pair by then; three samples are the uniform **single-norm** test.

**Finite replay.** At p=5, for every polynomial c+la+mb+da²+eab+fb² with the six coefficients in {0,…,4}, at anchor (1,2) the primitive rotated gradient supplied the invisibility through precision 5^(2k) for k=1,2, evaluating t=0,1,2. This gives 31,250 low-degree checks. For a²−2b², all 80 nonzero directions with both coordinates in {−4,…,4} conversely gave a unit times 5^(2k) in the second difference for k=1,2,3 (240 tests).

**Archive parallels.** The [fair triple-tile cusp](https://github.com/eliottcassidy2000/math/commit/228eb8529e4534ca6be0780c227e01ea6dccb831) shows why a vanishing first variation changes the first useful scale. The [singular integral Pascal/LRC(14) packet](https://github.com/eliottcassidy2000/math/commit/369f18ab81c70a03660130593c6c432d2a08562e) separates an integral kernel direction from merely seeing a zero on reduction. The [nine-vertex spectral shadow obstruction](https://github.com/eliottcassidy2000/math/commit/8052cf644741d00ee4631f5b22ea0600d2496ef7) is a reminder that an observer can separate one fixed test without spanning the whole space of comparisons.
