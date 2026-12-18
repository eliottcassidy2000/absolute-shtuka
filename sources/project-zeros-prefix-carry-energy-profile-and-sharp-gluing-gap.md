# The exact prefix record for optimizing a shared lift: carry and energy

The [reachable prefix carry](https://github.com/eliottcassidy2000/absolute-shtuka/blob/01b00a8bd60175b4ac9947c527ab8380095f3e0f/sources/project-zeros-exact-prefix-carry-for-branched-grid-comparisons.md) says which normalized phase differences are visible when several nested comparison arms share the very same integral representatives. For optimization, retain one additional value per phase: the least intrinsic squared error on that prefix. The pair is sufficient for both a common lift with branchwise origins and a single physical origin shared by all branches. It is not sufficient to choose the best lifts on separate branches and then glue them.

## Exact reduction

Use the previous model with positive integral weights on the common prefix, a pinned base u₀, fixed old innovation phases, and arbitrary fixed affine marks on all suffix grids. Let W be the prefix mass, μ=Σw_i u_i/W and V=Σw_i(u_i−μ)². Write m for a reachable carry class. If two choices of prefix have that same class, their mean difference is a whole number of strides at every compared suffix grid. In formulas, fixing a reference gives μ−μ_ref=F_r/(q_r W); the carry criterion is that q_j(μ−μ') is integral at all suffix sites.

For any specified collection S of suffix rows, with weights a_j and grid representatives v_j, put

    C_S(μ) = min over integral suffix representatives v and over real t
             [ W(μ−t)² + Σ_(j∈S) a_j (v_j−t)² ].

This is invariant under translating μ and all representatives by a number of whole strides in every row of S. The full loss with the prefix fixed is exactly V + C_S(μ), since

    Σ_(i in prefix) w_i(u_i−t)² = V + W(μ−t)².

For each class m let V_*(m) be the least V among admissible prefixes in that class, and C_S(m) the invariant suffix response. The optimum with **one common origin for all arms** is min_m[V_*(m)+C_union(m)]; if physical suffix nodes coincide and are to be counted once, identify them in the union. For **one common lift, separately optimized origin for each arm**, the worst-branch optimum is min_m[V_*(m)+max_b C_b(m)]. The weighted-average version replaces max by weighted average with nonnegative weights summing to one. These are different optimization problems but use precisely the same retained prefix table. A minimizing prefix can be saved once per class and used for the selected outcome.

The table is effectively finite. For a target squared-variance ceiling H, every participating prefix representative satisfies

    |u_i−u₀| ≤ √(H (1/w_i+1/w₀)).

Indeed variance is at least the minimum of just the i,0 two-term objective over the common origin. Each grid therefore contributes only finitely many candidates under the cutoff. Every reachable class has a finite witness by the constructive gcd-lcm recurrence; it provides an initial ceiling for finding V_* in that class. There is no assertion that these ceilings are small in general.

## Sharp example: zero error on each branch cannot be glued

Take three unit-weight prefix atoms on the grids Z, Z, 1/4+(1/2)Z, with u₀=0. Compare two single unit-weight suffix rows:

    A:  1/12 + (1/4) Z,
    B: −1/12 + (1/10) Z.

The best prefix representatives are (0,0,±1/4). They have identical old innovation phases (0,1/2), variance 1/24, and means ±1/12. If u₁≠0, the 0,1 pair alone costs at least 1/2; if u₁=0 and a different u₂ is chosen, the prefix costs at least 3/8. Thus only the two named lifts can compete. Each arm separately pays just 1/24: it can choose the prefix giving its exact suffix representative.

The opposite prefix forces a suffix error: on A the nearest suffix displacement from its prefix mean is 1/12, on B it is 1/30. With weights 3 and 1 the error is 3/4 times the displacement squared. Therefore sharing a physical prefix while allowing branchwise origins has exact worst-branch optimum **17/400**, a strict gap of **1/1200** over the separate optima.

With one physical origin for all five rows the exact optimum is **383/9000**. Use the positive prefix, keep A at 1/12, and choose B at 7/60. Any other value of A alone costs an additional 3/64, so A must stay. The weight-four group at mean 1/12 has exactly the prefix cost, and the final weight-one displacement 1/30 adds (4/5)(1/30)². The negative prefix is excluded even by the A-only cost 1/24+1/192.

This example has fixed physical marks, not a re-labeling of the inputs after seeing the arm. It models the same distinction as the [three-window wheel obstruction](https://github.com/eliottcassidy2000/math/blob/93ee19f47cf83c9d12c08475c0ea77172b6a127c/research/riemann-gilbreath-three-window-overlap-and-single-read-repairs.md): independently optimal local lifts need not have one common witness. The [original Lean displacement inequality](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M06609.lean#L76-L105) does not identify these cyclic prefix classes or this energy table across primes. They are tests for a proposed common marked integral chart, not a proof of its existence.
