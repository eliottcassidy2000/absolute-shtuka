# Any integral lift of the trace bank must break vertex transitivity

In the [three-erasure binary trace bank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1ac091359540be57489bb343df997187b6923308/sources/riemann-witt-mod-two-precommitted-erasure-cyclic-trace-construction.md), the rank-eight projection has 15 names. An integral precommitted lift would be a projection Q of rank seven (the complement), all of whose principal minors of sizes one, two, and three are ±1. The following necessary conditions isolate the first integral information that cannot be inherited from the cyclic binary board.

For an arbitrary such complement Q of size n, rank n−r, every diagonal entry is ±1 and precisely r/2 of them are −1, since its trace is n−r. For n>0 a constant diagonal gives trace +n or −n. The latter is not a projection rank, and the former leaves r=0. In particular the 15-name lift must choose exactly four negative diagonal entries. It cannot be circulant, equivariant under any transitive relabeling, or transitive even after diagonal sign changes, since those changes leave the diagonal fixed.

For i≠j put ε_i=Q_ii and u_ij=Q_ij Q_ji/2. The two-name condition gives u_ij∈{0,ε_i ε_j}. Idempotence on the diagonal gives
```
Σ_(j≠i) u_ij = (ε_i−1)/2.
```
So the undirected active-pair graph has, at a positive vertex, equal numbers of positive and negative neighbors; at a negative vertex, the number of positive neighbors exceeds the number of negative neighbors by one. Summing over signs, if e_++, e_--, e_+- are its edge counts, then
```
e_+-=2 e_++,     e_+-=2 e_--+r/2.
```
For the rank-eight problem this gives e_++−e_--=2. In particular some reciprocal product has valuation exactly one, and these extra even products must already satisfy a signed degree law. This strengthens the obstruction to lifting the original zero pattern.

A three-name condition can be checked locally on each triple {i,j,k}: after extracting ε_i ε_j ε_k, its determinant is
```
1−2m + (Q_ij Q_jk Q_ki + Q_ik Q_kj Q_ji)/(ε_i ε_j ε_k),
```
where m is the number of active pairs inside the triple. Thus the signed sum of the two cycle terms must be either 2m or 2m−2. In the mod-2 girth-four model both three-cycle monomials are even. The diagonal and active-pair conditions, however, are not sufficient for lifting; the off-diagonal projection equations still need to hold over the integers. No rank-eight integral lift is claimed here.
