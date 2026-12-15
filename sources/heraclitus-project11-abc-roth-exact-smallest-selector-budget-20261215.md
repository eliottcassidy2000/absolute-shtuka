# The exact smallest selector cap for the published abc and Roth chart layouts

**Source comparison, December 15.** The [reading edition at 45898c46af25](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/45898c46af2555f9d9b94fad58bcf3f8473efe5e/README.md) reports 7,527 renamed modules compiled and has an explicit [shared-selection Lean check](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/45898c46af2555f9d9b94fad58bcf3f8473efe5e/Notes/SharedSelection/Check.lean), including four definitional comparisons and three conclusions. That check shares a theorem, not an actual prime. The following criterion uses the two original call sites and [Gauss’s mixed-depth serialized gluing proof](https://github.com/eliottcassidy2000/math/blob/7ac34ac4f17d4a65ebe350b8e95f2766dc8b0c8b/research/project11-common-prime-mixed-depth-and-scale.md), and [Neményi’s absolute-height floor](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6868c08e4aa31e97a59a35f7dc3a9022af80d856/sources/project11-proportional-marks-witt-scalar-transport-and-sharp-scale.md). It is a new inequality criterion on already admissible input charts, checked against the archived declarations; it is not a new Lean build.

## Original call ledger

| | Rational abc | Roth binary-form lower bound |
|---|---|---|
| Terminal selector | `w986210` calls `v285448` at [M03901:62–69](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M03901.lean#L62-L69) | `w294477` calls it at [M07083:168–182](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M07083.lean#L168-L182) |
| Point and local scale | Ordered `a+b=c`, `z=(a,b,W_v,U_{v,e})`; `J_A=4 log c` | `z=(x,y,F(x,y))`; `J_R=4(d+2) log H`, `H=min(x,y)` ([M07083:127–161](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M07083.lean#L127-L161)) |
| Registers / stages | `5+3r` coordinates, 3 relations, `3r+2` multiplier slots, 2 stages, depth `m+1` ([M41697:15–31](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M41697.lean#L15-L31)) | 3 coordinates, 1 relation, 2 multiplier slots, 2 stages, depth `n`; graph equation `Z−F(X,Y)` and factors `(y,1),(x,y)` ([M10391:36–53](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M10391.lean#L36-L53)) |
| Avoidance | `M_A=bc`, exactly the two later factors | `M_R=xyD_R`, with the auxiliary integer `D_R` fixed before the prime |
| Appended contradiction | The membership polynomial evaluates to a power of `bc`, a unit there ([M03901:70–83](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M03901.lean#L70-L83)) | The witness is selected **after** the prime, and found in the very space that the selector says vanishes ([M07083:232–247](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M07083.lean#L232-L247)) |

Disjoint serialization thus uses `a_*=8+3r` as the register bound, four stages, four relation slots, `3r+2` multiplier slots after padding, and depth `N=max(m+1,n)`. Let `k_reg=max(k_A,k_R,a_*,N,4)` where `k_A,k_R` are the original caps. This embeds the two already chosen witnesses; it does not change their theorem parameters. Write

    S = min over the four original stages of
          (Σ_f g_jf log(u_jf(z)) − J_i γ_j) > 0,
    E = log rad(|M_A M_R|) = log rad(|bcxyD_R|),
    C = log max(1, max absolute coefficient of F).

The last equality for the coefficient height uses the graph relation and that all the abc relations and both families of multiplier polynomials have only unit nonzero coefficients. The four slacks use the exact [abc stage parameters](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M41697.lean#L21-L31) and [Roth thresholds](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M10391.lean#L36-L67), with both positive lower margins supplied by the original call sites. The squarefree union is the least-height integer with exactly the required avoided primes, so it spends the smallest possible avoidance budget. The source product is also valid but can cost strictly more. No independence of original primes is used.

## The scale floor is smaller than the original Roth normalization

When the common scale is J, the changes `τ_i → (J_i/J)τ_i` and `γ_i → (J_i/J)γ_i` preserve the original polynomial windows and inequalities involving `J_i τ_i`. There is **no need** to require `J≥max(J_A,J_R)`: the exact floor from the remaining coordinate and evaluation restrictions in [M56484:90–97](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M56484.lean#L90-L97) is

    U = 4 max( max_{i,l}(J_i τ_{i,l}), max_{i,j,f} log(u_ijf(z_i)) ).

On the actual abc chart all auxiliary coordinates were assigned weight 1/4 exactly ([M53227:89–99](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M53227.lean#L89-L99)), and no multiplier is larger than c. Its scale floor is therefore exactly `4 log c`. Roth uses exact height weights ([M07083:144–161](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M07083.lean#L144-L161)), and its multipliers use only x and y. Hence for the two concrete layouts

    U = 4 max(log c, log x, log y, log max(1, |F(x,y)|)).

The Roth portion can be below its original normalization; the abc portion cannot decrease without changing its published weights.

## One cap test instead of a search over k

Let `B(k)=w761092(w257939)(a_*,4,N,k)`, the published uniform envelope. Original [M09223:20–22,38–42](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M09223.lean#L20-L42) gives the outer square and the equal choices `J₀=Q`; [M67108:6–13](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M67108.lean#L6-L13) gives the inner transformations, [M12451:6](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M12451.lean#L6) the positive power growth, and [M95433:17–19](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M95433.lean#L17-L19) the universal result using that envelope. The allowed interval for a single joint invocation of this particular selector is exactly

    max(U, B(k)·max(1,C), E/k) ≤ J ≤ kS.

The three lower bounds are coordinate/factor height, uniform/coefficient height, and avoidance height; the upper bound is the stage slack. Set

    k* = max(k_reg, ceil(U/S), ceil(sqrt(E/S))).

Then some k works **if and only if** `B(k*)·max(1,C)≤k* S`. If it works, k* is least and the whole displayed interval at k* is available. Indeed increasing k preserves the coordinate and avoidance tests past k*, but cannot rescue the remaining test: the outer square gives

    B(k)/k = 10^8 k^15 · (1 + inner(1000 k^8))²,

where the nonnegative inner factor is nondecreasing in k by the original amplified scale, height power, and explicit growth formulas at fixed a_*,4,N. In fact for k'≥k the ratio rises by at least (k'/k)^15. This is an exact test for this fixed disjoint serialization using the released uniform envelope, not a statement about every possible prime or stricter construction. It exposes why raising the cap alone can make the cutoff worse despite relaxing the stage condition.

When the interval is nonempty, the serialized null-space comparison transfers vanishing at its single output prime back to both original charts, using the depth maps on the algebra and integer Witt points; the original terminal proofs need no modification. It is a conditional synchronization criterion on the given inputs, not a claim of actual counterexample charts to either theorem, a common prime at the original published thresholds, or a reconstruction of absolute shtuka.
