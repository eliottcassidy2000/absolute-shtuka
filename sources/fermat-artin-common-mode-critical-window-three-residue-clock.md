# The first useful blank: a three-residue clock in common-mode calibration

Start from the [exact saturation and quota formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/82d135fb61fbe272d7353867eec3a377b4521154/research/artin-exact-saturation-with-common-mode-and-blank.md). In the two-site monomial model (α=1, the cosine moment convention), scaling the shared offset variance as λ=τ/B separates the no-blank and blank regimes at τ=3. The first finite correction is not a single constant: it depends on B mod 3.

## Result

Let λ=(3+h/B)/B, with 4≤h≤8 and B large. Every optimal design has either zero or one blank. For each residue B mod 3 there is a unique switch in this window, with critical h

    B mod 3       0        1        2
    h_B           7+O(1/B) 5+O(1/B) 6+O(1/B).

Below its switch the optimum has no blank, above it exactly one, and both quotas are optimal at the switch. In residue 2 the equality is exact for large B: λ=3/(B−2), or h_B=6B/(B−2). These are statements about the specified scalar noise model only.

## Leading curve

At sites x and 1, use a=k_1/B, t=z/B, so the other fraction is 1−a−t. The scaled variance is

    E = B V = 1/[a x²(1−x)²] + 1/[(1−a−t)(1−x)²]
                          + τ/[(1+τt)x²].

Put W=(1+x)/(x(1−x)) and S=1/x. Optimizing the first two proportions at fixed t and x gives W²/(1−t)+S²/(t+1/τ). For τ>0, the optimum in t is zero if τ≤W/S and otherwise positive, with value (W+S)²/(1+1/τ). This also follows by Cauchy–Schwarz. If τ≥3 the overall optimum is x=1/2, attaining 64/(1+1/τ), with t=(τ−3)/(4τ). Equality at τ=3 forces x=1/2, a=2/3, t=0.

For 0≤τ<3, the blank branch, if nonempty, lies to the left of x=(τ−1)/(τ+1)<1/2 and its objective strictly decreases there. At the junction it matches the slope of the no-blank objective. The latter has a unique minimum (it is the sum of the square of the positive strictly convex W and τ/x²) at x determined by

    τ=(1+x)(x²+2x−1)/(1−x)³,   sqrt(2)−1≤x<1/2.

It lies to the right of the blank branch because the derivative at the junction is negative. These fractional solutions are the limits of the exact integer design values, by rounding any fixed positive quota proportions (and keeping zero blank proportion at zero).

## Finite critical window

Let q=k_1−2B/3 and x=1/2+y/B. In all minima, q,z,y=O(1) uniformly for h in the stated interval. To see it, first note by compactness and uniqueness at τ=3 that the optimal triples converge to (1/2,2/3,0); the scaled variance blows up if either positive quota tends to zero or x approaches 0 or 1. At the limiting triple the first derivatives in site and proportions vanish even for the smooth continuation to negative t. The Hessian is positive definite, by the quadratic expansion below with h=0 (complete the y-square, then the remaining (q,z) determinant is positive). Changing τ by O(1/B) introduces only an O(1/B)-linear error in displacement after subtracting the changed base value. The rounded no-blank comparator has displacement O(1/B) and costs only O(1/B²) above that base. Coercivity thus bounds each optimal displacement by O(1/B), as claimed.

Uniform Taylor expansion of E gives 48+4h/B plus 1/B² times

    54q²+108(z+q)²+108z²−24hz
       +(288z+144q−16h)y+480y²,

with error O(B^−3). The site is unrestricted near the interior point; minimizing over y leaves, apart from the constant −2h²/15, the quadratic (12/5) times

    F(q,z)=63q²+72qz+72z²+h(q−8z).

Here z is a nonnegative integer and q is in Z−2B/3. For z≥2 even the real-q lower bound (360/7)z²−(60/7)hz−h²/252 exceeds 68 on [4,8], whereas nearest-to-zero q at z=0 gives F<10. At z=0 and 1, completing the q-square gives these unique minimizers throughout [4,8]:

    B mod 3      0       1        2
    q at z=0     0       1/3     −1/3
    q at z=1    −1      −2/3     −1/3
    F(1)−F(0)    63−9h   45−9h    48−8h.

Strict gaps exclude other allocations for all sufficiently large B. The minimized site cost is smooth in h with the same differentiable Taylor remainder (positive site curvature or the implicit-function theorem). Each displayed difference has a strictly negative slope, so one and only one exact crossing lies in the interval and tends to its displayed root.

In residue 2 both quotas use k_1=(2B−1)/3. Let k=(B+1)/3 be the site-1 quota without a blank. The site cost consists of the unchanged term 1/[k_1 x²(1−x)²] and the two terms A/(1−x)²+C/x². At λ=1/(k−1), adding a blank exchanges A and C exactly: the pair (1/k,λ) becomes (1/(k−1),λ/(1+λ))=(λ,1/k). Reflecting x↦1−x proves exact equality; uniqueness of the crossing identifies it. Direct one-variable convex minimization gives h_B about (7.04730,5.02035,6.04000) at B=300,301,302, respectively.

## Archive mechanisms

* [Petersen ordered calibration](https://github.com/eliottcassidy2000/math/commit/11031d95c95e9caeeb3c2359a41b25ef66a298ac): switching occurs at a retained threshold after passing to the correct quotient; here it is a two-quota variance crossing, not a noisy decision tree.
* [The centered wheel's residual square moment](https://github.com/eliottcassidy2000/math/commit/22920bc3229cc67d401ec93a5f64822edee3751a): the residual lift carries nonlinear information after the first progression count; here the residual is the joint quota coset, not a wheel label.
* [High-residue Mondrian reads](https://github.com/eliottcassidy2000/math/commit/1807955e1e1600a726b97c5e8f381e1d58445d18): named contact marks distinguish admissible designs and certify a budget even with errors. Here the zero site has a marked role despite carrying no signal, but there is no adversarial report hypothesis.

No claim is made about shared-offset covariance in the Lean Artin proof or reconstruction of a shtuka.
