# The common-mode blank turns on at Bλ=3

This extends the [exact saturation and blank formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/82d135fb61fbe272d7353867eec3a377b4521154/research/artin-exact-saturation-with-common-mode-and-blank.md) for the two-site α=1 scalar model. It is not a claim about the original Artin frequency grid or its noise. The archived [observation-gluing atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) suggests keeping the shared noise direction instead of collapsing it to marginal variances.

Let B be the physical read count and λ=c/B. For c>0 fixed, the exact limiting transition is at c=3.

* For c<3, every sufficiently large integer optimum uses no blanks. The interior positive site tends to the unique x in (√2−1,1/2) satisfying
  c=(1+x)(x²+2x−1)/(1−x)³.
  The limit of B times variance is [(1+x)²/(1−x)²+c]/x².
* For c≥3 the interior site tends to 1/2, blank fraction tends to (1−3/c)/4, and B times variance tends to 64/(1+1/c). For c>3 the number of blanks is B(1−3/c)/4+O_c(1). At c=3 the number is bounded, and the critical-window result below decides the leading discrete penalty.

## Continuous problem and passage to physical quotas

At sites x,1, absolute weights are A=1/[x(1−x)] and D=1/(1−x); the magnitude of their signed sum is C=1/x. For physical blank fraction z, optimally splitting the positive fraction relaxes the scaled variance to
  (A+D)²/(1−z)+C²/(z+1/c), with 0≤z<1.
At any interior z optimum the effective quotas are proportional to (A,D,C), so the objective there reduces to (A+D+C)²/(1+1/c). Since A+D+C=2/[x(1−x)], an interior optimum must be at x=1/2. Its blank fraction is nonnegative exactly for c≥3. This also gives the unique global unconstrained equality case when feasible. For c<3 all optima are on z=0, where differentiation gives the displayed equation. The right side is strictly increasing for x≥√2−1: the two numerator factors are nonnegative and increasing while the denominator decreases. At the boundary optimum the derivative in z is strictly positive: c<(1+x)/(1−x), equivalent via the displayed equation to x<1/2.

Quotas can be rounded with O(B⁻²) loss in scaled variance, since the positive fraction split is stationary, and for c≥3 the effective-quota optimum is stationary on the whole fixed-sum plane. The strict one-sided derivative shows any positive physical blank costs at least a constant/B when c<3, after restriction to a neighborhood of the unique continuous minimizer (compactness and blowup as x approaches 0 or 1 justify restriction). For c≥3 positive curvature near the optimum gives O(1/B) deviations in all fractions, including z. One can see positive curvature directly from the sum-of-squares identity used next.

## The critical window has a two-dimensional lattice cost

Put c=3+γ/B with fixed real γ, and let ρ=B mod 3. Write the physical k₁ reads at the interior site as k₁=floor(2B/3)+j with j integer, and write z for the number of blanks (now an integer, not a fraction). Define
  a=j+floor(2ρ/3)−2ρ/3+γ/18,   d=z−γ/12.
The optimal variance is
  64/(B+B/c) + B⁻³ min_(j∈Z,z∈Z≥0) [108a²+(216/5)(a+2d)²] + O_γ(B⁻⁴).
Thus at γ=0, every sufficiently large B optimally uses zero blanks, including budgets not divisible by three. At a tie in this quadratic lattice the formula gives the variance to this order, not an exact quota tie.

To derive it, the three effective quotas are (k₁, B−k₁−z, z+B/c). Their deviations from (B+B/c)(1/2,1/4,1/4) are (a,b,d)+O(B⁻¹) with b=−a−d. The optimum lies within O(B⁻¹) in scaled fractions and x of the central stationary point by quadratic growth and a rounded feasible trial. Put x=1/2+y/B. The ideal quota shifts to first order by (0,2y/3,−2y/3). Taylor expanding the scaled variance yields coefficient
  384y²+54a²+108(b−2y/3)²+108(d+2y/3)²
at B⁻² above 64/(1+1/c). Equivalently, this follows from the exact identity Σw_i²/r_i−(Σw_i)²/T=Σ(w_i−r_iΣw_i/T)²/r_i for total effective fraction T. Minimize the quadratic in y to get 108a²+(216/5)(a+2d)². All relevant j,z,y stay bounded, so Taylor errors are uniform. When γ=0, the z=0 nearest a has |a|≤1/3 and cost at most 84/5, whereas optimizing freely over a at any z≥1 still costs at least (864/7)z². Hence the strict lattice separation and eventual absence of blanks at the critical point.


## All critical-window blank jumps

The quadratic gives more than the first-blank crossover. For γ≥0, the entire sequence repeats after γ↦γ+36, j↦j−2, z↦z+3. In the first period the three blank jumps (0→1, 1→2, 2→3) are
```
B mod 3    0→1   1→2   2→3
   0        7     18    29
   1        5     19    30
   2        6     17    31
```
Every open interval between listed boundaries has a unique quota pair. Thus one residue class puts its second blank at γ=17, another at 19, reversing their order at the first blank.

For an exact finite check complete the square as (864/7)d²+(756/5)(a+4d/7)². Rounding z and then j gives cost at most (864/7+756/5)/4<864/7. Consequently |d|<1 at an optimum, so only floor and ceiling of γ/12 need be considered, with no negative z for γ≥0. For each of those choose j nearest to the center −4d/7 minus its fixed offset in a. On 0≤γ≤36 this confines z to 0,1,2,3 and j to −4,…,2. To verify the table, put o=3 floor(2ρ/3)−2ρ, A=18j+6o, D=A+36z. After removing a common positive factor and common γ² term compare lines 5A²+2D²+(10A−8D)γ over that finite box. The winning pairs (j,z), in order, are (0,0),(−1,1),(−1,2),(−2,3) at ρ=0; (1,0),(0,1),(−1,2),(−1,3) at ρ=1; and (0,0),(0,1),(−1,2),(−2,3) at ρ=2. Translation keeps a and d unchanged and translates both allowed nearest integers of z, proving the period law. Exact fixed-γ limits away from a boundary follow from the strict quadratic gap; at each boundary the finer term still decides.
