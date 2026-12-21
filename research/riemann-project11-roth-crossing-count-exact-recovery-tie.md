# The exact Roth recovery tie transfers to actual integer crossing counts

The [critical-width recovery calculation](https://github.com/eliottcassidy2000/abstract-structures/blob/afcbddf6a858d2bf158c843f6fc03ef3bdcda8fd/concepts/radial-band-filter/roth-exact-dyadic-width-recovery-index.md) leaves open the corresponding integer counts because the relative error was only o(1). Retaining the **actual post-jump cubic slope**, rather than replacing it by L²/728, upgrades the relative error of a dyadic-window count to O(1/k). It also changes the leading tie deficit.

Fix degree d. At the dyadic jump of index k let N₀=2^k−1 and let τ solve N(τ)=N₀ using the exact source dimension. Define
```
R_k = F_post(N₀)/(4 N₀ Gamma(N₀)),
j_k = [F_post(N₀)−F_pre(N₀)+S_post(N₀)−S_pre(N₀)]/(4 N₀ Gamma(N₀)).
```
The two frozen post/pre expressions are those of the [growing-degree source expansion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ae8107cecd065f9585004a447ecee9303d436283/research/heraclitus-project11-roth-growing-degree-height-and-step-crossover.md). At this dyadic boundary the radius is the same immediately on both sides. If A_k counts actual integer T in the old-side crossing window (optimizer pays the jump), then
```
A_k = [τ/(6 e ln 2 · R_k · 2^j_k)] · (1+O_d(1/k)).
```

## Why the error is small enough

Use the exact frontier N=n_lim(T) and the below-jump room W=N₀−N. In a fixed-factor neighborhood of Wcrit=N₀/(3 e ln 2 · R_k ·2^j_k), the smallest step staying below the jump has y_-=m/T=(2 alpha N₀/W)(1+O_d(1/T)); inverting the exact dimension expression at integer N₀ avoids an error of one dimension unit. Here R_k is of order k², j_k of order k, and the negligible normalization changes from evaluating at N rather than N₀ are exponentially small.

For comparison normalize log height by 4N Gamma(N) and subtract the common pre-jump baseline as in the [two-branch height proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a1113375d5d759ce5afce0bf13a5a32581064889/research/riemann-project11-roth-vanishing-room-register-jump-crossover.md). On the below-jump side the whole allowed dimension range has normalized smooth variation O(k²W/N), exponentially small, and the exact selector exponent correction is O(log(y_-)/N). Its minimized cost is log₂ y_-+o(1/k). Competitors with arbitrarily larger y cannot improve: the lower bound with dimension frozen at N first bounds log y by O(log y_-+1), then the same error applies.

On the crossing side let v=y/R_k. As in the positive-room comparison, freeze the post-jump registers for the lower bound, localize first to dimension displacement O(log R_k/R_k) and then by coercivity to compact positive v. For v in that compact set the smooth expansion is
```
Q = j_k+log₂ R_k+log₂ v+6 alpha/v+O_d(1/k).
```
In fact the quadratic error from the cubic term is O(1/R_k); the derivative of the lower S term costs O(1/R_k); and the selector baseline B=log₂(32Nd²T) enters the slope by O(B/R_k)=O_d(1/k). The exact post-jump slope R_k prevents a spurious O(1/sqrt(k)) error. No other register is crossed by the test v=6 alpha ln 2 since the next threshold is a fixed relative distance away. Rounding contributes o(1/k). Minimizing the displayed variable cost gives the branch comparison
```
Q_below−Q_cross = log₂(Wcrit/W)+O_d(1/k).
```
It traps the actual crossing window between the (1−C_d/k) and (1+C_d/k) multiples of Wcrit. Outside a fixed-factor neighborhood the earlier strict branch comparison already determines the side. The local change of variable T has derivative dN/dT=(2N₀/τ)(1+O_d(1/τ)), so conversion to integer counts has the claimed relative error; rounding by O(1) is exponentially negligible. No monotonicity within the narrow error strip is needed.

## Recovery index and tie coefficient

Let m be the new radius level, k₀=b_m−1 the final pre-reset dyadic index, and q=k−k₀=O(m) in the next radius plateau, with b_m=m²−floor(log₂(1260)+1) as in the [width note](https://github.com/eliottcassidy2000/abstract-structures/blob/afcbddf6a858d2bf158c843f6fc03ef3bdcda8fd/concepts/radial-band-filter/roth-exact-dyadic-width-recovery-index.md). The old and new radius factors are respectively ρ=2m+1 and 2m+3. The pinned coefficients give
```
R_k = (k+2)ρ_k²/2912 · (1+O(2^(-k))),
j_k = ρ_k²/2912+O(k 2^(-k)).
```
Consequently the **actual count** ratio has logarithm
```
ln(A_(k₀+q)/A_k₀)
 = ln(2)[q/2−(m+1)/364]
   − ln(1+q/(k₀+2))
   − 2 ln((2m+3)/(2m+1))
   + O_d(m^(-2)).
```
The nonzero lattice cases have the same sign as before. In the tie class m≡181 mod 182, q=(m+1)/182, the log ratio is **−365/(182m)+O_d(m^(-2))**, still negative. The first actual recovery is therefore exactly k=b_m+floor((m+1)/182) for all sufficiently large m. The O(1/m) tie is stronger than the one obtained by comparing the leading critical-width proxy, because the true cubic slope also jumps. These are optimizer counts for the pinned explicit source height, not claims about a geometric absolute shtuka.
