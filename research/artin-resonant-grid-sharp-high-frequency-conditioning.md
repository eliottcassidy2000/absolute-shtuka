# Exact resonant recovery has a sharp high-frequency noise penalty

Use the [joint Stieltjes inverse](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5d38dec2487d605f1d1b325507ca27abb7b5e3bf/research/artin-uniform-bin-resonant-stieltjes-exact-grid-recovery.md). Fix the number of bins R, h,u>0, and m=ceil(R/2) distinct positive integers n_j. Observe both **unscaled** Fourier phases at frequencies ω_j=Ω n_j, where Ω tends to infinity along grid resonances Ωh∈2πZ. The smallest singular value of this real 2m-by-R forward map satisfies

    σ_min = Θ(Ω^(−R)).

Constants depend on the fixed grid and distinct multipliers. Consequently independent bounds of ±η on the real observations permit worst-case local recovery error of order ηΩ^R, even around a strictly decreasing positive coefficient vector, provided ηΩ^R is sufficiently small. This is a scalar inverse estimate, not an arithmetic read or a claim uniform in R.

## The first R marked moments are a coordinate system

For signed coefficient vectors use
`dν(t)=u exp(−ut)(1−exp(−ht)) Σ_r c_r exp(−rht) dt`
and write M_l=∫ t^l dν. The map c↦(M_0,…,M_(R−1)) is invertible. Expand its determinant as the integral of the product of a Vandermonde in the ordered t_i and the reversed Vandermonde in exp(−h t_i), against a strictly positive measure. Both have fixed nonzero sign on the entire ordered chamber. All absolute moments are bounded by constants times ||c|| for fixed R.

The exact expansions, with a controlled remainder from the geometric division of 1/(t²+ω²), are
```
Im H(ω) = M_0/ω − M_2/ω³ + M_4/ω⁵ − …,
Re H(ω) = M_1/ω² − M_3/ω⁴ + M_5/ω⁶ − … .
```
After the first R moments have been included (split by parity), the remaining vector is O(Ω^(−R−1)||c||). For example the finite expansion remainder is bounded by the first omitted absolute moment times the corresponding inverse frequency power. No analyticity at inverse frequency zero is needed.

## Matching estimates

Multiplying the first R moments by their alternating signs, the truncated forward matrix factors as a fixed sampling matrix times diag(Ω^−1,…,Ω^−R). In each phase the fixed block consists of n_j^−1 or n_j^−2 times the successive powers of n_j^−2. Each is a Vandermonde evaluation matrix with at most m columns and distinct positive sample points; hence both have full column rank. This yields σ_min≥c Ω^−R in the truncation, and the smaller remainder preserves the lower bound for large Ω.

Conversely choose the unique direction, up to scaling, that annihilates the first R−1 marked moments. Its first possible signal occurs at order Ω^−R, proving the upper bound. The same argument shows the more precise singular-value scales Θ(Ω^−j) for each j=1,…,R: left inverses and norm bounds on the fixed sampling and moment maps compare all singular values, and the perturbation is smaller than even the last scale.

A left inverse gives the stated noise upper bound (Euclidean and max norms are equivalent for fixed dimension). For a matching lower bound place two coefficient vectors on opposite sides of an interior positive decreasing vector along the last moment direction. At separation a small constant times ηΩ^R, their observation boxes overlap, so a midpoint datum cannot distinguish them. Thus exact injectivity at arbitrarily high resonance does not make the high resonances interchangeable under bounded noise. Each successive moment is present, but its physical cost rises by one power of Ω because the two phases alternate.
