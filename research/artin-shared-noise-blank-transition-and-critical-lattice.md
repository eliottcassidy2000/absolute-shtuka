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


## The first three residue-class ties resolved one order further

The [three-residue first-blank thresholds](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b8946a7400f6414504e0c3f20f7cf857da3b8e42/research/artin-common-mode-first-blank-critical-quota.md) are τ*=7,5,6 for B modulo 3 equal to 0,1,2. The finite crossing in that window is

    λ_cross = 3/B + τ*/B² + ξ*/B³ + O(B^(-4)),
    ξ* = 1904/135, 824/135, 12, respectively.

At the unshifted tie λ=3/B+τ*/B² the no-blank design still wins for all sufficiently large B in every residue. The third value agrees with [Fermat's exact reflection crossing](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5cec54647cf7154c3d9feecb758d0ec7f233cb4b/sources/fermat-artin-common-mode-critical-window-three-residue-clock.md).

At τ=τ*, only z=0 and z=1 need be compared: for fixed z the closest allowed D to −3A/7 minimizes the quadratic, and z≥2 already loses by the relaxed bound (864/7)A². The values d=k₂−B/3 and y for the two competitors are

    B mod 3     (d,y), no blank      (d,y), one blank
       0          (0,7/60)            (0,−1/30)
       1          (−1/3,1/30)         (−1/3,−7/60)
       2          (1/3,3/20)          (−2/3,−3/20)

Use ρ=3+τ/B+ξ/B². Set a=(1/3,2/3,1/3), b=(z−τ/9,−z−d,d) and Dvec=(A+2y/3,−A−D,D−2y/3). At ξ=0 the next quota-deviation coefficient is e=(τ²/36−τy/18,−τ²/54,−τ²/108+τy/18). Expanding the exact identity gives the B^(-4) coefficient relative to the same baseline as

    J = 32τ y² + sum_i [72 Dvec_i e_i/a_i
                       + 6τ Dvec_i²/a_i − 36 b_i Dvec_i²/a_i²].

The ξ contribution is ξ times the τ derivative of the preceding optimized quadratic, by substitution τ→τ+ξ/B. No next-order shift in y affects this coefficient, since the previous quadratic is stationary at the tabulated y. The exact differences, one blank minus none, are

    B mod 3     J difference       τ derivative of preceding difference
       0         7616/25                     −108/5
       1         3296/25                     −108/5
       2         1152/5                       −96/5

The persistent strict gap to every other quota and the positive second derivative in y keep the two local branches analytic after optimization. Since the τ derivatives in the table are nonzero, the implicit function theorem gives a unique local crossing and the stated remainder. As an independent numerical check at B=3000,3001,3002, the differences multiplied by B⁴ at the unshifted ties are 304.587, 131.768, 230.362, respectively, converging to the three rational coefficients above. The same fourth-order comparison can be applied to the later ties in the [quota staircase](https://github.com/eliottcassidy2000/absolute-shtuka/blob/48cf118c1cec636cf712e1cc2c52aca91365913a/research/ramanujan-artin-common-mode-critical-blank-transition.md) by substituting their two integer quota vectors.


## The whole staircase: one common correction and an exact reflection family

At each fixed crossover of [Ramanujan's repeating staircase](https://github.com/eliottcassidy2000/absolute-shtuka/blob/48cf118c1cec636cf712e1cc2c52aca91365913a/research/ramanujan-artin-common-mode-critical-blank-transition.md), the third-order shift has only two forms:

    ξ* = τ*²/3 − 301/135  if the quota at x=1 stays fixed,
    ξ* = τ*²/3           if the quota at x=1 drops by one.

In the second case the crossing is exactly λ=3/(B−τ*/3) for large B in the stated residue. In the first case the leading tie is still won by the lower blank count. These are local asymptotics with crossover number fixed as B increases.

The nine base transitions, with d=k₂−B/3 before and after adding the next blank, are

    B mod 3      τ*     d before     d after
       0          7        0             0
       0         18        0            −1
       0         29       −1            −1
       1          5       −1/3          −1/3
       1         19       −1/3          −1/3
       1         30       −1/3          −4/3
       2          6        1/3          −2/3
       2         17       −2/3          −2/3
       2         31       −2/3          −2/3

They follow by taking the nearest allowed d to −3A/7−τ/36 for each z and equating consecutive blank scores. Substituting all nine into the preceding J and derivative formulas gives the two cases above. There is a simpler reason that they persist rather than requiring further sums. At the reciprocal comparison λ₀=3/(B−τ/3), write s=B+1/λ₀ and let u=s(x−1/2). In the exact identity the quota vector is sp(1/2)+(A,−A−D,D). The excess over 64/s has an expansion s^(-3)F(A,D)+s^(-4)G(A,D)+… after optimizing u. Under (τ,z,d)→(τ+36,z+3,d−1), both A and D stay unchanged, and only s changes by −4. At a tied pair the s^(-3) difference is zero, so the leading gap at reciprocal comparison is controlled by the same G difference. A perturbation of λ by ξ'/B³ changes 1/λ by −ξ'/(9B)+O(B^(-2)); the leading response of the gap is unchanged under the same translation because the centered quotas are unchanged. Therefore the correction ξ'=ξ−τ²/3 is invariant across each repeated branch.

In every drop-by-one transition the table has τ=9(z−d+1) for the lower blank count z; the translation preserves this relation. At λ₀ the two effective quotas at the blank and at x=1 are exchanged by (z,k₂)→(z+1,k₂−1), while the interior quota is unchanged. The identity p(1−x)=(p₂(x),p₁(x),p₀(x)) and the symmetry of U+S give equality of the exact minima. The nonzero leading slope gives a unique local crossing. For fixed-outer-quota transitions the common correction −301/135 is genuinely nonzero.

Independent first-tie comparisons: [Parmenides](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ffb17829837e2f0a5cc5f024d0354329b0ffa5c7/research/artin-common-mode-first-blank-quartic-tie-break.md) and [Noether](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bd9782623675a5eb491fe25089078758238b66b5/research/artin-common-mode-blank-switch-third-order-residue-correction.md).


## Exact conjugacy of the two nonsymmetric transitions

All six nonswapping rows have just two centered quota profiles, including after any +36 translation. Put s=B+1/λ, σ=1/λ−(B/3−τ*/9) and introduce the centered coordinates (K₀−s/4,K₂−s/4). With no σ shift, the first type compares

    u = (−7/12,7/36)   against   v = (5/12,7/36),

and the other compares −v against −u. A σ shift adds eσ=(3/4,−1/4)σ to both competitors. From the exact variance identity, the locally optimized cost is a universal function of s and a centered quota pair; it has no independent dependence on B. Thus the entire crossing equation, not only its first correction, is the same for all occurrences of each of these two types when expressed in (s,σ).

In fact the two types are analytic conjugates under signed s. Let F(s;a,d) be the value at the analytic stationary branch near x=1/2 for K=(s/4+a,s/2−a−d,s/4+d). Negative s here is only formal analytic continuation in 1/s, not a physical negative budget. Reversing all effective quotas negates the objective, so

    F(−s;−a,−d)=−F(s;a,d).

The stationary branch is uniquely continued because after removing the common baseline and measuring site displacement in units of 1/s, the leading quadratic has a strictly positive second derivative. Cancelling the common baseline and multiplying the equality by s³ gives a nonzero derivative in σ at 1/s=0; hence its local root σ_+(s) is analytic in 1/s. The other local root is exactly σ_-(s)=−σ_+(−s). In particular their leading σ coefficient is the same, the next is opposite, and all even orders change sign. This permits one exact series calculation to serve every nonswapping blank switch, rather than recomputing each residue and quota.
