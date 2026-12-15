# Minimum alphabet at an exact finite circuit entropy budget

[Erdős's circuit equality theorem](https://github.com/eliottcassidy2000/math/blob/910cb6d618d6d4d8ae57431b1ee8ff3c780da644/research/ulam-common-prefix-circuit-finite-equality-and-one-bit_20261215.md) characterizes exact entropy-bound reports by boxes of common additive-subgroup cosets, and characterizes attainment with a hard output cap. [The finite XOR example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c556bd45e3f8dd69f3c290bfa1e42d7b76477c57/sources/ulam-xor-common-prefix-finite-nonlinear-equality.md) exhibits an entropy-3 report with more than eight outputs. Here is the exact minimum alphabet when entropy rather than cardinality is fixed.

Normalize the r+1 circuit marks as X_1,…,X_r and their sum on r independent uniform vectors in F_p^N, with r≥2. Use base-p entropy. Fix integer k between 0 and rN. A report is required to attain the information value (r+1)k/r with entropy at most k, not to have at most p^k outcomes. Write r=p^v r_0 with gcd(p,r_0)=1.

**Exact feasible integer budgets:** k=0, or k≥r and r_0 divides k. At such a budget let m=floor(k/r) and θ=k/r−m. The minimum number of positive-probability report symbols is exactly
    (1−θ) p^(rm) + θ p^(r(m+1)).
For θ=0 the second term is zero, including at m=N. Over F_q with q=p^f, substitute N=fn and convert q-digit budgets to p-digits; the theorem allows general additive subgroups, not just F_q-linear ones.

Proof. Equality must use entropy exactly k. Every report symbol is a box of equal-subgroup cosets. If their subgroup has codimension j in F_p^N, the symbol has probability p^(−rj) with 0≤j≤N. Thus k/r is the mean codimension under the symbol law, and is a rational with denominator a power of p. This forces r_0|k. If a box has codimension zero, it is the entire input space, so every nonconstant equality report uses j≥1 and has k≥r.

The number of symbols is the expectation of p^(rj) under the same law (each symbol contributes its probability times its reciprocal). The polygon joining successive points (j,p^(rj)) is convex. Its Jensen inequality gives the displayed lower bound at mean m+θ, with equality exactly when supported on m,m+1 (on m only if θ=0).

To attain it, first reveal m fixed coordinates of each basis mark. The p^(rm) possible reports are equiprobable. For exactly θ p^(rm) of those contexts, refine by revealing the next coordinate of every basis mark; leave all other contexts unchanged. This is possible because the denominator of θ divides p^v and rm≥v whenever θ>0 and k≥r. Also m<N if θ>0. All fibers have the necessary box form with codimension either m or m+1. The counts of unrevealed and refined symbols attain the bound.

Examples: binary rank 2 at entropy 3 needs exactly 10 symbols, rather than the hard cap 8. Binary rank 6 at entropy 9 can reach its frontier but needs 2,080 symbols rather than 512. Over F_3 in base-3 digits, a rank-two circuit never reaches the frontier at odd integer entropy, even without a hard cap on symbols. These statements apply to a uniform finite circuit fiber, not the distribution of witnesses in a released proof.
