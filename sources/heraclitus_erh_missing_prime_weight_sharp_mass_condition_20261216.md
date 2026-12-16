# A sharp mass substitute for the ERH kernel's finite missing-prime list

This pass uses the [reading-edition ERH guide](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/efc00e91ecbccae91bbf7e8846550be8ef5cea99/Guides/ERH.md) and the original project-zeros text from the [MIT archive](https://math.mit.edu/~drew/alpoge-anon-claude/source/index.html), pinned below. The analytic aggregation does not need finitely many missing prime weights. If their cumulative logarithmic mass is O(x^(1−δ)), the same one-sided input yields all fixed weighted integrability exponents σ<δ. This mass threshold is sharp for repairing the endpoint comparison by a nonnegative deficit. It is a mathematical extension of one source edge, not a Lean rebuild, a new arithmetic estimate, or a recovered absolute shtuka.

## Source ledger

- [M29208:18–32](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M29208.lean#L18-L32): w909312 is nonnegativity, sum at most one, and a finite exceptional prime set. The power-interval mass and component inequality w812585 and w238839 are separate hypotheses.
- [M63332:64–138](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M63332.lean#L64-L138), w372340: restore missing weight in the prime sum before the unweighted tail theorem. First use of finite support.
- [M42408:39–97](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M42408.lean#L39-L97) uses finite support again, invoking [M20616:51–101](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M20616.lean#L51-L101) for the smoothed remainder. The aggregation identity [M45845:46–67](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M45845.lean#L46-L67) is linearity on Option Γ: its proof uses the first two fields only.
- [M23175:137–193](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M23175.lean#L137-L193) gives the exact difference for all bounded nonnegative weights. [M16688:115–117](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M16688.lean#L115-L117) gives its kernel sign. [M85263:28–58,121–179](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M85263.lean#L28-L179), w458222, consumes the weighted integrability conclusion, not the exceptional set.

## Two exact tests

Write b(p)=1−Σ_c a_c(p) at primes, zero elsewhere; w_p=b(p)log p; M(x)=Σ_(p≤x) w_p. The source's kernel and the missing weight are
```
F(y) = 4y−3y²+4y³/3−y⁴/4  (0≤y≤1)
     = 25/12+log y          (y≥1)
K(x) = (1/x) Σ_p w_p F(x/p).
```
For 0<δ<1 put β=1−δ. Then K(x)=O(x^(−δ)) **if and only if** M(x)=O(x^β). The lower bound is F(1)M(x)/x. For the upper bound, the shells (2^(-j-1)x,2^(-j)x] below x contribute O(x^β(j+1)2^(-jβ)) before division. Above x use F(y)≤4y and shells (2^j x,2^(j+1)x]; after division these terms are O(x^(β-1)2^(-j(1−β))).

This is also the sharp criterion for the endpoint repair: for x'≥2x the full added weight K(x)−K(x') is nonnegative and at most K(x). At every p≤x it is at least w_p(F(1)−log 2)/(2x), by monotonicity in x' and evaluation at 2x. The lower bound holds even for only one permitted endpoint at each x.

The downstream weighted L¹ test is different. For 0<σ<1 substitute y=x/p and use Tonelli:
```
∫_0^∞ e^(σt) K(e^t) dt
   = Σ_p w_p p^(σ−1) ∫_(1/p)^∞ F(y) y^(σ−2) dy .
```
The inner integrals are bounded above and below by positive constants depending only on σ: use the integrals from 0 and from 1, respectively. This test is exactly convergence of the missing-prime Dirichlet sum at 1−σ. The uniform bound M(x)=O(x^(1−δ)) yields those exponents σ<δ, not convergence at σ=δ.

## Transfer through a second checked declaration

Retain w812585, w238839 and the two positivity fields with 0<δ≤1/2. Substitute M(x)=O(x^(1−δ)) for finite support.

1. Add back the deficit in M63332. For any finite prime set the repair is at most K(x), using positivity. The unweighted one-sided estimate transfers with a different constant; w583970 still gives the unweighted limiting constant for all exponents σ<δ.
2. Put E(t)=T_(b,0)(t) in M42408. The exact source difference at x=1 and x'=e^t gives E(t)=E(0)+K(1)−K(e^t). Take m=E(0)+K(1) and replace the old tail majorant t exp(−t) by O(exp(−δt)). Option Γ linearity is unchanged. Subtracting the other components' one-sided bounds from the bound on the sum still controls the selected component's difference. The source's limit lemma uses only a positive decay exponent (there δ/4) and therefore still applies. Its one-sided telescoping and sum bound then give the same σ<δ for each component. Passing the finite-set comparison to the exact shift is by positivity and convergence of its kernel sum, not by finite support of b.
3. M85263 still receives the same weighted integrability hypothesis with one fixed limit per component. This neither supplies w238839 for a modified Frobenius model nor replaces later ramification bookkeeping or reconstructs geometric descent.

The finite probe analogy is limited but useful: omitting a label is valid once the omitted contribution is priced. Here a uniform cumulative mass bound buys the finite-set comparison, whereas the downstream Laplace continuation sees Dirichlet summability. These are different tests.
