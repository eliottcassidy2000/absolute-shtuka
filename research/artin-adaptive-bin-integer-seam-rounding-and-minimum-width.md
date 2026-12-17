# Integer seams cost only a rounding term in the adaptive Artin envelope

The [finite-bin estimate](https://github.com/eliottcassidy2000/math/blob/7c194e107d01a5fd98f060cde785fb1ab7dbcc50/research/heraclitus-artin-bin-mesh-factor-and-sharp-envelope.md) leads to the scalar cost E = Σ hᵢ² f(aᵢ) on [0,X], with cell width hᵢ and left endpoint aᵢ. The normalization 730/c₁² is suppressed. The [second-order cost](https://github.com/eliottcassidy2000/math/blob/a524b07a6098df998c29d1e48fb4d1b4807c4ef3/research/hardy-artin-adaptive-bin-sharp-second-order-cost.md) and [third-order expansion](https://github.com/eliottcassidy2000/math/blob/291de58eb17edf32ca4f9fb856eb9e65034909a7/research/artin-adaptive-bin-envelope-second-third-order-wall.md) are for unrestricted meshes. Here we price compulsory endpoints (including the integer seams used by the source) and, separately, minimum cell width.

## Sharp cost of compulsory endpoints

Assume f is positive, decreasing (nonincreasing suffices) and C⁴. Write g = √f, t(x) = ∫₀ˣ g, J = t(X), s = J/R, H = t⁻¹ and b(t) = (log H′)′(t). Prescribe a fixed finite set of interior endpoints; it divides [0,X] into segments. Write Jⱼ for segment j's g-mass and Bⱼ for its integral of b in mass coordinates; B = Σ Bⱼ. Let U_R be the unrestricted optimum and V_R the optimum with the prescribed endpoints. Then

    V_R − U_R = s³ min Σⱼ (nⱼ − θⱼ)²/Jⱼ + O(R⁻⁴),
    θⱼ = R Jⱼ/J + Bⱼ − (Jⱼ/J)B,

where the minimum ranges over positive integers nⱼ summing to R. The error constants may depend on the fixed endpoints. The R⁻² charge is exactly unchanged. With one seam the penalty is

    s³ (1/J₁ + 1/J₂) dist(θ₁, ℤ)² + O(R⁻⁴).

In particular, if J₁/J is irrational, the normalized penalty has limit inferior zero and limit superior (1/J₁+1/J₂)/4, by density of irrational rotations. This is an oscillation in the third coefficient, not a changed mesh order.

### Proof

The cited expansion, applied to a segment with n cells and mass M, gives

    M²/n + (M/n)² B_local + (M/n)³(C_local + B_local²/M) + O(n⁻⁴),

where C_local = (b(left)−b(right))/6 − (5/12)∫segment b². The C_local sum is the corresponding global C. For eⱼ=nⱼ−Jⱼ/s bounded, expand segment by segment. The second-order rounding term is −s² Σ eⱼ=0; the full sum becomes

    J²/R + s² B + s³ [C + Σⱼ(eⱼ−Bⱼ)²/Jⱼ] + O(R⁻⁴).

The unrestricted third bracket is C+B²/J. Subtract it and use Σ(eⱼ−Bⱼ)=−B to complete the square; the difference is exactly Σ(nⱼ−θⱼ)²/Jⱼ.

To justify restricting to bounded eⱼ, round the θⱼ to integers summing to R, giving an upper bound J²/R+s²B+O(R⁻³). Any optimizing allocation has nⱼ proportional to R in the limit: the cost is at least Σ Jⱼ²/nⱼ by cellwise monotonicity and Cauchy–Schwarz. Strict minimization of Σ Jⱼ²/(nⱼ/R) under the count constraint gives nⱼ/R→Jⱼ/J (approaching zero in any coordinate would make the rescaled bound diverge). More quantitatively,

    Σ Jⱼ²/nⱼ − J²/R = s² Σ eⱼ²/nⱼ.

Once nⱼ are comparable to R, the segment second-order sum differs from s²B by O(R⁻³ Σ|eⱼ|); all later terms are O(R⁻³). The rounded upper bound therefore forces Σeⱼ² ≤ C(1+Σ|eⱼ|), so the optimal errors are bounded. This makes the O(R⁻⁴) uniform on all optimizing allocations and completes the comparison. For one seam the two count errors are opposites, giving the stated distance formula. As an exact check, f(x)=(1+x)⁻² reduces each segment's optimum to n(exp(M/n)−1)² by convexity; b≡1, so θⱼ=RJⱼ/J and the formula reduces to ordinary weighted rounding.

## Minimum width: capped leading density

Separately, with hᵢ≥L/R and 0<L≤X, choose

    ρ*(x) = min(1/L, c√f(x)),       ∫_[0,X] ρ*(x) dx = 1.

For L<X normalize by c>0; for L=X use ρ*=1/X. The optimum is R⁻¹∫_[0,X] f/ρ* + O(R⁻²). Indeed a partition gives the piecewise constant density ρ_P=1/(Rhᵢ), with integral one and upper bound 1/L. Monotonicity gives R E≥∫ f/ρ_P. The pointwise minimizer of f(x)/r+c⁻²r on 0<r≤1/L is ρ*. For the upper bound, partition by the quantiles of ρ*: widths lie between L/R and 1/(R min ρ*). On each cell ρ_P is the average of ρ*, whose Lipschitz continuity gives an O(R⁻¹) uniform error. The same maximum-width bound controls the left-endpoint error in R E. When L=X the partition is uniform and the formula follows directly. The unrestricted leading constant J² is attained precisely for L≤J/max g, by the equality condition in Cauchy–Schwarz. No clipped third coefficient is claimed here.

## What this does not change in the source

[M14861](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M14861.lean#L16-L83) uses Δ=1/m both in the same-floor check and in the shared normalization. Splitting at the integers preserves the needed floor equality for starts strictly before the right endpoint of each bin. The scalar cost shows that this requirement alone need not change the first two coefficients. If 4β≤Δ were replaced by 4β≤hᵢ in each cell, then β=b₀/R would produce the separate width constraint L=4b₀; fixed positive β would require 4βR≤X. Neither result proves that the weighted-mixture assembly works with a different normalization in each cell, or that the assembled test function is preserved. No arithmetic or descent conclusion is claimed.
