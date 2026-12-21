# The Project 11 Roth optimum at a nearby height-register jump

Extend the [stable-phase step calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/09271a78c151a526fbe4e23fc3eee5e5cf79820b/research/heraclitus-project11-roth-height-optimal-step-away-from-jumps.md) for the *unrounded source height*, not the printed uniform estimate. The optimizer can be pinned to the last dimension below a jump, or can pay the jump. There is a narrow quantitative rule distinguishing the two.

Fix d≥3, α=12/11, η=1/(αT), and define
```
g(u)=2 ln(1+u/2)−ln(1+u),
X= ln(d)/g(η),    L=log₂ X.
```
This **exact real endpoint** matters: replacing X by its T² leading term can misplace a register jump. From the [source dimension frontier](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M21204.lean#L33-L38), at y=m/T the least integral dimension is the ceiling of ln(d)/g(η−1/m) (also require n≥2). The unrounded ratio to X is 1+2α/y+O_d(1/(Ty)+1/y²) as y→∞, by the logarithmic derivative of g. The entire error vanishes proportionally to the displacement, even for enormous m.

Suppose there is an upcoming jump at integer dimension J with J−1>X, and ε=(J−1−X)/X→0. Write y_b=m_b/T for the first allowed step that reaches n≤J−1. It is exactly computable via the integer frontier, and y_b~2α/ε by the preceding expansion. The two possible jumps are the factor floor(log₂ n)+2 and the radius ρ=2 floor(sqrt(log₂(1260n)+1))+3 from the [pinned source height](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M00090.lean#L25-L109). They cannot cluster at relative o(1) distance: a radius jump has log₂ location j²−1−log₂(1260)+o(1), a fixed nonintegral offset from the power-of-two grid. Thus in a fixed relative neighborhood of X there is only the named jump.

Let F_−(X),F_+(X) be the dominant term from the stable-phase note, evaluated at X with the before/after register labels; Γ is the unchanged selector coefficient from that note. Set
```
J_T = (F_+(X)−F_−(X))/(4X Γ(X)),
v0 = 6α ln 2 / 728.
```
The jump cost is J_T~L/728 at a power of two and J_T~L^(3/2)/364 at a radius jump. The lower-order dependence on ρ does not contribute: outside F the only such term in log₂ C₀ is O(n² log ρ), as can be read from [the exact growth expression](https://github.com/eliottcassidy2000/absolute-shtuka/blob/547b2e683e1257e33e3d141f491aa1f4fa5fbc36/research/heraclitus-project11-roth-concrete-height-constant-leading-term.md), hence it is o(X³).

### A jump in the ordinary optimization window

If εL²→λ∈(0,∞), the optimizer stays **below** the jump and
```
m*/(T L²) → max(v0, 2α/λ).
```
Indeed one can attain the below-jump constraint at a constant multiple of L². The jump penalty tends to infinity in selector units, whereas adjusting that constant costs O(1). Restricted to below, the stable-phase objective is log₂ v+(6α/728)/v+o(1), with v=y/L² constrained asymptotically by v≥2α/λ. Its unconstrained minimum is v0. The same argument leaves v0 unchanged when εL²→∞ and ε→0.

### An ultra-close jump: a sharp one-scalar comparison

If εL²→0, the normalized minimum **below minus above** is
```
log₂(y_b) − [J_T + 2log₂ L + log₂ v0 + 1/ln 2] + o(1).
```
In particular, when this expression without the o(1) is eventually bounded away from zero, its sign chooses the side. Below the jump, all feasible n lie within relative ε of X. At y_b the dimension-dependent smooth cost is O(L² ε)=o(1) in selector units. For any y≥y_b the log-selector cost is at least its baseline plus log₂ y, up to o(1), by monotonicity in n; this inequality remains valid for arbitrarily large y. Evaluating at y_b gives a matching upper bound because ε log(y_b)=o(1). Every below-branch minimizer consequently has y/y_b→1.

On the upper side, y=v0 L² is feasible in that register phase because εL²→0. With the post-jump baseline, the comparison and localization from the stable-phase proof now apply entirely on that side. Specifically, a fixed relative increase of n costs order L²; comparing at y=v0 L² restricts n to 1+O(log L/L²) times X and log y=O(log L), using monotonicity and n≥X. The same expansion yields the cost 2log₂L+log₂v0+(6α/728)/v0+o(1). That last fraction is 1/ln 2. Evaluating the two baselines at the same X gives J_T exactly on this scale. Rounding n by at most one and m to integers does not affect the normalized o(1) terms.

For example, at a power-of-two register jump, if log₂(1/ε)/L tends to a positive number distinct from 1/728, cross precisely when it is greater than 1/728. For a radius jump, the corresponding scale is log₂(1/ε)/L^(3/2) and the threshold is 1/364. No assertion is made about which close subsequences of the actual integer T occur, the knife-edge tie, a modified Lean build, or an absolute-shtuka definition. This compares explicit heights in a specified source proof only.
