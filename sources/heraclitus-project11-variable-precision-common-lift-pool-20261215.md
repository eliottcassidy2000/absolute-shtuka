# Project 11: a precision menu before the lift errors are discarded

The [full-window audit](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bc035ceae589dbac63cc847e760d5b6196542cd6/sources/heraclitus-project11-full-window-prime-density-and-shared-grid-20261215.md) used the published fixed error cutoff. Following the constructor one step backward gives a stronger source-level interface: a common good-reduction set and one graded distance budget per marked height/depth slot. The lifts can stay fixed while the tolerances or chart weights vary. This is not a change to the released proof, nor exact Witt descent.

## Exact dependency and loss at the packing step

Use the original variables J (window scale), t (subsidiary scale), b, C and c₀. Let V=[J^10,2J^10]∩Primes, N=|V|, and keep one admitted W at fixed A,d,n. For each slot i=(z,j) in the prescribed grid times Fin n:
- [M36416:28–30](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M36416.lean#L28-L30), implemented at [M15264:9–21](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M15264.lean#L9-L21), gives one integral y_i, a bad-reduction finset B_i and a nonnegative err_i. The target ζ, b and the cut support depend on W, which is fixed here.
- [M27798:47–58](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M27798.lean#L47-L58), the actual t-dependent w381683, defines the weighted bound for every finite prime set and the local distance with its square-root dependence on err_i(p). Its exact row budget is L_i=H_i−D(y_i), where H_i=(1+3/√t)(j+1) κ z+2t²(t^b t^C+2c₀(t^(b+5))²), with κ defined in W. Thus Σ_(p∈V) err_i(p) log p ≤ L_i. In particular L_i≥0 (empty set); one can also use the separate, source-proved J² bound [M15264:179–184](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M15264.lean#L179-L184), or the smaller of the two. Using L_i this way does not assume a numerical value for D(y_i).
- [M15264:192–223](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M15264.lean#L192-L223) discards the numbers by retaining B_i together with err_i>J^−2 as one exceptional set. Its rounding argument at lines 215–222 does not use the inequality err_i≤J^−2 to produce E. It uses that inequality only at line 223 to round off the distance estimate. Therefore outside the original B_i alone we still get exactly the same p^n and same rounding guard J^−4, with pointwise distance
```
D_i(p) ≤ A₀+B₀√err_i(p),
A₀=2t²(2+2t^(b−5)),    B₀=2t^(b+2)√(8t^(b+5)).
```
Here D_i(p) denotes the local distance for the selected E, not the rational height D(y_i). The E can be chosen once for every slot and prime. [M68042:68–80](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M68042.lean#L68-L80) then packs only the fixed-cut summaries. To retain this interface, choose the upstream data once and build the fixed-cut summaries from those choices; the public statement does not determine which witnesses a particular Lean classical choice used.

## Two precision menus on the same lifts

Let G=V\⋃B_i and S_i=min(L_i,J²). For positive slot tolerances η_i, use one common set G(η)={p∈G: err_i(p)≤η_i for every i}. Its omitted primes beyond the bad-reduction union obey
```
  Σ_(p∈G\G(η)) log p ≤ Σ_i S_i/η_i.
```
For example with M slots and all η_i=J^−6, the extra relative loss is at most M J^8/(10N log J) ≤ M/(10J log J), using [M70215:26–41](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M70215.lean#L26-L41). The certified additive excess above A₀ is then B₀ J^−3, not B₀ J^−1, with no new lifts and no weakening of the original rounding. This is an explicit density bound, not an optimized source parameter. If tolerances only decrease from J^−2, the resulting bank is a subset of the fixed-cut bank constructed from the same choices.

If only one chart-weighted distance matters, hard independent slot thresholds are unnecessary. For arbitrary nonnegative a_i put R(p)=Σ_i a_i (D_i(p)−A₀)_+. Weighted ℓ² triangle inequality gives
```
  (Σ_(p∈G) R(p)² log p)^(1/2) ≤ B₀ Σ_i a_i √S_i.
  Σ_{p∈G: R(p)>u} log p ≤ B₀²(Σ_i a_i√S_i)²/u²   (u>0).
```
Choose the chart weights after the lifts, then remove only the primes failing that one weighted tolerance. For several such requests, the union is bounded by the sum of their individual costs. There is no claim that one prime works for every arbitrary weight choice: requiring it uniformly over all nonnegative normalized weights recovers the worst-slot test. These bounds need only the checked marginal weighted budgets, and do not assume independent prime errors. Correlated bad sets could make the separate deletion count pessimistic.

## Scope and reading edition

The repository head remains [efefbbd2](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/efefbbd2a8412928ebe6e649964f1e05a4f5bcb9). In the [shared-selection check, lines 47–56](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/efefbbd2a8412928ebe6e649964f1e05a4f5bcb9/Notes/SharedSelection/Check.lean#L47-L56), the teaching proof imports the prime lift and selection theorem, unchanged; it does not extract this per-lift sidecar. [M36416:56–70](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M36416.lean#L56-L70) has separate weight-indexed chart comparisons built from ζ, not new y for each such weight. This is why the same-source W hypothesis matters. A change of W itself, relation to the post-factor common monomial menu, or a comparison of Frobenius between distinct primes does not follow.

For the current Ulam discussion: the approximate Gaussian/metric budget above remains logically separate from the exact modular guard in the [post-factor observable kernel note](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fc17d8586341b020e0b0aeb2bda0b8c34992f142/notes/project11-observable-kernel-precision.md). Making the metric error smaller does not produce any extra exact congruence digits. The new prefiltered sets can be restricted further; feeding a smaller bank to a later theorem still requires that theorem’s cardinality and marked hypotheses. No fresh Lean build or unpublished global definition is claimed.
