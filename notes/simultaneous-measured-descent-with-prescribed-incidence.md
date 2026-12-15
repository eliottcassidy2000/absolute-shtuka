# Descend a finite marked incidence diagram, not just its individual objects

[Gauss's decoded equal-characteristic fixed-point result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ff271712f12e81a18ae9851edc095ab8c857461a/notes/measured-frobenius-fixed-point-descent-20261215.md) identifies the fixed measured objects with closure of the smaller-field charts. The same method retains **all named incidence maps at once**, with a constant independent of the field degree. This is a consequence of the decoded modular-lattice interface with the explicit image hypotheses below; it is not a new Lean verification, integral descent, or a construction over Spec(Z).

## Statement

Fix a finite directed diagram of named linear maps over a finite field E₀ between finitely many measured arities. In the completed geometric chart, impose for each arrow i→j the inclusion f_{ij}(W_i)≤W_j. The same map may occur in more than one relation and cycles are allowed. Assume the image maps send scalar-extension charts to charts, preserve finite joins, are monotone and Lipschitz for the modular metric, and respect the given coefficient action and base inclusions. These are exactly the properties used, so no conclusion is drawn from numerical rank preservation alone.

Every invariant tuple W satisfying these inclusions is a limit of **smaller-field chart tuples satisfying the same inclusions exactly**. Conversely every such limit is fixed and respects them. The constants for approximating a tuple depend on the finite diagram, not on the coefficient degree required for its initial approximations. Coordinate lower and upper bounds may be prescribed by descended chart objects L_i≤U_i if the upper tuple U is itself feasible; the result keeps those bounds.

For linear images whose size is measured by s(f(A))=s(A)−s(A∧ker f), the Lipschitz hypothesis has constant one. For A⊂B the size difference only shrinks, by monotonicity of the kernel term. For arbitrary A,B use f(A∧B)≤f(A)∧f(B) and apply this difference bound twice. This explains the map-level hypothesis; it is not an assumption that a lax forward-image axiom is an equality.

## Repair exact incidence first

For a tuple C define `Cl(C)_j = join_{i,P:i→j} f_P(C_i)`, including the identity path. There are finitely many distinct path matrices at each pair of arities, since all arrows have coefficients in the fixed finite field E₀. Even for a cyclic diagram one computes closure of that finite set of matrices, not an infinite process of compounding approximation error. Join preservation shows each arrow sends this tuple into the required coordinate: concatenating an arrow is just another path. The tuple is a chart tuple whenever C was one, by finite concatenation/image. If W was already feasible, Cl(W)=W. Using the metric bound for joins and images gives
`Σ_j d(Cl(C)_j,W_j) ≤ Σ_{i,j,P} Lip(f_P) d(C_i,W_i)`,
where only distinct path matrices are used. This is a finite diagram constant independent of the scalar extension. If bounds were specified, first replace C_i by (C_i∨L_i)∧U_i; this stays close to W_i and is a chart by the meet construction in the decoded interface. Its closure remains below U by feasibility of U and above L by the identity paths.

## Round jointly and descend

Feasible tuples form a closed bounded modular sublattice under coordinatewise meet and join. For meets, monotonicity gives f(A_i∧B_i)≤f(A_i)∧f(B_i); for joins use join preservation. Bounds remain closed under both. Equip it with the sum of the coordinate modular metrics and apply Gauss's greatest orbit-median proof **in this feasible sublattice**. Starting from the repaired chart tuple at distance η from invariant W, it produces a fixed feasible tuple over its extension field at distance at most 3η from W. The rounding does not select an independent gauge or median in each coordinate.

Fix that one finite extension. Approximate the fixed feasible tuple by charts, repair with Cl, and take the componentwise orbit join. The orbit join remains feasible and tends to the fixed tuple at this fixed coefficient degree. In each coordinate the embedding-matrix calculation of the source-facing note expresses the join as a smaller-field chart. Thus these descended approximants satisfy every arrow and bound *before* the limit is taken. Now send η to zero, which requires no bound on the initial extension degrees. The converse follows from closedness and continuity.

Unlike inclusion constraints, prescribed intersection equalities between three varying coordinates need not define a sublattice: even in a two-dimensional space one can have two tuples with first and second coordinates meeting trivially while their componentwise join has a nonzero meet. Thus this result keeps a diagram of image inclusions (and fixed bounds), not arbitrary exact complexes, all six functors, or separately optimized determinant targets. This is the next useful divide in checking the actual shared proof interface.

## Archive transfers

- [The depth-d ladder](https://github.com/eliottcassidy2000/math/blob/ae0d58b49f207751effc3997adcf3026ff04e11c/01-canon/theorems/THM-606-depth-d-ladder.md): keep compatible levels in the same certificate. Here there is a single closure and rounding step for the whole configuration.
- [The T5 plane decomposition](https://github.com/eliottcassidy2000/math/blob/ae0d58b49f207751effc3997adcf3026ff04e11c/01-canon/theorems/THM-968-t5-plane-pass.md): exact finite fibers do not by themselves bound a uniform limit. Here the finite path-matrix constant, independent of extension degree, is the uniform ingredient.
- [The band-limited tournament formula](https://github.com/eliottcassidy2000/math/blob/ae0d58b49f207751effc3997adcf3026ff04e11c/01-canon/theorems/THM-260-bandlimited-all-n.md): a finite map algebra bounds the effective reach of repeated operations. Here path compositions can repeat indefinitely but contribute only finitely many distinct image maps.
