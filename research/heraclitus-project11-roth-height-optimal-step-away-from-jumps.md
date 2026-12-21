# On stable source-height phases the optimal Roth step has two logarithms

Fix degree d≥3 and keep the approximation exponent 2+11/(12T) in the [exact dimension–step frontier](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b37d9accc0116e8843edacbfc1af9e50854a7b41/research/heraclitus-project11-roth-exact-dimension-step-frontier.md). Write alpha=12/11, N=4 alpha² (ln d) T² and L=log₂ N. Work along integer T tending to infinity for which there is a fixed epsilon>0 such that neither height register changes anywhere in n∈[(1−epsilon)N,(1+epsilon)N]. The two registers are floor(log₂ n) and rho(n)=2 floor(sqrt(log₂(1260n)+1))+3. There are unbounded such phases (for instance choose N a fixed factor above a large power of two, away from the radius jumps).

For any minimizing pair (n*,m*) of the **actual unrounded source height multiplier** on these phases,
```
m*/(T (ln T)^2)  ->  3 alpha / (91 ln 2).
```
The result differs from [optimizing the selector index alone](https://github.com/eliottcassidy2000/absolute-shtuka/blob/22b40ef2277425984abcbba6dfa1e5c24bad3b26/research/heraclitus-project11-roth-optimal-step-logarithmic-asymptotic.md), which puts m at order T ln T. This is a conditional-on-phase asymptotic, not a claim about the optimizer near either integer jump. The [value oscillation at the optimum](https://github.com/eliottcassidy2000/absolute-shtuka/blob/480009b5b96f75699d008b50fa30551ddaebaed9/research/heraclitus-project11-roth-radius-oscillation-at-optimum.md) gives a different, coarser statement covering the whole sequence of T.

## Pinned source and the price of the selector index

Use [M00090:25–73,98–109](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M00090.lean#L25-L109), which feeds the dimension-dependent w761092 w257939 3 2 to the threshold, rather than the uniform index-only bound. In the [reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f43740422600d2ee86e973ff98fc44bd437d142e/Edition/P/PrimeSelection/L/LiftBoundReductionStatements.lean#L12-L19) these are the auxiliaryHeight/enlargeGrowth definitions, paired with [explicitGrowth](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f43740422600d2ee86e973ff98fc44bd437d142e/Edition/P/PrimeSelection/T/TowerBoundAssembly.lean#L8-L11). Both reading-edition files were rechecked on main. The [previous calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/547b2e683e1257e33e3d141f491aa1f4fa5fbc36/research/heraclitus-project11-roth-concrete-height-constant-leading-term.md) gives the complete expression using X=2000k^8+2. Put H(n)=530(84n+94+max(n,2000)).

In the logarithm of the amplified input R, log₂ X has coefficient 4620n+40. In log₂ D its coefficient from the product part is 210n·4·20=16800n, so in log₂((R+1)D²) the coefficient is 38220n+40 after dropping the negligible log₂(1+1/R). Multiplying by 600H(n) in explicitGrowth, then by the final square, and restoring R and the exterior k-powers gives
```
log₂ C₀ = F(n) + S_d(n) + Gamma(n) log₂ k + o(1),
F(n) = 504000 H(n) (floor(log₂ n)+2) rho(n)^2 n^2,
Gamma(n) = 16[600 H(n)(38220n+40) + (4620n+40)] + 18.
```
Here S_d(n) consists of the k-independent logs; in particular it includes the constant log₂ 2000 from log₂ X, the 3^(100n²) part of explicitGrowth, and the product part of D not involving X. Termwise all its dimension-dependent summands are nondecreasing. On a fixed register interval it is smooth after interpolating the polynomial factors, with S'_d=O_d(n²+n ln n). The o(1) is uniform for n of order N and admissible m≥12T: omitted additive corrections contribute O_d(n²/k^8+1/k), since each is added to a large positive monomial or factor. The leading height term on this phase is F(N)~(2·45050·600·1680)N³L². Combining the two exact coefficients yields the useful arithmetic ratio
```
F(N)/(4N Gamma(N)) = (L²/728)(1+O(L^(-1/2))).
```

## Locate the optimum rather than assume its scale

Let y=m/T and lambda=ln T. The pinned frontier gives for the least admissible dimension at each m
```
n/N = (1−alpha/y)^(-2)(1+O_d(1/T)),  y>=12,
log₂ k = 4n [3 log₂ T + log₂ y + log₂(32 (N/T²) d²)
                    + log₂(n/N)] + O_d(log(Ty)).
```
The second line follows from the leading 6(R_index+2n+2)^(4n−2) term in the [original selector M74725:8–20](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M74725.lean#L8-L20), where R_index=32 n d²m; the relative shift from 2n+2 contributes O_d(n/m), so the displayed error may be taken as O_d(log(Ty)+n/m). Both errors are o(N) in the localized regime below. The multiplier grows with n and k, so a minimizing m uses its least admissible n.

Compare with y=L² after integer rounding. All admissible n are at least N(1−O_d(1/T)); the test point has n=N(1+O(L^−2)). Its total log height is F(N)+O_d(N³ L). The monotone retained term F(n) alone increases by order N³L² if n is a fixed factor larger than N inside the stable interval. No optimum can leave the interval upward, even if it later crosses a jump. On this interval F is a positive constant times n³ up to the smooth bounded lower correction in H, so this first comparison gives n/N=1+O_d(1/L).

For a sharper comparison, subtract the common baseline F(N)+S_d(N)+4N Gamma(N)[3 log₂ T+log₂(32 (N/T²)d²)]. The baseline evaluated instead at N(1−O_d(1/T)) differs by o(N³). Using monotonicity of S_d and Gamma and the selector lower bound, competitors pay nonnegative costs of order N³L² max(n/N−1,0) and N³ log₂ y on top of that baseline, up to o(N³). The test point costs O_d(N³ log L) above the baseline. Hence n/N−1=O_d(log L/L²) and log y=O_d(log L). In particular y is at least a constant times L²/log L by the frontier.

Now expand uniformly in that localized region. Terms quadratic in n/N−1 produce o(N³) even in F; changes in S_d and the common selector term likewise produce o(N³). Replacing the radius-dependent ratio by L²/728 changes the normalized cost by O(log L/sqrt L)=o(1). After division by 4N Gamma(N) and subtraction of 2 log₂ L, the variable expression is
```
log₂ v + (6 alpha / 728)/v + o(1),     v = y/L².
```
The function tends to infinity at both ends of (0,infinity); its unique minimum is at v=6 alpha ln 2/728. Admissible rounded test steps attain any fixed positive v asymptotically, so compactness and uniqueness force every minimizing v to this value. Finally L∼2 ln T/ln 2 gives the stated coefficient.

No modified Lean build or absolute-shtuka definition is asserted. In particular, a jump in a source register can change the local trade, which is why the phase assumption is present.
