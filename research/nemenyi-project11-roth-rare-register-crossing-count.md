# How rare is the Roth optimizer's register crossing?

Fix d≥3, T a positive integer, and take the exact Project 11 height objective from [the source height decomposition](./heraclitus-project11-roth-growing-degree-height-and-step-crossover.md). An integer T counts as a crossing if some minimizing dimension uses the next register instead of the register at the real limiting dimension N(T). Tie choices do not change the conclusions. This counts the optimizer actually *crossing*, not the endpoint phase of N(T) by itself.

Let C(X) count crossings with T≤X. Then
```
C(X) = X^(363/364+o(1)).
```
Dyadic jumps supply that exponent. Radius jumps contribute only O(√log X) possible integers. For fixed real ε<1, the sum of T^(-1+ε) over crossing integers converges **exactly when ε≤1/364**, including equality. For the weights T^(-1+ε_X) with ε_X→0 in [the register sampling crossover](./heraclitus-project11-roth-power-sampling-radius-crossover.md), the probability of crossing is asymptotic to C_d / Σ_(T≤X) T^(-1+ε_X), where C_d is the finite, strictly positive sum of 1/T over crossing integers. Thus the ordinary register-phase crossover and this narrow optimizer event operate on different scales.

## Dyadic windows

Let t_k be the positive real solution of N(t_k)=2^k. The fixed-degree expansion gives t_k∼(2^k/(4α² ln d))^(1/2) and N'(t_k)∼2·2^k/t_k by differentiation of the exact formula. Write U_k=k²/728+2log₂d and let j_k be the width of the dyadic jump in height units 4·2^k Γ(2^k), evaluating the smooth factors at 2^k and keeping the two dyadic registers. A radius jump is separated by a fixed relative amount and hence not simultaneous. The [vanishing-room switch](./nemenyi-project11-roth-vanishing-room-register-switch.md) gives an integer crossing window of asymptotic length
```
a_k = t_k / (6 e ln 2 · U_k · 2^j_k)
```
immediately to the left of t_k. More precisely, for every fixed η>0 all integers in (t_k−(1−η)a_k,t_k) cross and none further left than t_k−(1+η)a_k cross that dyadic jump, for sufficiently large k. This follows by converting W*=N/(3e ln 2·U·2^j) to T-space using N'(t_k); the −1 in the old integer cutoff is negligible on this scale. The estimates are uniform in the narrow interval because N/2^k→1 there and the same radius register stays fixed. If the scaled old room does not tend to zero on a subsequence, the [positive-room clipping law](./riemann-project11-roth-near-jump-clipped-optimal-step.md) excludes crossing there. The argument can be applied by contradiction to any sequence violating the displayed interval bounds, including a hypothetical sequence of ties outside the η-band.

For this jump the exact coefficient of ρ² is 504000H(2^k)(2^k)²/(4·2^k Γ(2^k))=1/2912+O(2^(−k)). Since ρ=2√(k+c)+a with 1<a≤3 (including the limits) and c=log₂(1260)+1,
```
j_k = k/728 + a√k/728 + O(1).
```
In particular a_k=2^(k(1/2−1/728)+o(k)) tends to infinity, so rounding T is negligible. Since the most recent completed dyadic interval lies within a constant factor of X, sandwiching between completed intervals gives the claimed exponent 2(1/2−1/728)=363/364.

## Radius contacts and weighted sums

For a radius jump, j∼L^(3/2)/364, so the corresponding W* tends to zero, even as an absolute dimension increment. Any crossing there must lie within a bounded dimension interval below the jump: this also includes contacts where the least integer dimension is already on the new side. Since N'(T) grows linearly for fixed d, there is at most one integer T at each sufficiently late radius jump. There are O(√log X) such jumps through X and their ordinary T-values grow on the scale 2^(k²/2).

The contribution of one completed dyadic window to the fixed-ε sum is asymptotic to t_k^(-1+ε) a_k. Its base-2 exponential rate per k is ε/2−1/728. At equality the positive √k term in j_k forces summability; a rough equivalent j_k∼k/728 alone would not settle the endpoint. Radius contacts add a convergent series for every fixed ε<1. For ε_X→0, the weighted numerator converges by domination by any fixed small ε in (0,1/364). Infinitely many large dyadic windows contain crossing integers, so the limiting numerator is positive. This proves the stated probability without asserting that exact radius contacts do or do not occur infinitely often.

These are asymptotics for a particular released height objective, not a claim about the unpublished absolute-shtuka definition.
