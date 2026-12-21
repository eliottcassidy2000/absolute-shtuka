# The third coefficient of the optimized Roth height has two independent register phases

Fix degree d≥3 and target exponent 2+11/(12T). In the concrete, unrounded [Project 11 source threshold](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M00090.lean#L25-L109), let C₀* denote the minimum height multiplier over the admissible dimension and step. Use the exact real limiting dimension
```
α=12/11, g(u)=2 ln(1+u/2)−ln(1+u),
N=ln d/g(1/(αT)),   L=log₂ N,   c=log₂(1260)+1,
a=3−2{sqrt(L+c)},  b=2−{L}.
```
Here braces denote fractional part. Let Γ(n)=16[600H(n)(38220n+40)+(4620n+40)]+18, H(n)=530(84n+94+max(n,2000)), and put Q(T)=log₂(C₀*)/(4NΓ(N)). The [radius-only law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/480009b5b96f75699d008b50fa30551ddaebaed9/research/heraclitus-project11-roth-radius-oscillation-at-optimum.md) detected the first oscillation. In the next coefficient, define
```
Z(T)= (728 Q(T)−L²−a L^(3/2))/L − (c+1092).
```
Under logarithmic sampling of integer T (weight 1/T), the pair (a,Z) converges in distribution to **(A,A²/4+B)**, where A is uniform on [1,3] and B is independently uniform on [1,2]. Thus even after retaining the radius phase, the next coefficient has a full unit of dyadic variation. The new assertion is at logarithmic density one, not a uniform third-term expansion in the thin register-jump strips.

## Isolate the coefficient in the actual source

The [two-amplifier expansion and exact selector frontier](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ae8107cecd065f9585004a447ecee9303d436283/research/heraclitus-project11-roth-growing-degree-height-and-step-crossover.md) give the dominant term F(n)=504000H(n)(floor(log₂ n)+2)ρ(n)²n². Its exact normalized contribution at n=N is
```
F(N)/(4NΓ(N)) = (L+b)ρ(N)²/2912 + O(L²/N),
ρ(N)=2sqrt(L+c)+a.
```
All other terms except the selector are O(1) in these units; the selector contributes log₂(32Nd²T) plus the price log₂(m/T), and smooth corrections from moving n. Since N∼4α²(log d)T², the first logarithm equals (3/2)L+O_d(1). Its contribution to the normalized next coefficient is exactly 728·3/2=1092.

For completeness, exclude parameters with a register jump in [L,L+K/L²], with a fixed large enough K. The test step m=ceil(TL²) then attains n=N(1+O(L^−2)) inside the same register interval. The displacement changes F/(4NΓ(N)) by O(1), and the extra selector term is O(log L). Conversely any feasible dimension is at least N; retaining F(n), the monotone selector multiplier and the selector lower bound with m≥12T gives the same baseline at N as a lower bound up to O(1). The constant-degree term does not affect this comparison. Hence, outside the excluded strips,
```
728 Q(T)
 = (L+b)(L+c+a sqrt(L+c)+a²/4) + 1092 L + O_d(log L)
 = L²+a L^(3/2)+(b+c+a²/4+1092)L+O_d(sqrt L+log L).
```
The two threshold sets are integer L and L+c equal to an integer square. The deleted strips have bounded total continuous L-length, and zero logarithmic density for integer T since L(T)=2log₂T+O_d(1) with smooth derivative asymptotic to 2/(T ln 2). On each strip, replacing its continuous weight by the corresponding integer harmonic sum costs O(1/T_first), summable over both threshold sets.

## Joint phase law

For continuous uniform L over [L₀,X], on each unit interval the fractional part of L is uniform and sqrt(L+c) changes by O(L^(−1/2)). Apart from the O(sqrt X) intervals crossing a radius phase boundary, this makes the average of a product of continuous periodic test functions asymptotic to the mean of the dyadic test function times the average of the radius test function. Under t=sqrt(L+c), radius averaging has weight 2t; integrating a periodic mean-zero function against that linear weight across complete periods leaves O(sqrt X), versus total weight of order X. Thus the two fractional parts are jointly uniform on the unit square. The integer logarithmic sample has the same limit: the L-mesh tends exponentially to zero in L, harmonic weights are proportional to L-spacing up to a relative o(1), and one can first test continuous periodic functions and then omit phase-boundary neighborhoods. The map from phases to (a,b) is continuous away from a zero-measure set. Combining this with the expansion and the deleted-strip bound proves the claimed limit.

The source dependency for the two registers is the original [M00090 height assembly](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M00090.lean#L25-L73), read against [logRadius and auxiliaryHeight](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f43740422600d2ee86e973ff98fc44bd437d142e/Edition/P/PrimeSelection/L/LiftBoundReductionStatements.lean#L12-L19) on reading-edition main. This coefficient is specific to the unrounded multiplier, not the coarse printed bound or an absolute-shtuka definition.
