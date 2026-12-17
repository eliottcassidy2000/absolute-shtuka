# The pinned Artin bin bound retains the group mean and one global oscillatory integral

Use the original [M14861 uniform grid and common normalizer](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M14861.lean), and the [7Δ estimate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/905f29274188b057b23e93bc6aed878bc8894d14/research/artin-uniform-bin-7-delta-geometric-starts-exact-cell-damping.md). The source actually allows the exact bin masses to remain in the tolerance sum after choosing one common rescaling. This exposes a gain from the average of ψ over G or from large global oscillation, without a restriction on |γ|Δ. This is a paper derivation, not a Lean patch or an assertion that the caller always has mean zero.

Write h=Δ, u=2εT, g=|G|, and `barψ = (Σ_τ ψ(τ))/g`. Keep the source's H and event hypotheses. An admissible coefficient multiplying hH(g+1)(c₁⁻²+c₁⁻¹) is
```
min( (7/2)(1+|barψ|),  7/2 + (27/16) B |barψ|/(|γ|u) ),
B = 4 exp(1/16) cosh²(3/64).
```
Omit the second reading at γ=0. In particular **a mean-zero group label gives (7/2)Δ**, even at zero frequency and even if individual values have norm one. With nonzero mean, the estimate approaches that coefficient at high |γ|u.

## Keep the exact mass after imposing the shared normalization

For the left endpoint a=rh let b(x)=u/(u+x), and set
```
m_(rτ) = W_(rτ)/(2h b(a)),   0≤m_(rτ)≤1.
```
The local tolerance bound in the 7Δ note scales linearly in the measured W_(rτ) and hence in m_(rτ). Keep the previous common probability cap q_* unchanged, so every row still satisfies the same arithmetic hypotheses for assembly. The leading coefficient of the normalized row tolerance, using the same full-profile damping, is at most B·h f(a)m_(rτ)/c₁², where f is the three-term scalar envelope in the [819/500 sum estimate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bc9c330a8b3f4aa1e7898a5991757939aad7dc5c/research/artin-uniform-bin-447-delta-trapezoid-kernel.md). The two normalized deterministic remainders have coefficients below 7/2 already: (25/4)q_*² and 20 exp(h/2)q_*≤exp(h), respectively.

By the [exact target expression M01200](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M01200.lean), for the bin [a,a+h],
```
(1/g) Σ_τ m_(rτ)
 = (1/(2h b(a))) ∫_a^(a+h) b(x)(1+Re(barψ exp(iγx))) dx.
```
It is at most (1+|barψ|)/2. Since B·819/500<7, this already proves the first coefficient. Its proof never assigns independent probability normalizers to different group members.

## The global integral is monotone in its correct frame

Define the step-weighted function
```
F(x) = [ f(a)/b(a) ] b(x),     a = h floor(x/h),   0≤x<Rh.
```
Summing the exact relation first gives the scalar envelope integral and its **single** Fourier transform:
```
(1/g) Σ_(r,τ) h f(a_r) m_(rτ)
 = (1/2) ∫₀^(Rh) F(x)(1+Re(barψ exp(iγx)))dx.
```
Here F is nonnegative and decreasing; the proof needs f/b decreasing, not just f decreasing. To check it put y=u+x, A=|C₁| and D=A log(2/ε)+δT+1. Then
```
f(x)/b(x) = A u/2 + D u/y
            + (ε/u) exp(−y/2)(A y²/2+D y).
```
Its derivative has negative rational part −Du/y². The possible positive part from the exponential has bracket A y(1−y/4)+D(1−y/2). For 1≤y≤2, bound it by A+D/2≤D since D≥2A; multiplying by ε y²/u² costs at most 1/2. For 2≤y≤4 discard the D term and bound the bracket by A≤D/2, using exp(−y/2)≤1/2; again the ratio to the negative rational slope is at most 1/2. For y≥4 the bracket is nonpositive. Thus f/b decreases. Both the step factor and b decrease, proving the claim about F including its jumps.

By Stieltjes integration by parts, |∫ F exp(iγx)|≤2F(0)/|γ| for γ≠0. This is a global Dirichlet estimate, not one separate cancellation estimate for each macrocell. Also ∫F≤h Σ f(a_r)≤(819/500)H, and
```
uF(0)=(1+ε exp(−u/2))[A u²/2 + uD] ≤ (27/16)H.
```
For the last inequality use log(2/ε)≤log M+log4, log M>3/2, u≥1, and δT=δu(M−1). Directly, u²/2+u log(2/ε)≤(3/2)(u²log M+u), the other terms fit within their H budgets, and 1+ε exp(−u/2)≤9/8. Substitute these two integral bounds to obtain the stated frequency coefficient. No noncausal choice of bins or change of normalization has entered.

The organizing transfers are [signed-star common-factor bookkeeping](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/three-flag-corners-signed-star-tomography.md), [the prime-ending conservation card B10](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) and [the scalar adaptive envelope](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4201f4dbec5ef2392d8268cae82c1bce92607d24/research/artin-adaptive-bin-envelope-third-order-optimal-mesh.md): keep the one shared denominator, average signed data before absolute values, and certify monotonicity in the coordinate on which the global Fourier bound is applied.