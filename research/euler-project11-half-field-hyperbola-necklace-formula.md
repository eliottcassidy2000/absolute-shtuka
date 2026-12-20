# A closed hyperbola blind count for the half-degree subfield

The [binary-factor algorithm](https://github.com/eliottcassidy2000/math/blob/2b59aab56ec635f80c89287695911c83577a18b2/research/project11-hyperbola-frobenius-factor-ranks.md) computes exact observer ranks for arbitrary Frobenius parameter spans. For the subfield span F_(2^r) inside F_(2^(2r)), the count has a closed form with no row reduction. This is the kernel when the conjugates of the chosen parameter span that subfield.

For 0≤j<2r put d_j=gcd(j,r), with gcd(0,r)=r. Let e_j be the parity of j/d_j. The blind dimension on the mixed quotient is

    (1/(2r)) Σ_(j=0)^(2r−1) [ A_j^d_j − (A_j−1)^d_j ],
    A_j = 10 if e_j=0, and 4 if e_j=1.

It gives 1, 7, 52, 454, 4174 for r=1,…,5, matching the binary-factor replay.

## Pairing opposite digits

In the exclusive-bit decomposition, identify a shared block with its polynomial Q(Z) in the remaining allowed digit positions. Being blind under translations by the subfield is equivalent to being a polynomial in L(Z)=Z^(2^r)+Z. A basis before the shared-mask restriction is L(Z)^k for 0≤k<2^r. The support of L^k selects, for each set bit i of k, exactly one of positions i and i+r, independently. Supports for different k are disjoint: reducing each term's exponent modulo 2^r−1 recovers k except for the distinction between k=0 and k=2^r−1, for which the constant has empty support and the other has r selected positions.

Thus L^k fits the allowed shared positions exactly when both positions in every pair selected by k are free. It never violates the prohibition on the full shared mask for k>0: in each selected pair it uses only one position. The k=0 terms are exactly the unmixed subspace and are discarded. A basis before taking simultaneous rotations is now encoded as follows. Each opposite pair has nine unmarked states (each of its two positions is exclusive-X, exclusive-Y, or free), or one marked state (both free, used by k). At least one pair must be marked.

## Burnside count of rotation with pair swaps

Rotating all 2r positions permutes this basis. After a rotation crosses the cut of the opposite-pair indexing it can swap the two entries of an unmarked state; the marked state is unchanged. For a shift by j, its induced permutation on the r pairs has d_j cycles of length r/d_j. After one such cycle the two entries have swapped precisely when j/d_j is odd, because the actual positions have shifted by (j/d_j)r. If no swap occurs, a cycle has nine unmarked choices and one marked choice. If a swap occurs the unmarked entries must agree, leaving three unmarked choices and one marked choice. Subtract the fixed words with no marked pair and average over shifts to obtain the formula.

The conjugate-span dimension by itself does not determine the rank for arbitrary factors. This formula uses the specific two-point geometry of the subfield annihilator T^r+1. It describes finite hyperbola readouts, not a retraction or integral descent.
