# The shared-noise blank has a sharp transition at Bλ=3

In the [two-site sine design with a common random offset](https://github.com/eliottcassidy2000/absolute-shtuka/blob/82d135fb61fbe272d7353867eec3a377b4521154/research/artin-exact-saturation-with-common-mode-and-blank.md), let B be the number of reads, λ the variance of the shared offset, and V the optimum variance. The joint limit λ=ρ/B has a sharp transition, not just the two extreme cases λ=0 and fixed positive λ. At ρ≤3, the optimal blank fraction is zero. At ρ>3, it is (ρ−3)/(4ρ), and the optimal interior site is exactly 1/2 in the limiting design. The finite-B transition on the 1/B scale is a two-dimensional integer minimization described below. This is a scalar noise model, not the covariance of the Lean arithmetic grid.

## Joint-scale limit

At sites x and 1, put U=(1+x)/(x(1−x)), the sum of the absolute positive-site interpolation weights, and S=1/x, the magnitude of their signed sum. With fraction h of reads at zero, the remaining reads divide proportionally to their absolute weights. The scaled objective is

    U²/(1−h)+ρ S²/(1+ρh).

It is strictly convex in h. If ρ≤U/S=(1+x)/(1−x), the minimum is at h=0; otherwise it equals (U+S)²ρ/(1+ρ), attained by allocating all three effective quotas proportionally to their absolute weights. For ρ<3 the overall minimum is at h=0 and x the unique point in [√2−1,1/2) solving

    ρ = (1+x)(x²+2x−1)/(1−x)³.

Indeed this is the derivative-zero equation for U²+ρ/x², and the right side rises strictly from zero to 3. The active branch occurs only for x<(ρ−1)/(ρ+1)<1/2 (or not at all), and decreases up to that boundary, so cannot beat the inactive minimizer. For ρ≥3 the universal Cauchy bound 64ρ/(1+ρ) is attained in the continuous design at x=1/2, with the stated blank share, because ρ≥U/S there. The minimizers are unique. Rounding the quotas at the continuous optimal x has variance error O(B^(-3)) for fixed ρ: the linear term in the rounding error vanishes on active coordinates, and when no blanks are used the blank count is exactly zero. Compactness away from x=0,1 and uniqueness give convergence of the actual optimizing site and shares. At ρ=0 this gives BV→(1+√2)^4, the two-parameter independent optimum.

## Critical integer law

Let ρ=3+τ/B for fixed real τ, so λ=ρ/B. Take any residue class of B modulo 3. Then

    V = 64/(B+B/ρ) + B^(-3) min { 108(A+D)² + (216/5)(A−D)² }
                      + O(B^(-4)),
    A = z−τ/12,     D = k₂−B/3+τ/36,

where the minimum uses z a nonnegative integer and k₂ any integer (the quota at x=1). Thus the critical rounding cost depends on the residue of B and the actual blank count, not just on a rounded continuous fraction. For example, at τ=0 and B divisible by 3 the leading penalty vanishes; at the other residue classes it is 84/5, from z=0 and nearest integer k₂ to B/3. An O(B^(-4)) perturbation cannot change the blank count at those points because the next quadratic score is strictly larger.

To prove the formula let s=B+B/ρ and K=(z+B/ρ,k₁,k₂), the effective quotas. At a given x the proportions of the absolute three weights are p=((1−x)/2,1/2,x/2), and their total is U+S=2/[x(1−x)]. There is an exact identity

    V = (U+S)²/s + ((U+S)²/s²) Σ_i (K_i−s p_i)²/K_i.

One obtains it by expanding p_i=(K_i−(K_i−s p_i))/s and using total deviation zero. A construction with bounded integer rounding and x=1/2 is within O(B^(-3)) of the baseline 64/s. The nonnegative terms then force every competing x=1/2+y/B with y bounded, and all quota deviations bounded (use K_i≤s). Thus z and k₂−B/3 stay bounded as well. The bounded expansions are uniform. The excess of the first term contributes 384 y²/B³. To leading order the three deviations are A+2y/3, −A−D, D−2y/3. The second term contributes

    [108(A+2y/3)²+54(A+D)²+108(D−2y/3)²]/B³.

Minimizing this plus 384y² over y gives y=−3(A−D)/20 and the displayed quadratic. Its coercivity lets us restrict to bounded integer offsets on each fixed τ and residue class. Conversely every bounded candidate is realized by positive k₁=B−z−k₂, k₂ and by that choice of interior site, so the expansion is two-sided with O(B^(-4)) remainder. For τ=0, z≥1 implies a quadratic score at least (4·108·(216/5)/(108+216/5))z²>84/5 even minimizing over real D; z=0 reduces it to (756/5)D², giving the claimed values.

The bounded-offset step is what separates this from assigning the blank after the two positive quotas have independently been rounded.
