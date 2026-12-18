# Robust conditioning for nested shared-shift rounding with arbitrary grid phases

The [aligned dyadic inverse theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d77950af519cca9061e856de5c002e9e27ab6139/sources/project-zeros-dyadic-rounding-gram-exact-inverse-and-stability.md) locates a critical n^(−2) direction on a complete dyadic ladder. Independent relative grid offsets change the signs of many covariances. Nonetheless, no offsets can create a worse order of ill-conditioning, and the missing-rung criterion is uniform over offsets.

**Theorem.** Take any finite subset of dyadic widths and any offset for each width. Round the same input with a uniform common shift over one shared period, center and normalize the signed errors to variance one, and call their Gram matrix C. If L is the longest consecutive run of chosen dyadic exponents, then
```
 λ_min(C) ≥ 3/(2L+1)² .
```
For a complete n-rung ladder the sharper estimate is 3/(n+1)². Choosing aligned offsets gives a Gram minimum O(L^(−2)) on a longest run. Thus these lower bounds have the correct order, and bounded consecutive runs are precisely the uniform-conditioning criterion **over all offset choices**. Large runs need not be ill-conditioned at every choice of offsets.

## Orthogonal frequency bands, not diagonal dominance

Order the widths w₁>…>wₙ with bⱼ=wⱼ/wⱼ₊₁ positive integers at least two, and set a virtual wₙ₊₁=wₙ/2. Work in the L² space of the shift modulo w₁, and let Hⱼ consist of the nonzero Fourier frequencies divisible by w₁/wⱼ. Then Hⱼ₊₁⊂Hⱼ. Let Pⱼ project onto Hⱼ⊖Hⱼ₊₁. The normalized rounding error fᵢ has Fourier coefficients of absolute value const/|m| at its nonzero harmonics m, and arbitrary phases only change their arguments. This follows by integrating the linear sawtooth over one period. In particular, retaining just harmonics divisible by an integer d divides the squared norm by d². For i≤j,
```
 ||Pⱼ fᵢ|| = (wⱼ/wᵢ) √(1−bⱼ⁻²),
 Pⱼ fᵢ = 0 for i>j.
```
The same spectral norms apply if the common shift is added to a random input independent of the shift: conditional on that input, the argument modulo the shared period is still uniform.

For coefficient vector v, put aⱼ=|vⱼ|, and rⱼ=max(0,aⱼ−Σ_(i<j)(wⱼ/wᵢ)aᵢ). The reverse triangle inequality in each band gives
```
 ||Σᵢ vᵢ fᵢ||² ≥ Σⱼ (1−bⱼ⁻²) rⱼ² ≥ (3/4)||r||₂².
```
Define the strictly lower triangular nonnegative K by Kⱼᵢ=wⱼ/wᵢ (i<j). Since a≤r+Ka coordinatewise, a≤(I−K)⁻¹r. This inverse is explicit: the diagonal is one, and below it
```
 [(I−K)⁻¹]ⱼᵢ = 2^(j−i−1) wⱼ/wᵢ.
```
Every increasing chain from i to j contributes the same telescoping width ratio. Each intermediate index can be present or absent, giving that power of two. Therefore the Gram minimum is bounded below by 3/(4M₁M∞), where M₁ and M∞ are the maximum column and row sums of the displayed inverse. This keeps mixed ratios, not only a single integer base.

For a full dyadic ladder the off-diagonal entries are all 1/2, so M₁,M∞≤(n+1)/2. For a sparse ladder, an off-diagonal entry is half of 2^(−m), where m is the number of missing exponent slots strictly between its two endpoints. The current run contributes at most (L−1)/2 off the diagonal; the prior runs together contribute at most (L/2)Σ_(r≥1)2^(−r)=L/2. The same bound holds in the reverse direction for column sums. Hence M₁,M∞≤L+1/2. For sharpness in order, align a longest run and take a test vector confined to it, applying the aligned inverse theorem.

The same argument also handles nonconstant integer refinement ratios. If at most ℓ consecutive selected rungs can be connected using only ratios equal to two, crossing r ratios at least three loses a factor at least (2/3)^r in the inverse entry. Thus each row and column sum is at most 1+(ℓ−1)/2+(ℓ/2)Σ_(r≥1)(2/3)^r=(3ℓ+1)/2. This again gives a uniform bound exactly when maximal dyadic chain lengths stay bounded, in the worst case over phases. If every ratio is at least b≥3, the sharper geometric bound M₁,M∞≤(b−1)/(b−2) and band bound 1−b⁻² give a fixed positive lower bound.

The [actual same-object Lean step](https://github.com/eliottcassidy2000/absolute-shtuka/blob/87a62107c0c6cfb4495262427c56315785e28948/sources/project-zeros-common-shift-rounding-covariance-actual-lean-step.md) motivates testing a common shift. This calculation assumes such a shift on one shared input law. It does not construct a cross-prime comparison chart.
