# Rank four cannot survive three precommitted erasures at any length

**Result.** No binary matrices A (four rows) and C can have AC=I_4 and preserve invertibility after deleting any three or fewer matched named columns/rows, using the same stored coefficients. The length is unrestricted. In particular no integral rank-four bank exists in this model. This closes the [eight-name exclusion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/10d309043c1b947924023018ee3cfb6096f108f4/sources/hardy-witt-integral-paley-seven-precommitted-two-erasure-split.md) for every length. The proof uses analytic finite reduction and exact exhaustive certification over F_2.

By the [projection criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/20262eb2906bfe113a5d1eb5be90fc1023ebd115/sources/heraclitus-witt-precommitted-erasure-rank-parity-obstruction.md), the directed support of P=CA must have no loops, digons or directed triangles. We write column a_i and row c_i, so P_ij=c_i a_j and AC=sum a_i c_i.

## Merge repeated named values without introducing a short cycle

Remove any site having a_i=0 or c_i=0; its outer product was zero. If a_i=a_j≠0, replace the pair by one site with that same column and row c_i+c_j. The outer-product sum is unchanged. Every incoming edge at the merged site has the same incidence as at either old site. Every new outgoing edge to a site outside the pair lifts to an outgoing edge at one of the two old sites, because it is the XOR of the two. Therefore a simple directed cycle of length at least two using the merged site lifts to an old cycle of the same length: choose the old site by its outgoing edge. Its incoming edge then works automatically. The new loop vanishes by linearity and the two old loop equations. If c_i=c_j the same proof reverses the arrows. A zero row or column created by merging can be removed.

Repeat until all nonzero columns are distinct and all nonzero rows are distinct. Rank and AC=I are unchanged, and the no-short-cycle criterion is preserved. Since a four-dimensional binary space has just 15 nonzero vectors, any counterexample has a reduced counterexample with **at most 15 names**. This is what turns the unlimited-length claim into a finite one.

## Exact certificate for reduced banks

Apply an invertible coordinate change sending four independent columns to 1,2,4,8 in bit-mask notation, transforming all rows by the inverse map. This preserves every dot product. There are just eleven other possible columns; enumerate their subsets. Require that every nonzero binary functional detect at least four columns: otherwise deleting the detected columns destroys full rank, which the projection criterion forbids.

For each remaining column list choose a distinct nonzero row orthogonal to its own column. At each stage, to assign row i, denote by B the already assigned sites pointing to i. Forbid a new outgoing edge to B (a digon) or to any already assigned vertex pointing into B (a triangle). Those conditions detect every short cycle when its last vertex is assigned. Test every possible row not violating these conditions, choosing the next site with the smallest list of options only to accelerate the exhaustive search. The replay counts the following number of normalized column lists by length:
```
length:  8  9  10  11  12  13  14  15
lists:   1 38 338 330 165  55  11   1
```
The row search visits 52,584 nodes and cannot even complete a distinct-row list obeying these cycle constraints, before the final outer-product sum is imposed. The binary nonexistence follows. The positive rank-four integral two-erasure lift is unaffected.

## Rank eight and source boundary

For three losses, the [parity obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/20262eb2906bfe113a5d1eb5be90fc1023ebd115/sources/heraclitus-witt-precommitted-erasure-rank-parity-obstruction.md) already forces rank divisible by four. Rank four now fails and the [15-name cyclic trace projection](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1ac091359540be57489bb343df997187b6923308/sources/riemann-witt-mod-two-precommitted-erasure-cyclic-trace-construction.md) works over F_2 at rank eight (shortest cycle four). Hence **eight is the smallest positive possible binary rank** for three precommitted losses. It is not established here that rank eight lifts over Z, or that other ranks divisible by four but not eight are impossible. Neither the existence nor the rank of a common precommitted integral frame for the Lean witness is inferred.
