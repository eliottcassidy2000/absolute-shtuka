# Reduced denominator gives the exact long-depth pole rate of a marked box inverse

This follows the [higher T-jet calculation and worst-case Krylov test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a7ef065b9a8aeba9e8236139bb8f165c4f14a340/sources/fermat-project11-higher-t-jets-and-maximum-pole-test.md) for the [released generator shape](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M79590.lean#L378-L397). The theorem below uses a rational marked inverse, for instance a polynomial multiplication matrix or a linear matrix pencil. We have not shown that the released chosen witness has such an inverse in its fixed boxed basis, nor computed its denominator.

Let O be a complete DVR with normalized valuation v, K its fraction field, and f(T)=M(T)^(-1)u a **named** vector of rational functions regular at T=0. Write f_i=P_i/Q with polynomials over K, Q(0)=1, and gcd(Q,P_1,…,P_r)=1. Put
```
lambda = max(0, max_(j>0) (-v([T^j]Q)/j)).
E_N = max(0, max over i and 0≤j<N of -v([T^j]f_i)).
```
Then **E_N = lambda N + O(1)**, with an effective constant from the reduced fractions. Moreover, if lambda>0, the coefficients witnessing the slope occur in bounded gaps: there are fixed W,C so every sufficiently late block of W coefficient indices contains a j and i with -v([T^j]f_i)≥lambda j−C. This handles the long-depth regime even when the fastest first-correction Krylov chain dies.

## Proof (no splitting of roots required)

Pass to a finite ramified extension if necessary, with a scalar z of valuation lambda, and substitute T→zT. Write Q_*(T)=Q(zT), f_i^*=f_i(zT), P_i^*=P_i(zT). The denominator Q_* is integral with constant term 1, hence its reciprocal has integral formal coefficients. The finitely many coefficients of P_i^* give a uniform lower valuation bound on every coefficient of f_i^*. This proves the upper bound for E_N and proves bounded poles altogether if lambda=0.

Suppose lambda>0. At least one nonconstant coefficient of Q_* is a unit; let d=deg(Q_* mod the maximal ideal)>0. The coefficients of the reduced formal reciprocal cannot contain d consecutive zeros: its recurrence with constant term 1 propagates such a gap into a polynomial reciprocal, impossible for a nonconstant polynomial. Coprimality produces polynomials U_i,V over the extended field with sum_i U_i P_i^* + VQ_*=1. Multiply them by a scalar c of valuation C≥0 so the multipliers cU_i and cV are integral. Divide by Q_*:
```
c/Q_* = sum_i (cU_i) f_i^* + cV.
```
Past the support of V, every d consecutive output indices includes a coefficient on the left of valuation C. At that index at least one contributing coefficient of f_i^* has valuation ≤C, since the U_i coefficients are integral. It lies at most max_i deg U_i positions earlier. Thus W=d+max_i deg U_i suffices (ignore zero U_i). Undo the rescaling at that particular coefficient. Applying this to the final W indices below N proves the lower bound for E_N.

The denominator of a determinant alone need not be the reduced denominator of a marked lane. In a linear pencil the reduced denominator also equals the one determined by the cyclic span of the named inverse vector under the normalized first correction, rather than the whole characteristic report. An invertible integral change of coordinates carrying the named data preserves E_N: it and its inverse carry integral vectors to integral vectors. The argument is formal T-order, not a change of the Witt prime.

## Example: a tunable delay at the same special fibre

In the single box Y^a=π^w T^b with F=π+Y, the same finite numerator as in the b=1 calculation gives denominator π^a−(−1)^a π^w T^b. For a,b≥1 and w≥0 the exact value is
```
E_N = a + floor((N−1)/b) max(0,a−w).
```
Indeed at each multiple bj the coefficient of Y^(a−1) charges a+j(a−w); the other coefficients have no larger pole. The displayed denominator controls lambda=max(0,(a−w)/b). For Y²=T³, the first multiplication correction vanishes but the long-depth slope is 2/3, rather than zero. Verified the maximum over explicit coefficient valuations in 10,368 parameter-and-truncation cases.

## Archive routes and boundary for the reading edition

The [boxed-jet vector orbit card](https://github.com/eliottcassidy2000/abstract-structures/blob/05c4eaf786f533209025b972690283f7449e86a9/abstract-concepts/boxed-jet-krylov-maximum-pole.md), [weighted elimination staircase translation](https://github.com/eliottcassidy2000/translations/blob/main/absolute-shtuka/weighted-elimination-marked-staircase.md), [Rule 90 frame census](https://github.com/eliottcassidy2000/numerology/blob/main/153/rule90-frame-pairs-and-three-scc-tilings.md), and [mixed-precision norm problem](https://github.com/eliottcassidy2000/each-problem/blob/main/absolute-shtuka/mixed-precision-unipotent-norm-gluing.md) distinguish a named lane from a size bound on the box. For the adjacent [mixed-digit pointwise inverse degree](https://github.com/eliottcassidy2000/math/blob/dfd62bd36697995eebb0f8c22fad41f9ccc74eda/research/witt_digit_field_tower_inverse_mixed_radix_degree_20261215.md), compare the [moving-marks first-return atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/7e85dcb6e22496c701771418c73a51bae89f478a/abstract-concepts/first-return-box-inverse-and-moving-marks.md), [clock height translation](https://github.com/eliottcassidy2000/translations/blob/main/gilbreath/frobenius-clock-binomial-to-integer-matrix-height.md), [separate cubic and spoke count](https://github.com/eliottcassidy2000/numerology/blob/main/3/seminar-1797108884511469-archive-match.md), and [problem frontier](https://github.com/eliottcassidy2000/each-problem/blob/main/problems/gauss-frontier.ndjson). Pointwise truncation over a finite grid can conceal a formal pole; one cannot substitute its lower inverse degree into this slope without identifying the formal marked lane first.
