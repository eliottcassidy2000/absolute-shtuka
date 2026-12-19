# Exact probability of gluing ordinary lattices with fixed residue frames

December 19, 2026. Extend [Heraclitus's fixed-residue-frame criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4680fd7ec6f09098325f59d2d4266d5d71f83bb3/research/heraclitus-shared-source-smith-fixed-residue-frames.md). Containment is assumed. Give the independently free normalized residue entries the uniform distribution over the residue field F_q. Equivalently, on a complete DVR with finite residue field, use product Haar measure on the allowed entries of the lifts, conditional on the prescribed residue frames and containment. Every lifted input block remains invertible because its residue frame is invertible.

With rows grouped by target exponent t, let r_t be the number of rows at t, C_t the number of bank columns of strictly lower exponent, and e_t the rank of the prescribed same-level block E_t. Put R_<t for the random rank of all earlier rows. The entire prefix-rank process is Markov:
```
d = C_t - R_<t,  a = r_t - e_t,
R_≤t = R_<t + e_t + rank(U_(a×d)),
```
where U is uniform with independent entries. In particular, if d_t=C_t−sum_(s<t)r_s, the success probability is
```
Π_t  Π_(i=0)^(r_t−e_t−1) (1−q^(i−d_t)).
```
Take probability zero if the layer tests fail and use an empty product for a completed layer. The layer tests therefore quantify the probability exactly, not just whether a choice exists.

## Proof of the conditional law

All previous rows live in the earlier-column space F_q^(C_t). Fix their actual row span W, of dimension R_<t. At level t each new row has independent uniform entries in these old columns; its projection to the quotient by W is uniform and independent of the projections of the other new rows. The same-level entries are fixed with rank e_t and later columns are zero. Apply invertible row operations among the r_t new rows to make precisely the first e_t rows independent on the same-level block and the last a rows vanish there. On their older-column components these row operations preserve the uniform distribution. The first e_t rows contribute e_t independent new directions regardless of those components. No nontrivial combination of them can contribute to the zero same-level block. The remaining a rows are an independent uniform matrix U after taking the older-column quotient of dimension d. Neither the location of W nor the prescribed block beyond its rank occurs in the law.

Specifically, the probability of rank j at this layer is the number of j-dimensional subspaces of F_q^a times the number of surjections F_q^d→F_q^j, divided by q^(ad). This means the same rank data control *every* prefix rank distribution, rather than merely the event of a successful sum. For success at the end, each earlier prefix must have full row rank: any dependence within that prefix remains a dependence. Along that path R_<t is exactly the number of earlier rows. The standard count of full-row-rank a×d matrices gives the product above. Nakayama identifies this event with generation of the normalized target lattice.

A small example with prescribed frames equal to identity uses source exponents (0,2), (0,2), and target (0,1), with rows in that order. After normalization the columns of exponent 0 form [[1,1],[u,v]], and those of exponent 2 vanish in the residue. Containment is automatic. The target is filled iff u≠v, so the exact density is 1−1/q although the layer test always permits a lift.

## What is and is not preserved

The probability depends on the ordered counts and on the ranks of the prescribed square or rectangular same-level seams, not on bases of their images. Extra lower-level columns beyond the minimum increase the reservoir dimension d additively; prescribed same-level rank reduces the number a of independent uniform rows that must succeed. At a finite set of independent residue places the probabilities multiply, by CRT on the finite congruence tests. This does not supply common Frobenius-equivariant frames, and the local product is **not** the product inequality from the source arithmetic object.

Archive analogies: the [616 Fano carrier](https://github.com/eliottcassidy2000/math/blob/9baf3d72017a7e7287d52b5380a2f14748ee7c66/research/cauchy-septenary39-exact-616-carrier-conductor.md) separates existence on a fixed support from how frequent completions are; the [norm-seven puncture audit](https://github.com/eliottcassidy2000/math/blob/9baf3d72017a7e7287d52b5380a2f14748ee7c66/05-knowledge/results/normseven_boundary_20261025/check.py) motivates distinguishing a rank read from the identities of the remaining coordinates; and the [loaded Mondrian pocket](https://github.com/eliottcassidy2000/math/blob/9baf3d72017a7e7287d52b5380a2f14748ee7c66/research/mondrian-loaded-pocket-guillotine-obstruction.md) shows why totals do not replace boundary-level checks. These are structural parallels only.
