# Unequal two-sided tangent runs: joint frontier and paired launch count

Extend the [equal-length two-side overlap](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1279b479c37c1037aeb925aa9b014591510e7a35/sources/project03-tangent-increasing-offset-mass-and-two-side-overlap.md). Work with signed primitive steps d alpha−p=e>0 and c=de→0, and tail windows nh(n)→tau>0. Let the positive (increasing-phase) run have length floor(a/sqrt(c)), and the negative (decreasing-magnitude-phase) run length floor(b/sqrt(c)), with fixed a,b>0. This is a moving offset beta result. It does not decide a fixed Lean angle or prove any Lean theorem.

## Unequal joint measure and the exact frontier

Put P(a)=tau/a−a, and for 0<b<2sqrt(tau) set
```
B(b) = b+tau/b       if b≤sqrt(tau);
       2sqrt(tau)    if sqrt(tau)≤b<2sqrt(tau).
```
The measure of offsets admitting both runs has leading coefficient
```
measure / sqrt(c) → max(0, min(P(a),B(b))−b),
```
and the coefficient is zero if b≥2sqrt(tau). Indeed, in the shared normalized circle coordinate Y based at r alpha, the increasing-side cell fills (−P,P) if P>0, and the decreasing-side cell fills (−B,−b). The shift is b, not a. Distinct residue cells are disjoint for small c. Matching these intervals gives the formula, with the same uniform upper/lower tail comparisons as in the linked equal-length proof.

Thus the strict coexistence region is b<2sqrt(tau) and a²+ab<tau. Outside the closure the sets are eventually disjoint. On its boundary the leading mass is zero and a separate rounding calculation would be needed. The supremum of the **sum** of the two length constants is (1+sqrt(2))sqrt(tau): for fixed b, the frontier is a=(sqrt(b²+4tau)−b)/2, and a+b strictly increases as b approaches 2sqrt(tau). This differs from optimizing the common length, sqrt(tau/2).

## Paired launches, rather than existence only

For each offset beta, let N_+(beta),N_-(beta) count the valid starts in a fixed tail for the two lengths. Counting an ordered pair of starts uses their product, not just the indicator that both exist. The exact first-order law is
```
sqrt(c) * integral N_+(beta) N_-(beta) d beta
    → integral from b to infinity of P_y N_y dy,

P_y = max(0, (sqrt(y²+4tau)−y)/2 − a),

N_y = y−b                                         if b<y≤2sqrt(tau),
      2 max(0, (y−sqrt(y²−4tau))/2 − b)             if y>2sqrt(tau).
```
Also take N_y=0 for y≤b. The integrand is compactly supported for fixed a,b. The value at the single point y=2sqrt(tau) is immaterial.

To see this, in the overlap write y=−Y and a normalized start as t=k sqrt(c) for n=r+kd. The positive phase condition asks t>y; imposing the final upper window gives (t+a)(t+a−y)<tau. This interval has length P_y. The negative phase condition asks t+b<y, with u(y−u)<tau throughout u in [t,t+b]. If y<2sqrt(tau) the parabola never reaches tau, so the start interval has length y−b. If y>2sqrt(tau), the whole progression must lie on one side of the parabola's forbidden middle interval, leaving two equal start intervals of length max(0,(y−sqrt(y²−4tau))/2−b).

For precision, squeeze the tail windows between U/n and V/n with fixed U<tau<V. The scaled residue r sqrt(c)/d is uniformly o(1). On the compact normalized ranges, the discrete u checks become the indicated interval checks away from the boundary curves, whose two-dimensional measure is zero. Thus each sign's scaled start count tends to its interval length almost everywhere, uniformly over residue labels off shrinking boundary neighborhoods, and the scaled products are bounded there and near the boundaries. Each cell's beta length element is sqrt(c)/d times dy; there are d cells, and the product has the factor 1/c from the two discrete start counts. This gives the displayed limit by integration, sending U,V to tau. Removing finitely many starts does not change this normalization: each such arc has length O(sqrt(c)/d), and a paired count on it is at most O(1/sqrt(c)).

This keeps the actual pair of launches on one residue class, not just two separate offset marginals. Compare the [single-side launch statistic](https://github.com/eliottcassidy2000/abstract-structures/blob/fcfd3921cdefd9027a1dce1a8e39f2fe26514409/research/project03-increasing-tangent-exact-launch-multiplicity.md) and the [named-row completion tensor](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/coherent-time-tensor-and-ranked-recursion.md), where existence and paired count likewise have different normalized limits.
