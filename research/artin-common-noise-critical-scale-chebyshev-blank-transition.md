# Critical-scale common noise: the exact blank threshold

The [common-offset saturation theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/82d135fb61fbe272d7353867eec3a377b4521154/research/artin-exact-saturation-with-common-mode-and-blank.md) separates fixed positive shared variance from zero shared variance. Here is the transition between them. Use its sine exponent alpha=1, n signal coefficients, B reads, unit independent noise, and common offset variance lambda=c/B with c fixed. Let V_B be the minimum variance. Then:

* If 0≤c≤2n−1, every limiting optimum uses **zero blank fraction**.
* If c>2n−1, the unique optimal limiting support is the shifted Chebyshev–Lobatto grid, and the blank fraction is (c−(2n−1))/(2nc).
* For c≥2n−1, the exact limiting normalized variance lim B V_B is 2^(4n−2)c/(1+c).
* For n=2 and below c=3, the optimum positive sites are {x,1}, where x is the unique root in [sqrt(2)−1,1/2] of c=(1+x)(x²+2x−1)/(1−x)³. The limiting variance is [(1+x)/(x(1−x))]²+c/x².

This is a shared-noise scalar design theorem, not an estimate on the arithmetic Artin grid. The threshold concerns limiting fractions, not the first finite B at which a blank is used.

## Quota reduction and limiting value

At ordered positive sites x_1<...<x_n=1 put x_0=0. Write w_i=1/product_(j≠i)(x_i−x_j), the leading-coefficient weights for degree n interpolation including the blank. In particular sum w_i=0, and the w_i for i>0 coincide with the weights in the source theorem. Let a=sum_(i>0)|w_i|, s=|w_0| and let r be the blank fraction. Minimizing the independent cost at given r allocates all positive quotas proportionally to |w_i|, so the normalized loss is
```
a²/(1−r) + c s²/(1+cr).
```
Its unconstrained stationary point for c>0 is r=(cs−a)/(c(a+s)); use r=0 if negative. In the positive region its optimized value is (a+s)²/(1+1/c).

The integer optimum tends to the fractional one. The fractional lower bound holds before taking limits. For a matching upper bound, round the chosen fractions, keeping blank quota zero when r=0; positive site quotas are eventually nonzero. At fixed c this also bounds B V_B minus its limit by O(B^−2): at interior quotas the first-order term cancels since their errors sum to zero, and at r=0 we round only the optimal relative positive weights. A fractional optimum exists: a bounded loss bounds a, and collision of two ordered sites, or convergence of the first site to zero, makes a positive barycentric weight diverge. Thus positive sites at a minimizing sequence stay separated from each other and from zero. The finite theorem supplies exactly n positive sites for the lower bound.

## Why the threshold is 2n−1

The quantity a+s is the leading coefficient of the degree-n interpolant P taking alternating signs sign(w_i) at the nodes. At an interior stationary point in the positive-blank region, varying any interior node x_i gives derivative −w_i P'(x_i) for a+s: differentiate the interpolating values and take the leading coefficient. Hence all n−1 interior nodes are critical points. P then has norm one on [0,1]. Its leading coefficient equals that of T_n(2x−1): the latter has norm one, so evaluating it with the weights w_i gives one inequality; evaluating P at the known shifted Chebyshev extrema gives the other. Equality in the latter test forces P to agree with T_n(2x−1) at all its extrema. Thus *any* positive-blank optimum must have the Chebyshev support. This also proves that a+s is always at least L=2^(2n−1), by interpolating T_n at arbitrary nodes.

On that grid, the absolute weights are proportional to (1,2,...,2,1) with n−1 interior entries. Indeed on [−1,1] the node polynomial is proportional to (t²−1)T'_n(t); its derivatives have magnitude n² at the interior nodes from the Chebyshev differential equation and 2n² at the endpoints. Thus s=L/(2n), a=(2n−1)L/(2n), and r>0 becomes possible at a stationary optimum exactly when c>2n−1. For c≥2n−1 this grid attains the global lower bound L²/(1+1/c), obtained by Cauchy–Schwarz with effective blank fraction r+1/c. The equality conditions give the stated r, including r=0 at the threshold. The n=1 case has no interior sites and follows directly from the same quota formula.

Below threshold, the n=2 formulas follow by differentiating the r=0 loss. The stationarity equation displayed above has strictly increasing right side from 0 to 3 on the given interval. For x<sqrt(2)−1 both summands strictly decrease with x; for x>1/2 the derivative is positive at c≤3. For example at n=2,c=4 the normalized optimum is 256/5 with blank fraction 1/16, not the fixed-lambda blank fraction 1/4.

## Three archive checks
* [Toothpick two-path controls](https://github.com/eliottcassidy2000/math/blob/a10584d10969514c4865ca139b7bee9f5f553451/05-knowledge/results/chanpak_waves_20261113/scripts/w57_toothpick.py) sum over complementary path covers. Here blank and active allocations are likewise complementary; treating the blank count as extra free observations would erase the threshold.
* [Aliquot independent controls](https://github.com/eliottcassidy2000/math/blob/a10584d10969514c4865ca139b7bee9f5f553451/05-knowledge/results/perfect_core_twin_edges_20261019/review/independent_controls.py) keep an independent verifier for a bounded computation. A complementary check here is to compute endpoint grid weights directly by products of differences instead of the differential equation; it gives 1/(2n) for the blank share at n=1,...,8.
* [Rule 90/Golay query budgets](https://github.com/eliottcassidy2000/math/blob/a10584d10969514c4865ca139b7bee9f5f553451/research/rule90-golay-overlap-parity-sharp-fixed-adaptive-phase-banks.md) separate physical locations from pooled reports. Here the c/B common mode is not another independent read: 1/c is an effective quota in the optimizer, not a literal blank.
