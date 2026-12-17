# The uniform Artin bin estimate improves to 582Δ

Keep the pinned source hypotheses, common grid and normalization of the [736Δ derivation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9d1dbe259d9b2255cd04e18c9d4d444ec28dabdb/research/artin-uniform-bin-736-delta-source-constant.md). Only its scalar sum changes. The key is to use the two terms in the same A-budget jointly instead of bounding the coefficient of log M by its own worst case.

Let u=2εT≥1, A=|C1|, M=1+1/(2ε)>5, λ=log M, L=log(2/ε), and D=A L+δT+1. As in that derivation,
```
Δ Σ f(rΔ) ≤ A u²λ/2 + ΔAu/2 + (u+Δ)D
             + ε exp(−u/2)[(2+Δ)(Au/2+D)+2A].
```
Here Δ≤1/4 and ε≤1/8. Use exp(−u/2)<5/8 (the first three series terms of exp(1/2) already exceed 8/5) and u≥1. The D coefficient is at most (365/256)u. The remaining linear coefficient in A is at most (189/512)u, excluding the first harmonic term. Now L=λ+log(4(1−1/M))<λ+7/5. For example the exponential series through degree five at 7/5 exceeds 4. Therefore the A terms are bounded above by
```
(493/256) A u²λ + (1211/512) Au.
```
Since λ>3/2 and u≥1, this is at most (17/8) A(u²λ+u), by rational comparison. One elementary check of λ>3/2 is e<11/4 from its series and (11/4)^3<25. The δ and constant terms cost at most (365/256)u(δT+1), bounded by (17/8)(δu²M+u). Consequently the shared budget H from the pinned estimate gives ΔΣ f(rΔ)≤(17/8)H, replacing 43/16.

The assembled coefficient is now 640·17/8=1360 in place of 1720. The same support rescaling has q<427/1000, and
```
1360q+(25/4)q² < 582,      320q < 582.
```
This gives 582Δ in the same bound and under the same hypotheses. It is a paper derivation, not a Lean patch, a prime bound, or an absolute-shtuka construction. The common budget matters: maximizing the logarithmic and nonlogarithmic terms separately misses that the latter always comes with u log M>3/2 times as much shared room.
