# Actual integer Roth parameters realize the dyadic crossing window

The [normalized register-switch law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e1cbbbc142993646d2572a927dbfdbc1720ebee8/research/nemenyi-project11-roth-vanishing-room-register-switch.md) and [fixed-degree comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b340b1b7f0ca1d0736c412202fffb975ea39a9ce/research/euclid-project11-roth-register-jump-boundary-law.md) are conditional on a parameter approaching a jump. For fixed degree d>=3, integer T does realize exponentially many such competitive dyadic crossings; radius jumps are different.

Put N(T)=ln(d)/g(1/(alpha T)), alpha=12/11, g(u)=2 ln(1+u/2)−ln(1+u), and L(T)=log₂ N(T). For a jump at integer dimension J define tau by N(tau)=J−1, and put L_j=log₂(J−1). Let
```
U_j = L_j²/728 + 2 log₂ d,
j_0 = (F_new(J−1)−F_old(J−1))/(4(J−1)Gamma(J−1)),
w_j = tau / (6 e ln 2 · U_j · 2^j_0).
```
Freeze the two appropriate register labels when evaluating F, as in the [pinned height ledger](https://github.com/eliottcassidy2000/absolute-shtuka/blob/09271a78c151a526fbe4e23fc3eee5e5cf79820b/research/heraclitus-project11-roth-height-optimal-step-away-from-jumps.md). Consider integer T in the window 0<tau−T<=tau/L_j³, where staying in the old register is possible.

* For every fixed 0<epsilon<1, eventually every such T with tau−T<=(1−epsilon)w_j crosses the register at the optimum. Every such T with tau−T>=(1+epsilon)w_j stays on the old side.
* If J=2^k, the number of crossing integers in that window is (1+o(1)) w_j. In particular its logarithm base 2 is (1/2−1/728+o(1))k. This is a genuine collection of integer T on **both** sides of the switch at every sufficiently large dyadic jump, not an assumption of convenient sampling phases.
* At the radius jump sequence, w_j→0. For every large jump at most one integer in the old-possible window can cross, and none can cross unless tau is within (1+o(1))w_j above that integer (with the usual no-claim band at the threshold). This does not determine whether anomalously close radius parameters exist infinitely often.

## Proof

The Taylor expansion of g at zero and its smooth derivative give
```
N(T)=4 alpha² ln(d) T²(1+O(1/T)),
N'(T)/N(T)=(2/T)(1+O(1/T)).
```
The solution tau exists uniquely for all the large jumps, since g is strictly increasing and its input decreases. Uniformly for 0<tau−T<=tau/L_j³, the room W=(J−1)−N(T) obeys W/N(T) = 2(tau−T)/tau · (1+O(L_j^(−3)+1/tau)). Consequently UW/N→0. Across this interval L changes by O(L_j^(−3)). The exact normalized jump changes by o(1): with register labels frozen, (F_new(n)−F_old(n))/(4nGamma(n)) is a rational smooth function of n times the jump in the register product. The source formulas have positive polynomial coefficients for n>2000 and fixed labels, so its logarithmic derivative with respect to log n is bounded; its value is O(L_j^(3/2)). Hence the variation is O(L_j^(−3/2)). This preserves 2^j to relative 1+o(1), rather than substituting a leading equivalent into an exponential.

The normalized switch criterion compares W with W*=N/(3e ln 2 · U · 2^j). Substituting the two expansions gives uniformly W/W*=(tau−T)/w_j · (1+o(1)). A fixed separated ratio therefore selects the side by the cited law. Uniformity also follows from its sequence statement: any failure for a fixed margin would give a counterexample sequence with that same margin.

At all large dyadic jumps, L_j=k+o(1), tau=2^(k/2+O(1)), and j_0=(1/728+o(1))k. Thus w_j tends to infinity, but w_j/(tau/L_j³) tends to zero. Comparing the integer counts in the inner and outer intervals, with rounding error O(1), then taking epsilon arbitrarily small proves the asymptotic count. At radius jumps j_0 is asymptotic to L_j^(3/2)/364, which beats the L_j/2 logarithm of tau; w_j tends to zero. The outer interval then contains at most one integer. This argument excludes the cases W<=0, where no old-side integer dimension is admissible and there is no competition to price.

This is a result about actual integer parameters in the explicit unrounded source-height optimization, not the construction or identification of an absolute shtuka. It is orthogonal to the [power-sampling crossover](https://github.com/eliottcassidy2000/absolute-shtuka/blob/75281a0855a9a61ee8d4cb139872ace79545969b/research/heraclitus-project11-roth-power-sampling-radius-crossover.md): the local crossing interval at each dyadic jump has many integer points but still a vanishing relative width.
