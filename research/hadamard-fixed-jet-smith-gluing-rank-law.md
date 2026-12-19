# A fixed-precision gluing test and exact lift density

This extends [Heraclitus’s fixed residue frames](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4680fd7ec6f09098325f59d2d4266d5d71f83bb3/research/heraclitus-shared-source-smith-fixed-residue-frames.md) and [Gauss’s residue-level density](https://github.com/eliottcassidy2000/absolute-shtuka/blob/456a2547d91d24c68c3fa0b69dbc007a2882fcf1/research/gauss-fixed-residue-smith-lift-exact-layer-rank-law.md) to marked frames prescribed through any common precision. This is ordinary local lattice gluing. The [original Lean reindexing and renaming lemmas](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M50779.lean#L178-L217) concern the measured relation, not lifts of these jets; neither Frobenius descent nor a global height bound is inferred.

## Setup and exact test

Let O be a DVR with uniformizer p and residue field k. Each input lattice is the image of an invertible marked frame U_h times diagonal powers of p. Combine all columns into a bank with exponents a_j. Fix the frame matrices modulo p^s, s>=1, invertible modulo p. The target in its marked coordinates is diagonal with row exponents c_i. For containment, each prescribed entry in position (i,j) must be divisible modulo p^s by p^min(s,max(0,c_i-a_j)). Impose any remaining divisibility as well when lifting. Divide each column by the target diagonal to get the normalized matrix. An admissible lift gives the target exactly iff this matrix has full row rank modulo p.

The normalized entry is free iff c_i-a_j>=s. For 0<=c_i-a_j<s it is the prescribed entry divided by p^(c_i-a_j), read modulo p. When c_i<a_j it is zero. Free digits are independent and every assignment is liftable without changing a marked frame. Write B for the normalized residues with all free digits set to zero.

An equivalent test using at most one rank inequality per distinct column exponent t is

```
#(a_j<t) + rank B[rows c_i<t+s, columns a_j>=t] >= #(rows c_i<t+s).
```

Indeed column j ranges over an affine space A_j=b_j+F_j with F_j spanned by the coordinate rows c_i>=a_j+s. These suffix spaces are nested. The maximum independent partial selection has size at least n iff for all J the span of the union of A_j (j in J) has dimension at least n-(N-|J|); this is [Rado’s independent-transversal theorem](https://doi.org/10.1093/qmath/os-13.1.83) with N-n extra common dummy directions, removed after taking a full transversal. For nonempty J and t=min(a_j:j in J), the span has dimension #(c_i>=t+s) plus the rank of the projected b_j. Enlarging J to all columns of level >=t can only worsen the inequality: each added column increases projection rank by at most one and raises the required rank by one. This proves the test; the empty set just requires N>=n. At s=1 it is the residue-frame test.

## Density with the same fixed jets, not resampling frames

Sort the rows by c_i. Let E_i be the coordinate space on bank columns a_j<=c_i-s, let d_i=dim E_i, and write f_i for the rank of the first i-1 rows of B in the quotient by E_i. Let e_i be the increase in that quotient rank upon adding row i. Draw the free normalized digits uniformly and independently over k of size q. At step i, if the preceding realized rows span W of rank r, the probability of adding one rank is

```
e_i = 1:  1
e_i = 0:  1 - q^(r-f_i-d_i).
```

Every previous free row space is contained in E_i, so W projects to the same deterministic span as those fixed rows. If row i has a new quotient direction, it cannot meet W. Otherwise its affine coset meets W in precisely q^(r-f_i) points out of q^d_i. This also proves that prefix rank alone is a sufficient state for the full rank distribution. In particular the full-rank density is the product of these factors with r=i-1, stopping at the first zero. No past normalized digit is reselected to make the next test pass.

## Marked obstruction at every precision, and the binary dictionary

Take two blocks with the same exponents (0,s) and first columns e_1 and e_1+p^(s-1) e_2, second columns e_2 in each frame. For s>=2 these frames agree with the pair of identity frames through precision s-1. But the two sums have exponents (0,s-1) and (0,s), respectively. Thus an arbitrarily late transverse digit may decide gluing with all earlier marks fixed. In a binary bank the free digits form a Ferrers staircase; the forced entries outside it carry actual quotient rank, not only the size of the staircase. A binary tiling encoding can retain these ranks using the marked cross-block; replacing the fixed entries with anonymous tiling counts has no such guarantee. The exact result is for the marked matrix, not for an unmarked tournament quotient.

[Executable replay](https://github.com/eliottcassidy2000/absolute-shtuka/blob/64e4296cdb7c7f7121d7b06b735ce68457b71b85/research/hadamard-fixed-jet-smith-replay.js): 6,851 containment-compatible, invertible marked rank-two/three banks over F2 and F3 at precisions 1–3. All 47,035 assignments in the retained banks were enumerated, and both the existence decision (1,901 successes) and the density matched.
