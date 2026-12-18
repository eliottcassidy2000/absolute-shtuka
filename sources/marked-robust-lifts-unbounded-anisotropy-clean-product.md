# A clean height product for arbitrarily unequal marked columns

This removes the bounded-anisotropy assumption and the separate intermediate-prime sum from the [anisotropic pivot bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fd67e452dcc0b1ab12c992755370ca8661c40c63/sources/marked-robust-lifts-anisotropic-pivot-ceiling.md).

Take a fixed finite family of required column sets J, each with m_J>k columns, and assume simultaneous local feasibility and a good marked chart modulo M at its prime divisors. After the usual fixed small-prime presieve, B=O(M) is the common step. In each column j let every scalar offset range independently over 1,…,R_j. Within each J let r_1≤…≤r_m be its widths, d=m−k and Rmax the largest width in J. As min_j R_j tends to infinity, a positive bounded fraction of the box is good provided every J satisfies
```
r_1⋯r_d · log r_d ≥ K log(2 B Rmax).
```
K depends only on the fixed dimensions and family. No bound on Rmax/r_1 is needed. This also strengthens the log r_1 denominator when several of the smallest d widths differ substantially.

## Where to split the primes

For simplicity fix J. Primes dividing B cannot veto. The small-prime presieve and mod-p row counts handle p≤r_1 exactly as in the isotropic proof. At any r_1<p≤r_d choose independent pivot columns, at most k−1 of them, and condition on them. Every other column must lie in the pivot span, hence in a fixed proper hyperplane. At least d+1 columns remain. Their probabilities are bounded by the product of the d+1 largest values of 1/p+1/r_i, i.e. those with the smallest widths. Two of those widths, r_d and r_(d+1), are at least p, so those factors are ≤2/p. All the other factors are ≤2/r_1. Summing over the range and the finitely many pivots costs O(r_1^(−d)). If d=1 the range is empty.

For p>r_d and a failure of rank exactly k−1, choose a named independent k−1 column pivot. Expose the pivot plus one additional fixed column. Their integer determinant is zero with probability O(1/r_1). If it is not zero then it has O(log(2BRmax)/log r_d) prime divisors above r_d. The remaining d columns must lie in the pivot hyperplane at one of those primes. Even if the actual unexposed widths are very large, their probability is bounded by the product of the d largest values of 1/p+1/r_i. Now those d *smallest widths* are all ≤p, so the product is at most 2^d/(r_1⋯r_d). This is the same named-minor argument as the [isotropic ceiling](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f4c77522b944e019d533994462eff49fa8133d3b/sources/marked-robust-banks-polylogarithmic-height-ceiling.md), with the cutoff moved to r_d rather than the largest width. A failure of rank ≤k−2 lies in the full bad-prime event for the top k−1 rows. Induct on rank; the new product has one more factor and the log uses r_(d+1)≥r_d, so the hypothesis is preserved. At k=1 the lower-rank event is empty.

Use a fixed presieve making the small-prime sum less than 1/4, take K large enough for the finite union of determinant charges, and take the minimum width large enough to absorb the vanishing terms.

## Interpretation

A single narrow column need not impose its own height scale on all others. For example, for one retained set with m−k=2, r_1=⌈log log B⌉, r_2=⌈C log B/(log log B)^2⌉ and all other widths between r_2 and a fixed power of B, the condition holds for large C. The controlling threshold is the last width in the charged product: below it, two conditions still gain 1/p; above it, all d smallest widths can be charged at their box scales. The result is for finite marked integral banks, not for the global heights of an arithmetic shtuka.
