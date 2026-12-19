# Exact lift volume with prescribed residue frames

The [fixed-frame Smith criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4680fd7ec6f09098325f59d2d4266d5d71f83bb3/research/heraclitus-shared-source-smith-fixed-residue-frames.md) tells when the prescribed frames admit a lift. The same block structure gives the **exact fraction** of lifts that work, and even the full normalized residue-rank distribution.

Use that source's ordinary DVR setup and condition on containment. Over the residue field of size q, normalize by the target diagonal lattice. At level t let C_t be the number of columns strictly below t, b_t the number of rows at t, and e_t the rank of the prescribed same-level block. Put d_t=b_t−e_t. Give every independently free normalized entry a uniform residue; equivalently, choose Haar-uniform integral lifts conditional on the prescribed frame and containment.

If the preceding rows have rank R, the conditional new rank is exactly
```
R + e_t + rank(X),   X uniform d_t by (C_t−R) over F_q.
```
Start at rank zero and iterate this finite transition to obtain the distribution of the final normalized residue rank. In particular, writing B_t for the number of rows strictly below t, the fraction of lifts whose sum is the whole target is
```
prod over t of  prod over 0≤j<d_t of (1 − q^(j−(C_t−B_t))).
```
Interpret a factor as zero if C_t−B_t<d_t; a previously impossible layer already makes the global probability zero. Thus the existence inequalities are precisely the nonzero-volume thresholds. The volume is exact for every finite precision recording all the free digits, not merely a large-q approximation.

## Proof

Prior rows have no entries in columns at or above the new level, so their row span is an R-dimensional subspace of the lower-column space. Divide that space by the span. Projection of each fresh uniform lower row is still uniform in a space of dimension C_t−R, independently of all other new rows and of the actual previous span. The image of the new rows in the same-level columns has rank e_t. Take a row basis whose last d_t vectors are in the kernel of this same-level projection. A fixed invertible row basis change preserves uniformity of the lower residues. The e_t basis directions are independent by their same-level image and the last d_t directions contribute exactly the rank of the projected random matrix X. Higher columns vanish on all rows examined. This proves the conditional rank law even when the earlier rows were deficient.

Full row rank eventually requires every prefix of rows to be independent. Conditional on that through levels below t, use R=B_t. The d_t projected random rows are independent with probability equal to the displayed product, by excluding a j-dimensional span at row j+1. Nakayama identifies full normalized residue rank with filling the target lattice.

For example, use target exponents (0,1,1), two input lists (0,1,3), and identity residue frames in both. The first level is automatically full. At level 1 one direction is fixed and one is missing; the two lower columns leave exactly one direction after quotienting by the first row. The success fraction is 1−1/q. Thus identical existence tests can hide a genuine finite-field failure probability.

Exhaustively compared the transition law to 50,887 explicit free-entry completions in 491 finite field fixtures (q=2,3; up to four rows and four columns). The [marked-versus-unmarked atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/weil-foundations.md), [boundary-observer catalog](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/hardy-cross-session-index.md), and [backfill checklist](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/structural-backfill.md) suggest exactly this separation of specified residue data, fresh degrees of freedom, and the resulting observer. The result is about ordinary lattices only, not measured local defect, Frobenius gluing, or absolute shtuka existence.


## Where a random lift first fails

Assume the fixed-frame existence tests pass. At a level with d_t>0 define the spare count s_t=C_t−B_t−d_t. The probability of **first** failure at t is the product of all earlier success factors times 1−prod_(j=1)^(d_t)(1−q^(−s_t−j)). Along families with the dimensions and prescribed ranks fixed while q grows, this is q^(−s_t−1)(1+O(q^(−1))). Therefore if s is the minimum spare count over the levels still needing a choice, and K levels attain it, the total failure probability is K q^(−s−1)+O(q^(−s−2)). Conditional on failure, its first location converges to the uniform law on those K bottleneck levels. Levels with d_t=0 never fail on the full-rank prefix. This pinpoints the earliest obstruction probabilistically rather than counting arbitrary deficient minors. Compare [Gauss's independent exact rank law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/456a2547d91d24c68c3fa0b69dbc007a2882fcf1/research/gauss-fixed-residue-smith-lift-exact-layer-rank-law.md).
