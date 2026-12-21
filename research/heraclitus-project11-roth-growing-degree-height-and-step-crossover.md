# Project 11 Roth: degree–radius crossover in the exact source height

The [fixed-degree calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/09271a78c151a526fbe4e23fc3eee5e5cf79820b/research/heraclitus-project11-roth-height-optimal-step-away-from-jumps.md) optimizes the step at m of order T(log T)² away from register jumps. Let the degree d=d(T)≥3 now vary arbitrarily with integer T→∞. Keep the same approximation exponent 2+11/(12T), and define
```
α=12/11,   g(δ)=2 ln(1+δ/2)−ln(1+δ),
N=ln d/g(1/(αT)),  L=log₂ N,
U=L²/728 + 2 log₂ d.
```
For the actual unrounded source height multiplier C₀,
```
min log₂ C₀ ~ 66,117,542,400,000 · N³ U
```
uniformly along all such degree sequences, including rounding-jump phases. If both dimension registers are constant in a fixed relative neighborhood of N along the sequence, every minimizing step m* satisfies
```
m*/(T U) → 6 α ln 2.
```
In particular the switch is at log₂ d of order (log₂ T)². If log₂ d dominates that scale then m*∼12α T ln d on stable phases, quite different from the fixed-degree step. The leading height law, unlike the step law, does not need the stability assumption.

## Source ledger

The [original dimension test M21204:33–38](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M21204.lean#L33-L38) fixes the exact limiting dimension N, avoiding an additive drift in register locations. The [selector M74725:8–20](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M74725.lean#L8-L20) has leading summand 6(32nd²m+2n+2)^(4n−2); [M00090:74–96](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M00090.lean#L74-L96) spells out the scale and bounds the lower terms. Keep the two distinct amplifiers in [M00090:25–73,98–109](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M00090.lean#L25-L109). The reading-edition [auxiliaryHeight and enlargeGrowth](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f43740422600d2ee86e973ff98fc44bd437d142e/Edition/P/PrimeSelection/L/LiftBoundReductionStatements.lean#L12-L19) and [explicitGrowth](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f43740422600d2ee86e973ff98fc44bd437d142e/Edition/P/PrimeSelection/T/TowerBoundAssembly.lean#L8-L11) were rechecked on main. The uniform single-index growth route is not the same threshold.

## Uniform expansion

Write y=m/T, B=log₂(32Nd²T) and H(n)=530(84n+94+max(n,2000)). Retain the fixed-degree note's exact decomposition
```
log₂ C₀=F(n)+S(n)+Γ(n) log₂ k + C(d)+o(1),
F(n)=504000 H(n)(floor(log₂ n)+2)ρ(n)²n²,
Γ(n)=16[600H(n)(38220n+40)+(4620n+40)]+18.
```
Here ρ(n)=2 floor(sqrt(log₂(1260n)+1))+3. The omitted corrections are uniform in d: the fixed-only outer factor contributes C(d)=log₂(2(d+4)(d+2)²), and its other summand is suppressed by the positive growing factors in C₀. The remaining S depends only on n, is nondecreasing, is O(n³+n²log n), and has derivative O(n²+n log n) inside a register interval. These bounds follow termwise from the [full unrounded expression](https://github.com/eliottcassidy2000/absolute-shtuka/blob/547b2e683e1257e33e3d141f491aa1f4fa5fbc36/research/heraclitus-project11-roth-concrete-height-constant-leading-term.md). In particular C(d)=O(log d)=O(N/T²).

For y≥12 the least allowed integer dimension is the ceiling of ln d/g(1/(αT)−1/(Ty)). For y→∞,
```
n/N = 1 + 2α/y + O(1/(Ty)+1/y²+1/N),
log₂ k = (4n−2)[B+log₂ y+log₂(n/N)] + O(1+n/m).
```
All constants can be taken independent of d; the second line uses the exact selector scale and the lower summands bounded by a fixed multiple of its leading term. The objective increases with n for fixed m. Since U is O(L²+log d), U/N=O(L²/N+1/T²)→0, so dimension rounding is invisible in the step optimization. Also B=2log₂ d+O(L) and
```
F(N)/(4NΓ(N)) = L²/728 + O(L^(3/2)),
4NΓ(N) ~ 66,117,542,400,000 N³.
```
Here functions at real N use their polynomial factors and the stated registers.

For the leading minimum, both F and the selector lower bound may be evaluated at N by monotonicity. Their combined contribution is asymptotic to 4NΓ(N)U. Testing y∼U gives the matching upper bound: n/N→1, both register errors are relatively o(1) even across jumps, and the extra log₂ y is o(U). This proves the height statement without a phase restriction.

## The stable-phase step

Still testing y∼U, the leading comparison and monotonicity first localize any minimizer to n/N→1, hence to the stable interval. Subtract the common baseline F(N)+S(N)+4NΓ(N)B+C(d). After dividing by 4NΓ(N), the test costs O(log U). Monotonicity and the selector lower bound force n/N−1=O(log U/U) and log y=O(log U): the positive slope of the combined cubic leading terms costs order U(n/N−1), while the coefficient of log₂ y is bounded below by 1−O(1/N). The −2 selector power costs only O((B+log y)/N)=o(1) in these units.

In the localized region the quadratic error is O((log U)²/U), and the register approximation error contributes at most O(L^(3/2) log(U)/U)=o(1) since U≥L²/728. The factor nΓ(n) has the same cubic first-order slope as F(n); it multiplies B, which is why growing degree changes the optimum. With v=y/U the normalized variable cost, after removing log₂ U, is
```
log₂ v + 6α/v + o(1).
```
This function diverges at both ends and uniquely minimizes at v=6α ln 2. Rounding m or n changes none of this: integer steps attain any fixed positive v asymptotically and U/N→0. This is an exact-source asymptotic, not a modified Lean build, a claim about the coarse printed bound, or a reconstruction of the unpublished shtuka definition.
