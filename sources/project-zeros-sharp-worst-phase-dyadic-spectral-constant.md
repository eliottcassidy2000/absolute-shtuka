# The worst phase choice has a quarter of the aligned dyadic spectral constant

For n consecutive dyadic widths rounded with one uniform common shift, let λ(n) be the infimum of the least eigenvalue of the normalized error Gram matrix over all offsets. Then
```
 λ(n) ~ 3π²/(4n²).
```
The [aligned value](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d77950af519cca9061e856de5c002e9e27ab6139/sources/project-zeros-dyadic-rounding-gram-exact-inverse-and-stability.md) is asymptotic to 3π²/n². A **single half-step at the finest grid** already attains the smaller constant. In fact, among all phase patterns using only zero and half-step marks, it minimizes the least eigenvalue at every n≥2. The coarsest mark is invisible.

## Universal lower bound

The [phase-uniform Fourier argument](https://github.com/eliottcassidy2000/absolute-shtuka/blob/14c0237c64a6f981c3e2b2e3ee3a0d713116d023/sources/project-zeros-arbitrary-phase-dyadic-gram-robust-conditioning.md) gives a bound 3/[4||(I−K)⁻¹||²], where the inverse has diagonal one and all lower entries 1/2. Write it as (I+S)/2 with S the unit lower-triangular cumulative sum (all on-or-below-diagonal entries one). The smallest singular value of S⁻¹ is 2 sin(π/(4n+2)): S⁻¹ is the first difference with the left endpoint pinned, and its squared singular values arise from the path with the left pin and a free right endpoint. For the smallest mode the recurrence has a sine solution sin(jθ), left ghost value zero and right ghost relation x_(n+1)=x_n; thus θ=π/(2n+1). It follows that
```
 λ(n) ≥ 3/[1+1/(2 sin(π/(4n+2)))]² ~ 3π²/(4n²).
```

## One half-step meets the leading bound

Now order the widths finest first. In the [adjacent-difference formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/362b46d428c866c49ad4384e53e2f0fc55490357/sources/project-zeros-half-step-dyadic-stability-exact-blocks.md), define (B e)₁=e₁ and (B e)ⱼ=eⱼ−eⱼ₋₁/2. The finest half-step cuts G=BCBᵀ into a singleton and a block of length m=n−1 with free left and pinned right ends, scaled by 3/4. Its least eigenvalue is (3/4)[2−2 cos(π/(2n−1))]. Take y equal to its first mode and zero on the singleton. The Rayleigh quotient for C, expressed in y, is yᵀG y / ||Bᵀ y||². Since ||B⁻¹||≤2, this is at most four times that block eigenvalue, or
```
 3[2−2 cos(π/(2n−1))] ~ 3π²/(4n²).
```
Together the two explicit bounds determine the sharp leading constant for arbitrary phases. In particular the aligned Robin constant for omitted widths should not be used as a universally valid phase bound.

## Exact worst pattern among half-step options

For a test λ>0, C−λI is positive definite iff G−λBBᵀ is. In the tridiagonal latter matrix the first pivot is 1−λ. Given the previous positive pivot z, the next pivot is one of
```
 unshifted: A(z) = 3/2−5λ/4 − (3/4−λ/2)²/z,
 half-step: H(z) = 3/4−5λ/4 − (λ/2)²/z.
```
These formulae follow from the diagonal 5/4 and adjacent −1/2 of BBᵀ, and the two possibilities in the adjacent-difference formula. Each map is increasing for z>0. Therefore to test whether **all** patterns are positive definite, one may take the smaller pivot at each step; if that pivot is nonpositive then an actual prefix pattern fails, and otherwise it lower-bounds every corresponding prefix pivot.

For 0<λ<3/4 their difference is
```
 A(z)−H(z) = (3/4)[1−(3/4−λ)/z].
```
Thus the first decision always selects the half-step (since 1−λ>3/4−λ), and its new pivot is less than 3/4−λ. From there the unshifted option always wins: A is increasing and A(3/4−λ)<3/4−λ, as is seen by multiplying the difference by 3/4−λ to get −3λ/16. Consequently the greedy smallest-pivot path is exactly the finest half-step followed by zeros, up to first failure. Its eigenvalue is at most 1/2 for n≥2 by the two-row principal submatrix with covariance +1/2, so the restriction λ<3/4 covers the entire comparison. This proves minimization over the half-step class without asserting that those same marks are the exact arbitrary-phase minimizer at finite n.

All statements concern a prescribed shared scalar shift and do not identify such a chart between actual arithmetic prime comparisons.
