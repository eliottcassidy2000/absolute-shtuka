# The first Roth carry stays near full rank on arbitrary coset unions

The [coset-block formula](./first-roth-carry-restricted-coset-ranks.md) writes the binomial carry table on marked Cartesian unions of multiplicative cosets as a direct sum of small Fourier blocks. The following bound is stronger than the blockwise rank bound from deletions: **the sum of rank losses across all the lanes is bounded by the number of unused quotient cosets**, independent of the lane count h.

Let H≤F_p^× have order h and index g. For equal-size collections of k powered row and column cosets, let U and V be their images in the g-element subgroup of h-th powers, with the U side scaled by the carry ratio α^h. Let s=|U∩V|. Then the carry rank is at least
```
kh − (g−2k+s)  =  kh − (g−|U∪V|).
```
In particular if the scaled row cosets and column cosets together cover the quotient, the entire restricted table has full rank. For unequal sizes take any square subset of size k equal to the smaller size. Selecting it to maximize the union gives the best bound of this form. The small-index hypothesis is not needed for the inequality; fixed g gives the useful bounded defect as p grows.

## One polynomial accounts for every lost Fourier direction

Up to invertible row and column scalars, the i-th Fourier block (1≤i≤h) is the value at x=i of the rational k×k matrix
```
B(x)_(a,b) = Σ_(0≤t<g) (a/b)^t / (x+th),     a∈U, b∈V.
```
All these evaluation points avoid the poles, as 1≤i+th≤p−1. The residues at the distinct poles are rank-one matrices. Expanding the determinant by Cauchy–Binet in the character factorization shows that D(x)det B(x) is a polynomial, where D=∏_(0≤t<g)(x+th). Only products of k *distinct* poles can occur; a denominator raised to k is unnecessary.

To find the exact degree of this polynomial, examine x→∞. Each common coset gives a matched entry g/x+O(x^−2). At a≠b the x^−1 term vanishes and
```
B(x)_(a,b) = gh·b/(b−a)·x^−2 + O(x^−3).
```
This follows from differentiating the g-term geometric sum at a/b≠1. Pivot off the s matched entries. The correction to the remaining disjoint block is O(x^−3), so its leading matrix is the Cauchy matrix 1/(b−a) over the disjoint remaining a,b sets, times nonzero column scalars. That matrix is invertible (the Cauchy determinant, or the root bound after clearing the distinct poles of a linear combination). Since gh=p−1 is nonzero, det B has exact leading exponent x^−(2k−s). Thus D det B is nonzero of exact degree g−2k+s.

At x=i, if the rank drops by d_i, fixed invertible row operations can make d_i rows vanish at x=i, so the order of the determinant zero is at least d_i. Summing over the distinct lane values gives total defect at most the polynomial degree. This proves the bound and gives an explicit polynomial whose roots identify all potentially deficient lanes. It does not replace the actual rank computation within a singular lane.

## Checks and source boundary

Tested 39,491 equal-size restrictions for primes through 43 and quotient index through 8 by computing all block ranks; 5,894 attained the bound. The single-coset cases recover the expected rough bounds: defect ≤g−1 for a matched coset, ≤g−2 for distinct ones. The [index-two exact law](./first-roth-carry-restricted-coset-ranks.md) supplies the sharper center and congruence condition for the matched case.

This counts separability of the varying intercept on Cartesian coset cuts. The [axis-factor obstruction](./roth-head-obstruction-including-axis-factors.md) asks instead whether the head-only space can give the marked terminal evaluation. The [weighted staircase translation](https://github.com/eliottcassidy2000/translations/blob/main/absolute-shtuka/weighted-elimination-marked-staircase.md) and [absolute-shtuka problem card](https://github.com/eliottcassidy2000/each-problem/blob/main/absolute-shtuka/README.md) require preserving the actual mark and layout before applying a rank count. The next check is whether the selected X-table uses an actual non-Cartesian pairing; mere restriction to a fixed-index coset union cannot produce bounded rank as p grows when the smaller side is nonempty. The [numerology index](https://github.com/eliottcassidy2000/numerology/blob/main/3/README.md) is an independent catalog, not a reason for this Cauchy bound.
