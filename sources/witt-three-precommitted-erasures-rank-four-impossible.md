# Three precommitted erasures: rank four is impossible at any name count

The [cyclic trace construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1ac091359540be57489bb343df997187b6923308/sources/riemann-witt-mod-two-precommitted-erasure-cyclic-trace-construction.md) gives rank 8 over F₂ with three erased names (the trace projection on 15 names). The characteristic-polynomial obstruction only forces rank divisible by four. The possible rank-four exception is **impossible, independent of how many names are allowed**. Thus the minimum positive rank over F₂ for three erasures is exactly eight. In particular no integral precommitted rank-four bank can work either.

## The four-cycle is a forced basis

Let P be the binary projection associated with the bank. The three-erasure test says its directed support has no loops, reciprocal pairs, or directed triangles. If rank P=4, then the coefficient of degree n−4 of its characteristic polynomial is 1: the polynomial is X^(n−4)(X−1)^4. Hence a four-element principal submatrix has nonzero determinant. A determinant term must be a directed four-cycle, since all shorter cycles are absent. No chord can be present: either direction of either diagonal makes a directed triangle. Relabel its vertices 0,1,2,3 in order, and write
```
P = [ S  B ]
    [ C  D ],
```
where S has a 1 at (i,i+1) with indices modulo 4. Because S is invertible and has the full rank of P, its Schur complement is zero: D=C S^(−1) B.

## Every extra name can contribute only an opposite pair

For any outside vertex let u be its row of C (arrows to the four-cycle) and v its column of B (arrows from the cycle). If u_i=1 then v_i=v_(i+1)=0, by the reciprocal-pair and directed-triangle tests. Also the zero diagonal of D gives
```
u S^(−1) v = Σ_i u_i v_(i−1) = 0.
```
If u contains opposite positions, all v entries vanish. If u has positions i and i+1, the only remaining possible v entry is v_(i−1), which the diagonal equation also kills. Every pair of positions is opposite or consecutive (relabel the starting index in the consecutive case). Thus a nonzero outer product vu can occur only when u has a single 1, say at i. Then v_i, v_(i+1), and v_(i−1) all vanish, so v is supported at the opposite position i+2. The position (i+2,i) of vu is in the support of S², never in that of S.

Each outside vertex therefore contributes to BC only on the opposite entries of the old cycle. But the upper-left block of P²=P says BC=S+S², which also requires the four arrows of S. Contradiction. The argument does not require counting outside vertices or their arrows to one another.

This leaves the next structural questions distinct: whether integral rank eight lifts the 15-name trace example, and which larger ranks congruent to four modulo eight can survive. The proof is a finite directed-geometry obstruction for proposed precommitted banks, not a comparison extracted from the Lean source.

## General girth bound: a nonzero projection has rank at least 2g−2

The same seam proves a field-independent graph bound. Let g≥3 be the length of a shortest directed cycle in the support of an idempotent matrix of positive rank. Fix a shortest cycle and index it cyclically; it has no chord, so its principal block S is an invertible weighted shift. Use B,C,D as above and put L=D−CS^(−1)B, so rank P=g+rank L.

For each i, the (i−1,i) entry of BC must equal the nonzero (i−1,i) entry of S−S². Thus choose an outside vertex w_i with an arrow from old vertex i−1 and an arrow to old vertex i. In general an outside path j→w→k followed by the old cycle must have length at least g. Therefore the outgoing old neighbors of w_i lie in {i,i+1} and its incoming old neighbors lie in {i−2,i−1}. In particular no such outside vertex serves two different i: if it served i+1 it would require old source i too, outside the allowed pair; the outgoing-neighbor restriction rules out all other i.

On the indices w_i, the matrix CS^(−1)B has nonzero diagonal, since the arrow back to old i and the arrow out of old i−1 yield the unique diagonal product. It is supported on the cyclic offsets 0,1,2 by the two allowed neighbor pairs. The matrix D on these indices is also supported on those offsets: an arc w_i→w_j would close a cycle with the old path from j to i−1, and that cycle has length below g unless j−i is 0,1,2 modulo g. Its diagonal is zero. Hence this principal submatrix of L has nonzero diagonal and possible cyclic forward offsets 1 and 2 only. Its kernel has dimension at most two: prescribe the last two coordinates and solve the first g−2 rows backward. Thus rank L≥g−2 and rank P≥2g−2.

For g=3 the Paley rank-four projection attains equality over F₂. For g=4 the bound is rank at least six over any field with this no-short-cycle support, and the precommitted binary divisibility obstruction raises this to eight. The argument uses the orientations and the actual weighted Schur complement, not the number of orbit states.
