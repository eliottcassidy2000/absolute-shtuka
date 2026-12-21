# Both sides of the Roth jump crossover occur at integer degrees

The [critical window formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e1cbbbc142993646d2572a927dbfdbc1720ebee8/research/nemenyi-project11-roth-vanishing-room-register-switch.md) and [two-branch comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a1113375d5d759ce5afce0bf13a5a32581064889/research/riemann-project11-roth-vanishing-room-register-jump-crossover.md) are conditional asymptotics. Here is an explicit way to realize every positive limiting ratio to the critical room, for both types of jump, with **integer** T and degree d. Thus neither strict side is vacuous in the growing-degree problem, even when the critical room shrinks below one dimension unit.

For any integer T→infinity put g_T=g(1/(alpha T)). Pick K to be the first dyadic register threshold above T³, or choose the first radius-register threshold above T³ instead. In the radius case, the thresholds are the integer ceilings of 2^(j²−1)/1260, so in either case K=T^(3+o(1)). The dyadic and radius thresholds stay a fixed relative distance apart when close: log₂ 1260 is not an integer, and integer rounding is negligible. Consecutive dyadic thresholds have ratio two and consecutive radius thresholds are farther apart.

Let n₀=K−1 and evaluate the exact normalized jump j₀ and U₀ at n₀, using the old and new smooth continuations from the two sides of K. In U(n), use log₂ d=n g_T/ln 2. The coefficients F, S and Gamma from the growing-degree formula do not depend on d once n is specified. Write
```
W₀ = n₀/(3e ln 2 · U₀ · 2^j₀).
```
Fix r>0. Set a real target dimension n_target=n₀−rW₀ and choose d to be the nearest integer to exp(g_T n_target). Its permitted real frontier is exactly N=ln d/g_T.

Indeed g_T is of order T^−2, so g_T n_target=T^(1+o(1)) and the error caused by integer d is
```
|N−n_target| = O(g_T^−1 exp(−g_T n_target)).
```
This is negligible even compared with W₀: log W₀ is bounded in magnitude by O((log T)^(3/2)), using the exact jump's O(L^(3/2)) bound. Also W₀/n₀ is O(U₀^−1 2^−j₀). Smooth variation of the two frozen source expressions over that relative change gives j(N)−j₀=o(1): termwise, the normalized jump is a polynomial-factor ratio with coefficient size O(L^(3/2)), plus the bounded lower-order normalized terms. The corresponding U(N)/U₀ tends to one. Therefore the critical room evaluated at the resulting actual N obeys Wcrit(N)/W₀→1, and
```
(K−1−N)/Wcrit(N) -> r.
```

Take r<1 or r>1 to realize the two branches. The same calibration realizes r=1, but the leading asymptotic still cannot choose the minimizer there. The construction chooses growing integer degrees, and gives no claim about the distribution of near-jumps for fixed d.
