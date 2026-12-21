# A uniform Project 11 outer-wrapper selector without the degree-squared factor

The [prior witness](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bbf8e385bac9e042441badcfecdbf8aff457d650/research/heraclitus-project11-roth-actual-wrapper-million-digit-selector.md) optimized one actual rung. The [source transport](https://github.com/eliottcassidy2000/absolute-shtuka/blob/90af906ca47abdfd49319ee0e421624aae58305b/research/heraclitus-project11-roth-budget-parametric-source-transport.md) showed how to pass any replacement budget through the same explicit uniform prime selector. Here the replacement is available at **every outer-wrapper rung** d≥3,t≥0, with e=34nT instead of 32nd²T, where n=12(floor(log₂ d)+1)(t+1)²+2 and T=12(t+1). This removes the factor d² in the auxiliary exponent on the explicit wrapper branch. The smaller earlier certificate at (3,99) still takes precedence there. This is a paper-level reconstruction of the numerical package and its existing transport; no Lean rebuild or improvement of the separate published closed-form bound is claimed.

## The source uses two different roles for the exponent

The original [P.M10391, 24–28](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M10391.lean#L24-L28) selects n and internal t_binary=T−1. The [reading edition Basic, 73–80](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f43740422600d2ee86e973ff98fc44bd437d142e/EffectiveRoth/Basic.lean#L73-L80) names these two functions; its main still points to f437404. In the original [P.M75506, 134–145](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M75506.lean#L134-L145), simple-admissibility is used to find a numerical witness. The structural guards use the actual shifted exponent α=κ+β, β=1/T. But the binary inequality itself has no κ in its conclusion. Its fixed λ may be chosen using only the *smallest possible admissible exponent* κ_*, not the actual κ; this decoupling is what saves d². The released [P.M33124, 94–214](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M33124.lean#L94-L214) uses e=32nd²T and a slope selected at the actual κ.

## Uniform rational barriers for κ_*

Define F(x)=4(x−1)/x² on [2,∞) and choose its unique κ_*>2 satisfying d F(κ_*)^n=1. Any actual simple-admissible κ lies between κ_* and d−β. For every outer input n≥26 and
```
2+2/sqrt(n) < κ_* < 8/3,        κ_*+β < 11/4.
```
For the lower bound, F(2+x)=1−x²/(2+x)². Since −log(1−u)≤u/(1−u), at x=2/sqrt(n) we have −n log F(2+x)≤1/(1+x)<1<log 3≤log d. For the upper bound, F(8/3)=15/16 and −log(15/16)>1/16. The wrapper gives (log d)/n< (log 2)/12 <1/16. The last inequality uses log 2<3/4; the lower bound log 3>1 follows from the positive odd-power series at 1/2. Finally β≤1/12.

## A witness at every admitted κ

Put α_*=κ_*+β, e=34nT, and define
```
r = ceil((e+2)/α_*),      t₀ = r+1,      ν = r+4n,
K = (d−1)(n+2)(e+1),
h = (e+2n+2)^(4n−2) + K + 4n,
k = max((2d)^3, 6h+e+8(d+2)),
λ = κ_*−2.
```
Then αr≥e+2, while αr≤dr≤K and the additive margin demanded by GoodWitnessParams is at most one. Since r+2 ≤ e+1 (use α_*≥2 and e≥6), the structural K guard holds. All remaining structural and sign requirements follow from the displayed definitions, including k≥(2d)^3 even in cases where d is very large. The dimension and stage-count bounds in the generic prime selector hold as well.

It remains to prove the strictly positive binary comparison. The rounding step gives
```
e/κ_*−ν
 > eβ/(κ_*α_*) −4n −1−2/α_*
 > 7n/11−2
 > (8/3)sqrt(n)
 > 2κ_*/(κ_*−2).
```
For the second inequality use κ_*α_*<22/3 and eβ=34n. The third follows from sqrt(n)≥5 and (7/11−8/15)n=17n/165>2 when n≥26. The last is our two-sided barrier. Therefore, for this λ,
```
e+(κ_*−2)ν+2κ_* < e·2(κ_*−1)/κ_*.
```
Dividing by e sqrt(κ_*−1), raising to 2n and multiplying by d proves the strict inequality in the released simple-admissibility package, since the right-hand comparison is d F(κ_*)^n=1. Notice that the clock r and λ work *uniformly for all actual admitted κ*; no real parameter is optimized afresh per approximation.

## Budget and formal boundary

The required k depends on n,d,T, not on κ_* or on rounding r. The released e is larger by the factor 16d²/17. Its original K and h are strictly larger than the new K and h, and its original k strictly exceeds both (2d)^3 and the reduced 6h+e+8(d+2), so the reduction in k is strict. At (3,99), this uniform formula gives e=9,792,081,600 versus the original 82,944,691,200; the earlier specialized e=5,000,000,000 remains sharper.

Instantiate the [budget-parametric source chain](https://github.com/eliottcassidy2000/absolute-shtuka/blob/90af906ca47abdfd49319ee0e421624aae58305b/research/heraclitus-project11-roth-budget-parametric-source-transport.md) on outer-selected triples, and use the released numeric package on every other triple, to supply the generic final wrapper. The checked original theorem is indexed at the [MIT verification page](https://math.mit.edu/~drew/alpoge-anon-claude/index.html). The reconstructed selector uses its exact structural types, but has not been encoded and rebuilt in Lean. It does not change the published Roth statement or recover a geometric shtuka definition.
