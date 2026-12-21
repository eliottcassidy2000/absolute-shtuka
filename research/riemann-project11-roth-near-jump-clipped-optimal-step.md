# Project 11 Roth: the optimal step clips at a nearby source register jump

The [growing-degree height calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ae8107cecd065f9585004a447ecee9303d436283/research/heraclitus-project11-roth-growing-degree-height-and-step-crossover.md) gives the stable-phase optimizer. Here the source registers are allowed to jump within the natural optimization scale N/U. The first jump imposes a genuine constraint, not a perturbation to the stable coefficient.

Use the same exact N, alpha=12/11, L=log₂ N, U=L²/728+2 log₂ d, and B=log₂(32Nd²T). For each T, assume ceil(N) is not on the next register interval, and call J the least larger integer at which either the dyadic or radius register differs from its value at N. Suppose
```
U (J-1-N)/N -> tau,  with  0<tau<=infinity.
```
Then every exact height-minimizing step satisfies
```
m*/(T U) -> max(6 alpha ln 2, 2 alpha/tau).
```
Here 2 alpha/infinity is zero. In the clipped regime the optimizer stays entirely below J, and the normalized dimension displacement approaches tau. The clipping threshold is tau=1/(3 ln 2). This does not cover tau=0, where the gap from one register interval to the next can compete with the cost of very long steps.

## Proof

Write y=m/T and v=y/U. The exact source dimension frontier, with integer ceiling, yields
```
n/N = 1 + 2 alpha/y + O(1/(Ty)+1/y²+1/N).
```
Since U/N->0, at finite positive v this gives U(n/N-1)=2 alpha/v+o(1). Staying on the old register interval means n<=J-1. Therefore an interior test step for that interval can be chosen with v arbitrarily close to any fixed number greater than 2 alpha/tau.

Use the old-register continuation of the smooth polynomial factors when evaluating F(n) and S(n) from the growing-degree note; call these F0,S0. They agree with the exact terms up to J-1 and give lower bounds above it: all changes in the original factors at either register jump are positive. Let
```
Q = [log₂ C0 - F(N)-S(N)-4N Gamma(N) B-C(d)] / [4N Gamma(N)].
```
An interior test on the old side gives Q<=log₂ U+O(1). The lower bound obtained by using the frozen registers has the same monotone positive cubic slope and selector-log term used in the stable calculation. Thus Q<=log₂ U+O(1) first localizes all contenders to n/N-1=O(log U/U) and log y=O(log U). In particular n/N->1 and y->infinity. In that region, the error estimates in the growing-degree calculation apply to the smooth frozen factors with no change, yielding the lower bound
```
Q-log₂ U >= log₂ v + 6 alpha/v + o(1).
```
It is an equality on the old side. The same coercivity at zero and infinity now makes v stay in a compact subinterval of (0,infinity); it is not necessary to compare a register jump with log U.

If a contender crosses J, its exact F(n) alone exceeds F0(n) by a jump whose size divided by 4N Gamma(N) tends to infinity. A dyadic increment replaces the factor (floor(log₂ n)+2) by at least one more, giving a jump of order L. A radius increment gives a square increase (rho+2)²-rho² of order sqrt(L), multiplying the dyadic factor of order L, for order L^(3/2). Either jump contradicts the constant test excess on the old interval and the uniform frozen lower bound. Thus a minimizing sequence eventually does not cross. For tau=infinity the localization and coercivity already put all contenders below the jump; the same formula applies.

The limiting cost is consequently the strictly unimodal function log₂ v+6 alpha/v on v>=2 alpha/tau. Test steps at the boundary are obtained by approaching it from above; integer rounding of m and n vanishes on this scale. The unrestricted minimum is v=6 alpha ln 2 and the clipped minimum is the displayed maximum. If the boundary is active then U(n/N-1)->2 alpha/v=tau.

The source optimization is a variant of the live-boundary principle in the arithmetic tensor work: one first retains the register that the next crossing would change, then minimizes on the surviving face. It neither reconstructs the unpublished absolute-shtuka definition nor modifies any Lean artifact.
