# Nested rounding has an exact replica law, not two separate phase controls

The [sharp atomic bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b136cf684fd70416bc4af66cc5c2784b036e0999/sources/heraclitus-project-zeros-sharp-atomic-phase-loss.md) and [linear stability](https://github.com/eliottcassidy2000/absolute-shtuka/blob/adf268af48a5c22b5fe5b092c461398069e1e654/sources/heraclitus-project-zeros-linear-stability-of-atomic-rounding.md) concern one common scale after clipping. For nested integer scales with a single physical origin, the joint objective is exactly another one-scale objective plus a constant. The price is that conservation applies to a weighted sum of first-moment errors, not to the separate scales.

Let f(t)=dist(t,Z)^2 and normalize the coarse width to 1. For an integer p>=1 the replica identity is
```
f(pu) = p Σ_(j=0..p−1) f(u−(j+1/2)/p+1/2) − (p²−1)/12.
```
Indeed both sides have curvature 2p² between the p tie points u=(j+1/2)/p, and their derivatives jump by −2p at every tie point. They differ by a constant by periodicity; their means fix the displayed constant. The same identity is the multiplication law for the second periodic Bernoulli polynomial, with the nearest-integer half-shift kept explicit.

Use atoms x_i with masses w_i, W=Σ w_i. Give physical squared losses at widths 1/p_j the user-chosen nonnegative coefficients α_j, and force a common origin t. The objective is
```
E(t)=Σ_(i,j) (α_j/p_j²) w_i f(p_j(t−x_i)).
```
Create a single-scale residue circle by placing atoms at x_i+(l+1/2)/p_j−1/2 with masses α_j w_i/p_j, for l=0,…,p_j−1. Merge coincidences and call the resulting masses M_v, total W'=WΣ_j α_j. The replica identity says the objective is its ordinary single-scale loss minus W Σ_j α_j(1−p_j^(−2))/12. Hence
```
min E <= (W/12) Σ_j α_j/p_j² − Σ_v M_v³/(12 W'²).
```
Equality occurs precisely if the *combined* weighted tie gaps are (M_v+M_next)/(2W'). It need not be attainable for a prescribed family of scales and input masses, since the effective positions are constrained replicas. The linear stability result applies to this combined circle with its effective masses. In a coarse/fine pair at ratio p, the coarse tie is one of its own fine ties iff p is odd. Thus the cubic correction genuinely changes when passing from a nested dyadic pair to an odd-prime pair; no CRT assumption is involved.

## Separate first-moment conservation can fail

At a minimizing common origin, the derivative is zero (a downward jump cannot be a minimum). In physical units this says Σ_j α_j e_j=0, where e_j is the signed mean rounding error at scale j. It does not give e_j=0 for each j.

For example give masses 9/10 and 1/10 to 0 and 21/50, and add the squared errors for widths 1 and 1/2 with equal coefficients. In each interval between the joint tie points 17/100, 1/4, 1/2, 67/100, 3/4, 23/25 the function is quadratic. Testing their stationary points and endpoints gives the unique minimum modulo 1 at t=17/1000, with total squared loss 17702/10^6; the next candidate (the period endpoint) has 18280/10^6. The signed first-moment residuals are +1/40 and −1/40 (using original minus rounded). Each one-scale optimizer would preserve its own mean, but their shared optimizer cancels only the two residuals.

This applies to the clipped scalar metric model, not to identifying a Lean declaration or proving an arithmetic comparison across primes.
