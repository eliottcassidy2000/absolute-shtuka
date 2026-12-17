# Two quotas suffice above the first-blank boundary

This strengthens the [four-list exact search](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f291eb9f62f8e69f5c528050a20d1523fc71d920/research/artin-common-mode-exact-blank-balancing-log-budget.md) in the two-positive-site sine model. Set q=1/λ and S=B+q. For S≥16 and q≤S/4−1, every optimum has interior quota k in {floor(S/2), ceil(S/2)}. For each of those quotas take the nearest legal blank count as in the four-list theorem and optimize its one continuous site. Thus at most two scalar minima need comparing, independent of B. If S is an even integer, only its midpoint quota is possible. The claim concerns continuous positions with integer counts, not arithmetic resonance restrictions.

The archive move is the [retuning fence](https://github.com/eliottcassidy2000/math/blob/746c1f8f76edbf02ac744415d0e0c4d5cb303e9c/research/artin-adaptive-bin-mass-lattice-sharp-retuning-threshold.md): compare an explicit rounded witness's full cost with a lower bound that is valid even after the omitted coordinate is reoptimized. [Atlas A06 and B02](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) guide the comparison: charge the common offset only once, then separate the cost of rounding k from that of rounding the blank versus endpoint split.

## Proof

For a legal k let L=S−k, and let M=z+q and N=B−k−z, so M+N=L. At any x∈(0,1), Cauchy separates the two endpoint weights; with W=1/x+1/(1−x)≥4 it gives
```
V = W²/k + (1/x)²/M + (1/(1−x))²/N
  ≥ W²(1/k+1/L) ≥ 16(1/k+1/L).
```
Writing t=k−S/2, the last bound is (64/S)/(1−4t²/S²). In particular for |t|≥1 it exceeds 64/S+256/S³. Any integer k outside the two listed candidates has |t|≥1.

For the upper comparison take the nearest integer k₀ to S/2 so |t|≤1/2, and balance the ends by rounding z₀=L/2−q to a nearest integer z. This z is legal: z₀≥3/4 by the hypothesis, and the rounded N≥L/2−1/2≥S/4−3/4>0. Thus |Δ|=|M−N|≤1. Use x=1/2 without reoptimizing. This yields
```
V = 16(1/k₀+1/L) + 16 Δ²/[L³(1−Δ²/L²)].
```
The first term exceeds 64/S by at most [64/(1−1/S²)]/S³ < 65/S³. Since L≥(15/32)S and L≥15/2, the second term is at most [16(32/15)³/(1−4/225)]/S³ < 159/S³. The combined excess is <224/S³, strictly smaller than the fence 256/S³. This excludes all more distant quotas even after their sites move.

When the two remaining interior quotas both occur, the stated single-site optimizations and comparison are exact; no assertion that the nearer of the two must always win is needed.
