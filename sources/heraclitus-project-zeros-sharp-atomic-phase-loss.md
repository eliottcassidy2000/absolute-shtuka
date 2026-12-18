# Project Zeros: the sharp finite-atom common-phase bound

This extends the [first-moment common phase transfer](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4d0ee04ca9a73e5a0d87b264b31f307fdbb45380/sources/heraclitus-project-zeros-mean-preserving-optimal-common-phase.md). The public [MIT archive index](https://math.mit.edu/~drew/alpoge-anon-claude/index.html) and alternate [reading edition fdcd369](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/commit/fdcd369af82144e9543786706ea52100278ceea6) were rechecked. The reading map remains unchanged; the quantitative result below is not in that guide and is not asserted to be a Lean declaration.

## Source edge checked

In the pinned original [M67548.w749305](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M67548.lean#L47-L50), the input moments and output moment are limits and the finite additive identity is w122465. The [named wrapper M12300](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M12300.lean#L55-L72) gives w931324 for the first moment and w318305 for the shift by the sum of input shifts. In contrast, w862496 there holds under changing the marked evaluation on a **fixed** family (using w172465); it does not say second moment is unchanged when we round the inputs.

## Weighted gap law

Use the common scale Q=p^e. After clipping, scaling by Q and pushing the pooled finite measure to the residue circle, merge coincident residues. Let the resulting midpoint tie points be b_i, with positive masses w_i and total W. The normalized squared input loss E(t) at phase t is the weighted sum of squared distances to the shifted integer grid. Then

    min E <= W/12 − sum_i w_i^3/(12 W^2).

The bound is optimal for every prescribed list of weights. Equality occurs exactly when the cyclic midpoint gaps satisfy b_(i+1)−b_i=(w_i+w_(i+1))/(2W), including wraparound. For m equal masses this is the uniform grid and gives W(1−1/m²)/12. Divide the whole estimate by Q² in the original scalar units; every minimizing phase still exactly conserves the pooled first moment and hence the marked output first moment.

Proof. The average of E is W/12. A single weighted squared distance is the minimum of translates of x² times its weight; hence E(t)−Wt² is concave on the real lift. At every smooth point with derivative d, E(t+h) ≤ E(t)+dh+Wh². Put h=−d/(2W), giving E(t)−min E ≥ d²/(4W). Between tie points d'=2W, so the integrals of d² telescope via d³/(6W). At b_i the jump is 2w_i downward; if the midpoint of its two derivative values is c_i, the difference of their cubes is 6c_i²w_i+2w_i³. Thus

    W/12−min E >= sum_i (w_i³+3c_i²w_i)/(12W²).

Equality in the claimed weight-only bound requires c_i=0 for every i. The derivative goes from −w_i on the right of one tie point to +w_(i+1) on the left of the next, forcing the stated gaps. Conversely place the points at those gaps (they sum to one). The periodic derivative with those jumps and slope has zero integral: the interval integrals are (w_(i+1)²−w_i²)/(4W), which telescope. It is therefore E'. The minima in successive intervals have the same value because the positive and negative legs at every tie point have the same magnitude w_i. On each entire interval E−min E=d²/(4W), proving equality.

Check: masses 1,2,3, total 6, at residues 0,1/4,2/3 have equality (successive gaps 1/4,5/12,1/3), and the sharp worst-case squared loss is 5/12. The correction depends on pooled residue masses, not on the count of separate distributions. Coalescing residues makes the cubic correction larger. Neither the improved aggregate input error nor exact output first moment supplies conservation of output second moment. This is a common-scale real-analysis lemma compatible with the checked source transport, not a change to the Frobenius scales or an absolute-shtuka construction.
