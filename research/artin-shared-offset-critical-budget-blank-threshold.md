# The critical blank-read threshold is set by a prior mass at zero

The [exact common-offset support theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/82d135fb61fbe272d7353867eec3a377b4521154/research/artin-exact-saturation-with-common-mode-and-blank.md) shows that a blank can become essential. The transition occurs at shared variance λ=κ/B, and it has an exact constant. In the model with regressors x,x²,...,x^n, the critical value is **κ=2n−1**. For any fixed subcritical κ>0, no integer optimal design uses a blank once B is large. Above threshold, the blank fraction tends to (1+1/κ)/(2n)−1/κ. This is the limiting scalar design under a specified covariance, not a claim about the Artin caller.

## The common offset is an exact prior design read

On augmenting the regressors by an intercept, the information matrix for the deterministic coefficients and the common random offset is
```
J = sum_j (1,x_j,...,x_j^n)(1,x_j,...,x_j^n)^T + ρ e₀e₀^T,
ρ=1/λ .
```
Its Schur complement in the intercept is exactly the generalized least-squares information for covariance I+λ11ᵀ; the leading-coefficient variance is the final inverse diagonal of J. Thus the offset is equivalent to a *prior mass ρ at the blank site 0*, and every physical read adds unit mass. In the continuous allocation relaxation, divide J by B+ρ. The resulting probability measures on [0,1] are precisely those with atomic mass at zero at least q₀=ρ/(B+ρ)=1/(1+κ). This transformation leaves the target exactly the top coefficient; no independent-noise approximation was made.

## The threshold for every n when the signal exponents are integers

Without the atom constraint, the unweighted monic Chebyshev polynomial on [0,1] has sup norm 2^(1−2n). The unique optimal information design is its n+1 alternating extrema, with mass 1/(2n) at either endpoint and 1/n at each interior extremum. The lower bound follows by pairing any unbiased observation weighting with that monic polynomial and using Cauchy–Schwarz; equality requires support at the extreme points, and the weights must be proportional to absolute leading-coefficient interpolation weights. The endpoint half weights follow directly from the derivative of (t²−1)T_n'(t) at its roots: its magnitude is n² in the interior and 2n² at the endpoints.

If q₀≤1/(2n), this unique measure is feasible. The continuous variance is 2^(4n−2)/(B+ρ), with physical blank count (B+ρ)/(2n)−ρ. At equality it takes no blanks. If q₀>1/(2n), every continuous optimum has effective mass at zero exactly q₀: otherwise moving a little toward the unique unconstrained Chebyshev measure preserves the constraint and strictly lowers the convex inverse quadratic objective. Hence no physical blank in this regime.

This transition also controls the **integer** designs away from the boundary. On the subcritical side let φ(q) be the best normalized information variance subject to mass at least q at zero. It is convex in q, by mixing design measures and convexity of the inverse quadratic, with φ(q₀)>φ(1/(2n)). Its right slope at the fixed q₀ is consequently bounded below by a positive secant. One physical blank therefore costs Ω(B⁻¹) in normalized variance, or Ω(B⁻²) in physical variance. On the other hand the continuous optimum at q₀ can be rounded *without* buying a blank at a cost O(B⁻³) in physical variance. To see this, first-order optimality makes all physical-support points maxima of the squared dual polynomial. That polynomial has degree n, is not identically zero, and has at most n−1 positive interior critical extrema of nonzero value. Together with full rank and the exclusion of 0 from the physical support, this gives exactly n positive physical sites. Their active mass derivatives agree, so integer rounding of their positive quotas, at fixed total, has a purely quadratic loss O(B⁻²) in normalized variance. This proves the no-blank statement for all large B at fixed subcritical κ. On the supercritical side rounding the unique unconstrained optimum costs the same or less; compactness and uniqueness give weak convergence to the Chebyshev measure. This implies convergence of the actual blank quota, not just of nearby mass: all n positive Chebyshev sites carry positive limiting mass; exact saturation allows only n distinct positive sites, so no positive site can carry a separate cluster tending to zero.

Exact finite hits occur whenever the effective Chebyshev quotas are feasible after subtracting ρ from the zero-site quota. For instance λ=1 and B=2nm−1, m≥1, give m−1 blanks, m reads at 1 and 2m at each interior site, with exact variance 2^(4n−3)/(nm). At n=2 this is the 16/m example.

## Two sites with arbitrary x^α, including the original sine convention

For f(x)=x^α(1,x), α>0, take sites x and 1 and put A=(x^(−α)+1)/(1−x), S=(x^(−α)−1)/(1−x). For continuous quotas and physical blank fraction r, B times the optimal variance at fixed x is
```
A²/(1−r) + κ S²/(1+κr).
```
The blank is active exactly when κS≥A; otherwise the optimum at this x has r=0. When active, the unconstrained reduced loss is (A+S)²/(1+1/κ). Its unique minimizing site is x_*=α/(α+1). Hence the exact threshold is
```
κ_*=(1+x_*^α)/(1−x_*^α).
```
Above it the bound is attained at x_* and r=(1+1/κ)(1−x_*^α)/2−1/κ. Below it there is no blank in the global continuous optimum: for κ>1 the active region is x≤[(κ−1)/(κ+1)]^(1/α)<x_*, so the active loss decreases all the way to its zero-blank boundary. Its derivative there matches the zero-blank branch and is still negative. For κ≤1 there is no active region. The zero-blank loss A²+κS² is strictly convex in x: A is strictly log-convex, and S=α∫₀¹[x+t(1−x)]^(−α−1)dt is positive convex. The unique minimum is therefore on the strictly inactive side. The same exact derivative gap versus quadratic rounding proves no integer optimal blanks for all large B below threshold, while above threshold the integer minimizers converge to the unique continuous quotas.

In the original x^(p/2) frequency convention, **sine has α=1/2**, giving x_*=1/3, κ_*=2+sqrt(3), and large-κ variance constant 27/(B+ρ) up to rounding. **Cosine has α=1**, giving κ_*=3 and 64/(B+ρ). So the two phases even disagree on when calibration is worth buying.

Three transfers: the [paired read of a shared nuisance](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) (B02) becomes an exact prior mass; the [Artin mass-tick threshold](https://github.com/eliottcassidy2000/absolute-shtuka/blob/746c1f8f76edbf02ac744415d0e0c4d5cb303e9c/research/artin-adaptive-bin-mass-lattice-sharp-retuning-threshold.md) separates a linear activation cost from a quadratic rounding cost; and the [replicated noise quota](https://github.com/eliottcassidy2000/absolute-shtuka/blob/494a0ccbb5ee1f323aeb8c04ade38c12466d3366/research/artin-replicated-gaussian-frequency-design-and-tick-law.md) keeps the physical counts distinct from effective information masses.