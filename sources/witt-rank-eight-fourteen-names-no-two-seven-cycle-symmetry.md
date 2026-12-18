# Fourteen names cannot realize three fixed erasures with two seven-cycle orbits

The binary rank-eight problem has a [14-name floor](https://github.com/eliottcassidy2000/math/blob/3966dc5defa4e56df93736a5ae9324964098a2d8/research/ramanujan-witt-rank-eight-three-erasure-fourteen-name-floor.md) and a 15-name trace solution. A natural two-Paley-shore construction at 14 is impossible: **a rank-eight binary idempotent with no support cycles of length at most three cannot commute with a permutation consisting of two seven-cycles.** This excludes that particular symmetry, not arbitrary 14-name banks.

## The trivial character forces an odd internal support on each shore

Label each orbit by Z/7 and let S be its shift. Commuting with the simultaneous shift means the projection is a 2-by-2 matrix over the commutative ring R=F₂[S]/(S⁷−1). Over F₂ the factors of S⁷−1 have degrees 1,3,3: the six nontrivial seventh roots fall into the two Frobenius orbits of length three. Let the ranks of the three resulting 2-by-2 idempotent blocks be a,b,c. On the original binary space,
```
8 = a+3b+3c,      0≤a,b,c≤2.
```
Thus a=2 and the block at S=1 is the identity. In particular each diagonal polynomial has an odd number of nonzero coefficients.

An internal diagonal block has zero constant coefficient (no loops) and contains at most one of every pair of opposite shifts (no reciprocal pairs). Its support therefore has size one or three. Size three selects one shift from every opposite pair and gives a regular seven-vertex tournament. Any tournament with no directed triangle is transitive, while a regular tournament on seven vertices cannot be transitive. Thus the support has size one on each shore. Write the two diagonal blocks as S^u,S^v with u,v≠0 modulo seven.

## Idempotency forces both shores to have the same shift, then fails

Writing the cross blocks as B,C in R, the diagonal equations and commutativity give
```
BC = S^u + S^(2u) = S^v + S^(2v).
```
Equality of the two supports implies u=v: the only alternative is v=2u and u=2v, which would give 3u=0 modulo seven. The off-diagonal equations then give
```
B = S^u B + B S^u = 0,     C = S^u C + C S^u = 0
```
in characteristic two. This contradicts the required nonzero BC. No enumeration of the cross blocks is needed.

Thus the 14-name candidate, if it exists, must break this two-shore sevenfold symmetry. The obstruction uses both the tournament on one shore and the full idempotent identities coupling the shores; checking local short cycles within each shore alone does not detect it. It is a finite precommitted-projection statement, not a claim about the common lattice of a Lean witness.
