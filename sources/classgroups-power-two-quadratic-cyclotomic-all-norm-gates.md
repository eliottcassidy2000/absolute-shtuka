# All three quadratic cyclotomic norm gates for higher powers of two

Let n=2m≥8 be a power of two. Take a primitive n-th root ζ, F=K(ζ) quadratic over K of characteristic zero, and L=F(√u) quadratic over F. We count classes in K*/K*^n admitting a root that generates the *embedded* L over K. Its nontrivial cyclotomic automorphism exponent is one of −1, 1+m, or m−1 modulo n.

| τ(ζ) | Accepted norm squareclasses of u | Radicand classes if accepted |
|---|---|---|
| ζ⁻¹ | [1] | Two, by the inversion theorem |
| −ζ | [−ζ²] | One: [−kᵐ] for u≡kζ modulo F squares |
| −ζ⁻¹ | [1] or [−1] | One: [kᵐ] for u≡k, or [−kᵐ] for u≡kζ, respectively |

Here k∈K*. In the last row −1 is nonsquare in K, so the two accepted lanes do not overlap. The first row is the [known even-power inversion calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e4ea15d1442db1c1a82332b12a9f96c5bf9c43c8/sources/classgroups-even-power-inverted-cyclotomic-norm-gate.md), and the second generalizes the [eighth-power i-fixed gate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9102bab7f21df5f68a226f448bac642a696e8177/sources/classgroups-eighth-power-norm-gate-i-fixed.md).

## Proof of both noninversion rows

If β generates L and βⁿ∈K, its multiplier under Gal(L/F) must be −1: all n-th roots of unity are in F. Thus t=β² lies in F, represents [u] in F*/F*², and tᵐ lies in K. Moreover t∉K (otherwise β would have degree at most two). Conversely any such t generates F over K and taking its square root gives the required generator of L. This is the d=2 case of the [general cyclic-layer/intersection test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5db81e78606edaac140fd165ed9f4e5e9c9ad91b/sources/classgroups-composite-radical-fiber-cyclotomic-intersection.md).

- If τζ=−ζ then τ acts trivially on μ_m. The ratio τ(t)/t∈μ_m must be −1, since its square is 1 and t∉K. Thus t=kζ; its norm is −ζ²k² and its m-th power is −kᵐ. The norm class [−ζ²] is nonsquare: i∈K in this action, and a square root of −ζ² generates F.
- If τζ=−ζ⁻¹ then τ acts by inversion on μ_m. The multiplier τ(ζ)/ζ=ζ^(m−2) has order m, since gcd(m−2,2m)=2. Thus each permitted t is exactly kζ^j with 1≤j<m, and each such j is permitted. Its norm is (−1)^j k² and its m-th power is (−1)^j kᵐ. The even lane is present because j=2 is allowed, and the odd lane because j=1 is allowed. Here τ acts nontrivially on i, so F=K(i) and −1 is nonsquare in K.

For sufficiency in each accepted lane, divide u by 1 or ζ as prescribed. The quotient has square norm. If N(w)=c² with c∈K*, Hilbert 90 writes w/c=v/τ(v), so w has the same F-squareclass as cN(v)∈K*. This supplies k and the t above. For uniqueness, the parity of j is fixed by the norm; in the i-fixed row the only j used is 1. If choices in the same lane have k,k', their ratio is square in F, since ζ raised to an even power is already an F-square. For F=K(√δ), this ratio lies in K*² or δK*². In the i-fixed row use δ=ζ² and in the last row use δ=−1. In both cases δᵐ=1, so passing to kᵐ modulo K*^n removes the ambiguity. The existence condition and singleton claims count selectable roots, not a preassigned root of each radicand.

## Examples and checks

For n=8 and K=Q(√−2), the last row applies. The square-norm field F(√3) has the root ζ₈√3, of eighth power +81. The nonsquare-norm field Q(ζ₁₆) has the root ζ₁₆, of eighth power −1. In the i-fixed chart over Q(i), only the second kind of lane survives, with norm class [−i] instead. The same layer degrees can therefore support either, both (as alternatives), or just the square-norm gate, depending on the actual action.

The [directed carry period](https://github.com/eliottcassidy2000/math/blob/30d9eaa5e61e6994b43ca6309e37a1cb156763ec/research/fermat-donor-period-carry-poset-and-three-state-cutoff.md) gives a separate example in which an intermediate action preserves more than a layer size. The [directional flag complement](https://github.com/eliottcassidy2000/math/blob/a2f383059ef9bc18a156c0c5a67ddfeefe18f935/research/directional-flag-complement-same-pair-counts-different-adaptive-depth.md) similarly preserves pair counts while changing which tests succeed. These are analogies, not a proof through the Lean kernel or a descent theorem.
