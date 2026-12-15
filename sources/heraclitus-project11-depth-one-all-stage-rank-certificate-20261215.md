# Project 11 depth one: an all-stage exclusion integer using only raw entries

[Shannon's first-stage estimate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b72e8e5fe433d02588b609b343e06bdc8c6e4a90/sources/project11-depth-one-source-height-evaluation-minor.md) bounds a determinant before solving for an integral witness. At Witt depth one this extends to the **entire** original null recursion, even for inhomogeneous factors and arbitrary marked cuts: one integer excludes all comparison failures, and the matrix order grows exponentially in the number of strict rational rises, not in the number of supplied stages. No height bound on a rational echelon basis or on an actual witness is required.

## Original recursion and literal witness matrix

The source [M56484:80–86](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M56484.lean#L80-L86) defines the relation span and the recursion. Its [rational entry:90–101](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M56484.lean#L90-L101) names the degree, coefficient, point, factor, and avoidance bounds, and applies the terminal evaluation to the whole null space. In the [unchanged reading head, lines 143–185](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/efefbbd2a8412928ebe6e649964f1e05a4f5bcb9/Integration/Vanishing.lean#L143-L185), these are relationSpace, nullFiltration, and the rational prime-selection interface. This pass uses the original declarations at the fixed original mirror and does not perform a new Lean build. At n=1 the weight tests are ordinary monomial cuts, and multiplication in the submodule product means the linear span of products, **not just sums of one decomposable term per factor**.

Let d be the number of variables, k≥1 the source degree budget, f the number of named factors per stage, and s the number of stages. Put
```
N = binom(d+k,k), D = k²+k, M = binom(d+D,D),
H = (N exp(J/Q))^k,  ρ = N+fM,  β = 1+fN.
```
Use N ordinary degree-≤k coefficient slots for each old output; each fresh output can have its own restricted τ menu. At a stage j keep an old summand O and a fresh summand G with shared output F=O+G. Impose one equation per degree-≤k output slot for this equality. O belongs to the previous old space. For each factor label f, separately use
```
G = U_(j,f) B_f + Σ_β ρ^β B_(f,β) + Σ_{|α|≤k} X^α Z_(f,α).
```
Here the B are independent degree-≤k multipliers, the middle sum uses the original degree-≤k input relation products admitted by the depth-one relation cutoff (zero coefficients may be left in), and each Z_(f,α) is an independently witnessed member of the old space. In depth one the monomial order and relation-degree restrictions are exactly those of the first-stage coefficient construction; use the original prescribed spanning list, not a potentially tall basis. Repeat the preceding-stage block for O and each Z. Over any field, this system projects exactly to the actual output: expand the right-hand submodule product in the monomial multiplier basis and collect old outputs for each α. The degree of every branch equation is ≤D. All rows come from original products or merely add/copy/shift coefficients. Each entry has modulus at most H by expansion and the source coefficient bound. Different old variables in different branch copies remain distinct even if their given factor names coincide.

For a retained subsequence of t stages, recursive unrolling gives at most ρ(1+β+⋯+β^(t−1)) equation rows. At the root a coordinate projection Π onto F reads the output. For any integer witness matrix A in this construction,
```
dim Π(ker A) = rank([A; Π]) − rank(A)
```
over the current field. One maximum-rank minor of each matrix, both computed over Q, suffices to preserve that dimension away from their divisors. If a rank is zero, use the empty minor 1.

## Compress the rational stagnations, then certify modular stagnation

Over Q the null spaces are ascending and sit in N slots, so there are at most N strict-rise stages. Record their original indices and original stage data, and omit the other stages when constructing the retained witness recursion. A skipped stage is not silently discarded over a residue field. For each such stage j make two charts: its preceding retained subsequence, and that subsequence plus j. Over Q the output dimensions agree. Choose the two rank minors per chart as above (four in total). At a prime away from them the two projected dimensions agree again. The preceding output is contained in the extended output *by the literal original sum*, so equality of dimensions gives equality of subspaces.

Induct through the original chronology. At retained stages both the compressed and full recursions make the same original step on equal old spaces. At skipped stages the just-proved dimensional certificate shows equality with the unadvanced compressed space. Thus the entire terminal output is preserved. At the end use one more maximum minor, of the terminal matrix or its evaluation augmentation as in the first-stage test. The evaluation row is c_α=z^α in the shared terminal output slots and zero in the witness slots. The source bound log|c_α|≤J min(k/4,max(0,max_j γ_j)) applies to all output slots used by the retained step menus; alternatively keep the simpler bound kJ/4 on every degree-≤k slot. The latter does not require replacing the root menu by a restricted union.

Let R=ρ∑_(i=0)^N β^i+N+1 and h=kJ/4. Multiplying the chosen nonzero minors gives one Δ with
```
log|Δ| ≤ (4s+1) R (log H + (log R)/2) + h.
```
Every rank minor has order ≤R, even with Π appended. Hadamard's inequality uses H for every raw row; at most one selected terminal minor contains the evaluation row and adds at most h. The factor (4s+1) can be replaced by four times the number of genuinely distinct skipped-stage comparisons plus one if they are reused. This is a gross bound, but it separates the already fixed polynomial budget from a long run of repeated rational stagnation. In particular the bound is linear in s for fixed d,k and f, not exponential in s. The use of rank preservation does not assert lifting every local vector or paying for a short integral point.

## Scope

The construction is an exact source-derived characteristic comparison at n=1, including the old-stage membership coefficients. It extends the one-stage minor estimate without assuming the folded/sector hypotheses used for some higher Witt-depth scalar reductions. It does not control p-dependent higher sectors, does not show the exclusion fits the released avoidance reserve, and does not make the original prime-selection predicate automatic. It does not identify the unpublished absolute shtuka.

Logical boundaries also match the [separate short-chart versus tall-witness calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0fc6a42769260e74d3933d87ab2755ecadcca2f1/sources/heraclitus-zero-guard-common-row-hexagonal-height-20261215.md): here an exclusion integer is produced by retaining original labeled equations, not by minimizing the height of a solution of their kernel.

## Small check against the one-stage comparison

In the bare degree-one coefficient menu with no relations, the two branch columns X and X+5, independent linear multipliers, and common linear output give a six-column witness matrix A. The triples rank(A), rank([A;Π]), rank([A;c]) at the evaluation point z=1 are (6,6,6) over Q and mod 3, 7, 11; mod 5 they become (5,6,6), leaving one fresh output with a nonzero evaluation. These figures were computed by exact elimination. This is the elementary one-stage factor-collision mechanism of the [source-level LCM check](https://github.com/eliottcassidy2000/translations/blob/075bffe51c07aaebc3581633a1f7c7f3c268ee9b/sources/project11_relation_free_first_stage_exact_evaluation.md), not a unit-height instance of all source premises. It shows why a rationally stagnant stage must not be omitted at a prime without checking the rank comparisons.
