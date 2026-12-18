# Exact squared-error carry profiles by linear sweeps

The [carry-and-energy gluing formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2227de0584389423f26de35d03007a783ded2e01/sources/project-zeros-prefix-carry-energy-profile-and-sharp-gluing-gap.md) needs one least squared error per terminal carry. The [sum-of-strides algorithm](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9e8e614f701f44930413a9ccf8778db7522c4036/sources/heraclitus-project-zeros-exact-prefix-carry-height.md) prices a different height. For the squared-error objective there is an exact algorithm that visits a finite interval of integer states per row and makes only **linear** many rational arithmetic operations in the total interval lengths. It also returns an actual common prefix for every affordable carry.

## Exact state and bound

Translate the pinned base to u₀=0. Fix nested grids with representatives τ_i+m_i/q_i and unit-free positive integer weights w_i. Fix a lawful reference prefix τ matching the old phase marks, so legal integer deviations m preserve those marks just when the [prefix gates](https://github.com/eliottcassidy2000/absolute-shtuka/blob/01b00a8bd60175b4ac9947c527ab8380095f3e0f/sources/project-zeros-exact-prefix-carry-for-branched-grid-comparisons.md) hold. Let a_j=q_j/q_(j−1), W_j=Σ_(i≤j) w_i, T_j=Σ_(i≤j)w_iτ_i, and use the **exact**, not just modular, state x=F_j=q_jΣ_(i≤j)w_i m_i/q_i. At state x the actual weighted sum of the prefix is S_j=T_j+x/q_j.

For a requested squared-loss ceiling E, every potentially useful state at row j>0 lies in the finite integer interval

    |T_j + x/q_j| ≤ sqrt(E W_j (W_j−w₀)/w₀).

In fact Cauchy–Schwarz on the non-anchor atoms gives Σ w_i u_i²≥S_j²/(W_j−w₀), so the intrinsic variance is at least w₀ S_j²/[W_j(W_j−w₀)]. Variance cannot decrease when another row is added, since it is the minimum over the same real origin of an objective to which a nonnegative term is added. Thus no optimal prefix costing at most E is lost by truncating all earlier layers. For rational data the endpoint tests can use squared integer comparisons; no numerical square root is required.

## Min-plus update with a quadratic envelope

At exact state f keep just the minimum Q_(j−1)(f) of Σ w_i u_i² and a backpointer. Mean and every future phase gate depend only on f. The successor x is legal when

    W_(j−1) | a_j f,       x ≡ a_j f (mod w_j).

The new contribution to Q is

    [x − a_j f + w_j q_j τ_j]² / (w_j q_j²).

The lowest candidate gives Q_j(x); reject it if Q_j(x)−S_j²/W_j exceeds E. This is exact by induction: any feasible higher-Q predecessor with the same f has the same permitted transition and the same new term, and can never improve any later choice. Compute the terminal energy table by minimizing Q_r(x)−S_r²/W_r over the finite states in each carry class. The backpointers retain the winning *same* physical representatives. If an unrestricted table is wanted, the constructive carry witnesses give a finite initial E covering all classes.

For the fast update, split eligible predecessors into buckets by a_j f mod w_j. In each bucket, scale by w_j q_j² and subtract the common quadratic x². The candidate left from predecessor f is the line

    [2(w_j q_j τ_j−a_j f)] x
       + (w_j q_j τ_j−a_j f)² + w_j q_j² Q_(j−1)(f).

Processing f in increasing order makes slopes decrease strictly within each bucket. Maintain the lower envelope on an ordered stack: when the new intersection is no later than the previous last intersection, pop the previous last line. Each line pushes and pops at most once. Query the appropriate bucket in increasing x using its monotone intersection pointer. Comparing rational intersections by cross multiplication and retaining a deterministic winner at ties gives an exact implementation. One bucket is created only for a predecessor that passes the gate, so no work proportional to unused residues is necessary. If I_j denotes the above integer interval, the arithmetic operation count is O(1+Σ_j |I_j|), exclusive of the size of rational operands; the bound is not polynomial in the bit length of inverse widths. The method assumes no additional cap on individual strides, which would truncate line domains.

For the [two-branch example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2227de0584389423f26de35d03007a783ded2e01/sources/project-zeros-prefix-carry-energy-profile-and-sharp-gluing-gap.md), take E=1/20. The first added row retains only F₁=0. The second retains exactly F₂=−1,0, carrying the two opposite lifts with equal energy 1/24. The later branches distinguish these two equal-energy states; minimizing first over energy alone would lose one optimum.

This is an algorithm to compute the marked (L²) profile in the finite lattice model, not a way to apply separated local rounding bounds before finding a common arithmetic chart. The [actual Lean comparison](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M06609.lean#L76-L105) does not supply the finite state x used here.
