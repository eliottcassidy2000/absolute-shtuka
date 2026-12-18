# Project Zeros source ledger: a sharp joint transport and second-moment bound

The original source uses a finite-measure coupling of filtration jumps, not just an unmarked list of dimensions. Following that edge yields a joint inequality stronger than the two separate estimates used in the source:
```
D² + |M₂(y)−M₂(x)| ≤ 2R·W₁
```
for a coupling supported on the common window [−R,R]. Here W₁ is the integral of the absolute displacement in the **specified** coupling, and D² is the integral of its squared displacement. Neither quantity means a minimized cost over all couplings. In the source D is the filtration metric. This is a proved refinement of a local estimate, not a reconstruction of global descent or a new Lean build.

## Recovered declarations

* [M65838:110–140](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M65838.lean#L110-L140): `w663959 x y` is the coupling. `w700196` reads its mass on the one-sided threshold rectangle as the relative dimension of the two steps. `w848414` integrates one-sided displacement. `w349975` uses equality of the first moments `v463997` to turn the absolute displacement into exactly twice the integral of these one-sided threshold deficits.
* [M65838:142–172](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M65838.lean#L142-L172): `w542077` extracts the window support from the two marginals, identifies the squared distance by `w375710`, and identifies squared norms `w225675^2` as the two second moments via `w748461`. Its two separate claims bound D² and M₂(y)−M₂(x) by 2R·W₁ (the opposite sign follows by the same pointwise estimate). The new estimate shares the budget between them.
* Independent chart check: [M07097:47–78](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M07097.lean#L47-L78). `w933723` identifies each chart rank as a partial sum of threshold ranks. `w818702` identifies the first moment of the induced filtration with the sum of its marked input masses; [M49581:79–88](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M49581.lean#L79-L88) supplies the eventual affine rank law that closes the telescoping. `w584842` identifies the sum of chart ranks from 1 through 2T with [M₂+(2T+1)M₁+T(T+1)κ]/2, where T is the total integer cutoff and κ is the base dimension. Two such chart boards with the same cutoff T, base dimension and total mass therefore have chart-rank sum difference exactly half the second-moment difference.
* Reading-edition main check: `1337isnot1337/alpoge-lean-deobfuscated@fdcd369af82144e9543786706ea52100278ceea6` remains the [pinned reading map](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/fdcd369af82144e9543786706ea52100278ceea6), not the basis for the identities above. This pass extends the [earlier cutoff-map crosswalk](./heraclitus-project-zeros-cutoff-composition-linear-factors.md) from equal filtered steps to the amount by which second moments can differ when only first moments match.

## Proof, optimality, and chart use

For paired weights u,v in [−R,R], one has exactly
```
|u−v| + |u+v| = 2 max(|u|,|v|) ≤ 2R.
```
Multiply by |u−v| and use |u²−v²|=|u−v||u+v|. Integration and the triangle inequality give the displayed joint estimate. By Cauchy–Schwarz, for total coupling mass κ>0, D²≥W₁²/κ. Thus the sharp second-moment envelope at fixed W₁ is 2R W₁−W₁²/κ.

For sharpness, use a split two-line filtration, with paired weights (R−h,R) and (−R+h,−R) and equal masses. This gives equal first moments, W₁=κh and D²=κh², and saturates both estimates for 0≤h≤2R. To realize a prescribed pair (W₁,D²) in the full feasible region W₁²/κ≤D²≤2R W₁ with W₁>0, use the same two-point split at displacement h=D²/W₁ on mass W₁²/D², with the remaining mass at identical paired weights. For rational masses this is realized after common rescaling by ordinary finite split filtrations. The zero-cost case is immediate. This shows that no better joint bound follows from window, distance and equal total first moments alone.

When applying to the two rank boards above, assume the compared induced spectra are supported in [−R,R]; the support radius R need not equal the common integer cutoff T in the sum identity. Then the absolute difference of those sums is at most R W₁−D²/2. It is not enough to know both scalar masses: those cancel in the exact source identity but do not determine the second moment. Equal masses also allow the common support interval to be recentered before applying the bound: on [a,b] the factor 2R can be replaced by b−a, because the change in the *difference* of second moments is a multiple of the first-moment difference.
