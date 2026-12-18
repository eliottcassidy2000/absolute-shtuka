# A precise test for when independent rounding budgets add

Take one independently marked atom at each grid width 1/q_j, where 1=q_0 and each q_j is a positive integer, with masses w_j>0. All grids must share one physical origin. This extends the [unequal-mass three-grid calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3516ce7d9fa88de2c444ad6ed0101d9ea46b928f/sources/heraclitus-project-zeros-unequal-mass-nested-grid-resonance.md) to an arbitrary number of layers. It gives an exact criterion for when the separate orthogonal budgets are simultaneously sharp, and a uniform positive saving otherwise.

Write W_j=Σ_(i≤j)w_i, β_j=w_j W_(j−1)/W_j, d_j²=β_j/q_j² and U=Σ_(j≥1)d_j²/4. The worst over marks of the minimum total squared loss is at most U. Equality holds **if and only if**

    (q_j/q_i) w_i/W_(j−1) is integral for every 1≤i<j.

If that condition fails, a shear of normalized size θ at row j gives a quantitative saving: worst loss ≤U−d_j²θ/10, with θ defined via the triangular reduction below. No assumptions on rationality of the masses are needed.

## Lean dependency and limits

The [MIT verification index](https://math.mit.edu/~drew/alpoge-anon-claude/index.html) and the alternate [reading edition fdcd369](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/commit/fdcd369af82144e9543786706ea52100278ceea6) were rechecked. In the original [M06609](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M06609.lean#L76-L105), w037161 converts bounded displacement to an L² bound; w756577 applies it to a single rounding map, while w363269 applies it to a two-sided comparison by transporting the bound to the pairing measure. The adjacent w805022 proves clipping converges in the metric using dominated convergence. None of these declarations supplies simultaneous comparison for different primes. The calculation below is an independent finite scalar statement in the squared-displacement model, not a new interpretation of any original Lean theorem or a verification of the missing absolute-shtuka definition.

## Proof

For representatives u_j on the marked affine grids, optimize out the common origin. The cost is the weighted variance. Adding the representatives in order and completing squares gives exactly

    Σ_(j≥1) β_j (u_j − (Σ_(i<j) w_i u_i)/W_(j−1))².

The identity follows by splitting the variance before and after adding one point about the two successive weighted means. Quotient out the common translation and normalize coordinates rowwise by each q_j. The grid differences form a translate of the lower unit triangular lattice T Z^d, with entry T_(j,i)=−(q_j/q_i) w_i/W_(j−1) below the diagonal, and the norm is Σ d_j² z_j². The shift u_0 by an integer can be absorbed into every other grid because q_i are integers. Independent affine marks exhaust the quotient.

Sequentially choose the integer lattice coefficient in each row to leave a residual in [−1/2,1/2]; this costs at most U. If T is integral and unit triangular, its lattice is the whole integer lattice, and taking every coordinate at its midpoint attains U.

For the converse, reduce each column by integer multiples of later columns in increasing row order, making every below-diagonal entry lie in [−1/2,1/2]. This preserves the lattice and the unit triangular shape. If the reduced matrix is identity, T was integral; otherwise take a nonzero column entry in its first nonzero row below the diagonal, say entry σ at (j,i), with θ=|σ|. Put ε=d_j²θ/10. At any target with greedy cost ≤U−ε we are done. Otherwise every greedy residual has absolute value 1/2−η with weighted deficit d_k²(η−η²)≤ε. At row i try the other of the adjacent integer coefficients; its absolute residual is 1/2+η_i, so its excess above d_i²/4 is at most 3ε, since (η_i+η_i²)/(η_i−η_i²)≤3 (with zero dealt with directly). No row between i and j changes, by choice of the first nonzero entry. At row j the original residual was within η_j≤2ε/d_j² of a midpoint. After the changed earlier coefficient and nearest-integer folding, its absolute value is at most 1/2−θ+η_j. Thus its deficit is at least d_j²(θ−η_j)/2≥d_j²θ/2−ε. Round all remaining rows greedily, with no excess there. The alternative has total cost at most U−d_j²θ/2+4ε=U−ε. This proves strictness and the stated gap.

For equal masses on a nested integer chain (q_(j−1) divides q_j), integrality is equivalent to j dividing q_j/q_(j−1) at every step j. Thus factorial refinement is enough, and minimal stepwise within that family. In the four-layer example q=(1,1,2,6), the exact worst total cost is 11/64. For q=(1,1,2,4), column 2 has first lower entry congruent to 1/3 in row 3. The worst loss is therefore at least 1/640 below its separate-budget bound. In the equal-mass three-layer case this test recovers exactly the earlier even/odd resonance criterion.
