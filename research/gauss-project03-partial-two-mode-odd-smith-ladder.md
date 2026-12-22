# Two modes in higher degree: the odd Smith ladder

**Status: proved local reconstruction.** Take two consecutive wild modes 1 and ζ (or multiply both by the same unit), where ζ has order N=p^a and v(ζ−1)=1. Let N|L and the unknown polynomials have degree ≤D. If **p>2D+1**, the full raw bank P_0(LX+r)+ζ^rP_1(LX+r), 0≤r<L, has Smith valuations

    (0 repeated D+1 times), 1,3,5,…,2D+1.

The first 2D+2 raw constant slots already attain the entire list. Even all other phases and positive-degree coefficients cannot improve it. This extends the [exact degree-one partial-fiber result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/715ac308ba7268ecf3a913a5c00b3cd4a942980a/research/gauss-project03-two-consecutive-modes-linear-degree-exact-smith.md) to higher degrees in the large-residue-characteristic regime. This is separate from the full Fourier-fiber digit budget.

## Integral Pascal elimination

Put z=ζ−1, d=D+1. Since p>D, binom(Y,k), 0≤k<d, gives an integral unimodular basis for each input polynomial. Replace the constant read at n by the n-th forward difference at zero, an integral triangular change with diagonal 1. The P_0 block becomes an identity followed by zeros. For the second block,

    Δ^n[ζ^r binom(r,k)]_(r=0) = binom(n,k) ζ^k z^(n−k)   (n≥k),

and it is zero for n<k. This follows by taking the coefficient of T^k in (ζ(1+T)−1)^n. The first d rows eliminate the first input polynomial, and each remaining constant row n≥d has second-block entries as displayed. The factors ζ^k are units and do not affect Smith valuations.

For any t distinct indices n_i≥d and t distinct column indices k_j≤d−1, each term of the t×t determinant contains exactly z^(Σn_i−Σk_j). The minimum possible exponent is t², attained by the first t remaining rows n=d,…,d+t−1 and last t columns k=d−t,…,d−1. This minimum really occurs. Put k_0=d−t. In the corresponding binomial determinant, factor n!/(n−k_0)! from row n and 1/k! from column k. The remaining columns are monic falling factorials in n−k_0 of degrees 0,…,t−1. Their determinant is the Vandermonde product in consecutive row indices, a p-adic unit. The extracted factorials are units too because the largest n here is 2D+1<p. Thus the t-th determinantal divisor has valuation exactly t², proving the odd ladder by taking successive differences.

## Positive raw slots cannot improve it

Every positive-degree raw slot has every entry divisible by L; this remains true after the integral elimination of its first-block coordinates. Since v(L)≥v(p)≥p−1≥2D+1, these rows are divisible by z to at least the largest Smith exponent already attained by the constant rows. Their entire vectors therefore lie in the integral row span of the first 2D+2 constant reads. The same determinant argument proves that any extra constant phases do not improve the list. All the necessary reads lie in 0≤r<L because L≥p>2D+1.

## Dictionary

The Pascal transform is the same triangular axis as the [divisor-board/Newton gluing work](https://github.com/eliottcassidy2000/math/blob/dc59ce64d0a5a7fb8761ef14143c9e911db70873/research/gauss-ye-zhang-polynomial-projections-smith-gluing-and-pivot-sharpness.md); here its border cost is the exact square t², not a generic rank statement. The [Ferrers routed strip](https://github.com/eliottcassidy2000/math/blob/dc700506753730d075d64299898a3339fb475138/05-knowledge/results/squaresum_ferrers_routed_zeckendorf_fork_20261209.md) suggests the extremal opposite corner, the first t rows and last t columns. The [full-fiber precision theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f5c9793170815356309c6d95f9fd9f0faa52f34a/research/gauss-project03-sharp-raw-grouped-root-precision.md) has a separate Fourier/transport obstruction because the complete packet can hide in just one residue. Neither result supplies global arithmetic descent.
