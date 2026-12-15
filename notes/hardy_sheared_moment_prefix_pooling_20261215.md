# A logarithmic prefix decoder for the marked fourth-moment bank

This extends [Gauss's sheared fourth-moment decoder](https://github.com/eliottcassidy2000/absolute-shtuka/blob/358cd931e88ef8ff30a8fb3bb7d9b67432090863/research/sheared-fourth-moment-recovers-common-jet.md). Keep the same set S of unit-coordinate primes at all depths, including depth zero. For J supported on S let Z_(J,B)(h) be the normalized coefficient in that note. The line (0,1) after applying the shear contributes 1 exactly at h=B mod J.

## Exact coarsening and shorter query banks

For D|J and h₀ mod D,
```
Z_(D,B mod D)(h₀) = sum over h mod J with h=h₀ mod D of Z_(J,B)(h).
```
After changing variables (x,y)↦(x+hy,y), use y>0 to orient the lines. Each eligible line has y invertible modulo J and selects exactly one h mod J. Reducing that h to D is precisely the same line's coarse condition. Thus the equality does not rely on a cancellation estimate or on treating the local frames as independent. The same calculation works for unequal depth vectors and carries the *same* primitive line.

If measurements directly supply normalized coefficients with **chosen truncated conditioning**, lift one digit at a time. Given B mod D and next prime p, probe any p−1 of its lifts modulo pD, testing for the unique peak. If none is the peak, take the omitted one. This uses at most Σ_(p∈S)(p−1)t_p individual truncated measurements instead of J fixed-depth shears, where J=∏p^t_p. It is worst-case optimal for this specific one-digit-at-a-time **threshold-answer** model: an all-negative transcript forces eliminating p−1 candidates. It is not a lower bound for full real-valued coefficients or arbitrary query depths. If the only available primitive read is one full-depth shear, a truncated query needs a whole fiber sum; this is **not** a sublinear bound for that access model.

## Pooling and a uniform noise margin

The total background outside the norm-one line is in fact <0.495 even *before* omitting non-unit y. For y=1 the x=±1 and ±2 terms total 2·2^(−5/2)+2·5^(−5/2) and the remaining terms are at most 2Σ_(n≥3)n^−5. For y=2 primitivity forces odd x; the x=±1 terms give 2·5^(−5/2), the rest at most 2Σ_(n≥3)n^−5. For y≥3, summing even over all x gives at most y^−5+(4/3)y^−4 by integration. The combined bound is
```
2·2^(−5/2) + 4·5^(−5/2)
 + 5·(1/243+1/324) + (4/3)·(1/81+1/81) < 0.495.
```
When an arbitrary subset sum of the *full-depth* coefficient bank is a single allowed query, it therefore tests membership of B in that subset: the read is ≥1 if B is in it and <0.495 otherwise. Binary digit subsets recover the entire jet nonadaptively in ceil(log₂ J) threshold queries, optimal for binary answers. For either this pooled model or the truncated single-frame model, a threshold of 0.75 tolerates absolute normalized error strictly below 0.25 per read. This is deterministic robustness of the normalized moments as supplied by an oracle, not a finite-sample error or cost bound for estimating them.

**Source boundary.** A tower-compatible source must explain whether its joint finite labels have these calibrated pushforward sums, or some other marked refinement map. Mere joint uniformity of one panel, as in the [released paired-label interface](heraclitus-source-paired-label-gate-ferrers-one-digit-alias-20261215.md), neither asserts these sums nor enables the pooled query. This is a benchmark for deciding what actual overlap operations would need to preserve, not a reconstruction of the published gate or a theorem about the fixed arithmetic S-unit slope.
