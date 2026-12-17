# Exact profile mass lowers the original uniform Artin bound to 8Δ

This strengthens the [interior-plateau 70Δ estimate](https://github.com/eliottcassidy2000/math/blob/966b11d0ecf4cf8b6593fccfb8bdf5854d5772bc/research/hardy-artin-uniform-bin-70-delta-interior-profile-mass.md). Keep the same uniform grid, common normalizer, and pinned M14861 hypotheses. The calculation is not a Lean patch or replay.

## Translation factorizes the bin integral

In [M39422](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M39422.lean), set h=Δ and denote the eligible starts by S. Each translated step profile lives in [sη,sη+β] by its support assumption. Every s∈S satisfies a≤sη and sη+β+η≤a+h, so no translated profile is clipped. Substituting v=u−sη cancels the exponential carrier exactly. Thus the bin mass is
```
I=|S| ∫₀^β e^(−v/2) ψ(floor(v/η)) dv ≥ |S| η e^(−β/2) S₀.
```
Here S₀=Σψ(k); every nonzero step is a *full* microcell by the pinned ((k+1)η≤β) support condition. The same source proves I>0, so |S|>0. The calibrated mass lower bound in M35510 gives ηS₀≥c₁ n. Replacing the old I≥h S₀/8 in that proof multiplies its cc·n estimate by t=h e^(β/2)/(8η|S|), where cc=W/I and W is the target mass on the bin. This factor never needs to be bounded separately.

The [disjoint-microcell 640 coefficient](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9d1dbe259d9b2255cd04e18c9d4d444ec28dabdb/research/artin-uniform-bin-736-delta-source-constant.md) is exactly the local estimate obtained by using η times the sum of exp(−(sη−a)/2), divided by h, after the cc·n step. Retain the actual sum in both places, before replacing it by an integral. With x_s=sη−a, the tolerance and probability factors become
```
r = t(η/h) Σ exp(−x_s/2) ≤ exp(β/2)/8,
q_cell = (2/5)t(η/h) Σ exp(x_s/2) ≤ exp((h−η)/2)/20.
```
The common choice q=exp(h/2)/20 is valid for every bin and group member. Raising source weights by 1/q and dividing by the new common normalizer squared multiplies the bin error by q. Consequently qr≤exp((h+β)/2)/160≤exp(5/32)/160. This is the cancellation of the same *actual* start count, rather than bounding it independently in the profile and the two sums.

## The decaying assembly remainder

In [M14861](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M14861.lean#L145-L179) the damped mass is J=Σ_τ ∫₀ᵀ exp(−u/2) w077366(τ,u) du. The source bounds the last profile between 0 and 16; keep the decay and get J≤32|G| instead of 16T|G|. The exact two normalized deterministic remainders are (40hεq/c₁)²exp(−εT) and (40hεq/c₁)J. Writing g=|G| and retaining H from the source, H≥1 and ε<1/8 give bounds of hH times (25/4)q²/c₁² and 160qg/c₁ respectively. One can sharpen the latter further by W≤2h: mass preservation gives ∫ on bin r of w077366=W, so the damping bounds J≤2h g /(1−exp(−h/2)). Since (e^z−1)≥z, this is at most 4exp(h/2)g. Hence the coefficient for g/c₁ is at most 20exp(h/2)q=exp(h)<8.

Use the [envelope factor 819/500](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bc9c330a8b3f4aa1e7898a5991757939aad7dc5c/research/artin-uniform-bin-447-delta-trapezoid-kernel.md). The normalized coefficient of hHg/c₁² is at most 640(819/500)exp(5/32)/160 < 8, since exp(5/32)≤32/27. The stand-alone unit coefficient and the coefficient of g/c₁ are both <8. This gives the conclusion in the same hH(g+1)(1/c₁²+1/c₁) form, with 8 replacing 7000 in the mesh-sensitive bound.

Three archive cues: [signed-star tomography](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/three-flag-corners-signed-star-tomography.md) tracks common factors before reducing local registers; [cap-jump shell budgets](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/cap-jump-witness-collisions-monotone-shell-mesh.md) preserve actual integrated mass; the [scalar adaptive lattice warning](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/adaptive-mass-lattice-third-order-dead-zone.md) motivates seeking a source-grid change of estimate rather than a new grid.
