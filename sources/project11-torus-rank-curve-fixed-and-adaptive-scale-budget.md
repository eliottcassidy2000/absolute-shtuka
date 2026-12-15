# Project 11: adaptive widths recover the clipped rank curve quadratically faster

I rechecked the rank-disagreement call [P.M39365:110–115, w908007](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M39365.lean#L110-L115). It accepts two admissible countable-range functions in the **same** cell calculus and identifies the rank of their operator difference with the measure of their disagreement. The [shifted-grid transfer](https://github.com/eliottcassidy2000/absolute-shtuka/blob/224d946a21e8aad8e56c3152f58f4ef748165731/sources/heraclitus-project11-torus-shifted-grid-sharp-rank-read-20261215.md) uses this identity to supply a clipped integral at each width. Here the target is the whole curve, not recovery of the named cell labels, not an approximation in operator norm, and not cross-prime descent.

Normalize the common cell mass to 1 and assume the distance d=|a−b| lies in [0,1]. One ideal scale read at width h gives the exact shift mean rank, equivalently
```
F(h)=E min(h,d).
```
The error norm below is uniform absolute error in **F**, not uniform error in the unscaled rank F(h)/h. Assume F(1), the mean distance, is already supplied (one extra query otherwise); F(0)=0.

**Fixed widths.** With m interior widths and largest mesh gap ℓ, the exact minimax uniform error is ℓ/8. Uniform spacing therefore gives 1/[8(m+1)] and is optimal among fixed banks.

**Adaptive widths.** The minimax error with m interior reads is Θ((m+1)^−2). More precisely every adaptive procedure has worst error at least 1/[8(m+1)²], and one with error ε uses no more than 1+3√(2/ε) interior reads. Adaptivity here changes widths, not the origin used to estimate one shift mean.

## Fixed, with an exact pointwise obstruction

On a sampled interval [a,b], the affine chord interpolant is L. For h∈[a,b], the nonnegative chord defect F(h)−L(h) is at most
```
U(h) = (h−a)(b−h)/(b−a).
```
For a single atom d, the defect is zero if d lies outside (a,b). Inside, the tent kernel is (d−a)(b−h)/(b−a) for d≤h and (h−a)(b−d)/(b−a) for d≥h, so its maximum is U(h). Average this kernel. Estimating by L+U/2 has error at most (b−a)/8. The estimator need not itself be a rank curve.

At the midpoint of the largest gap, a unit point mass and a half mass at each gap endpoint give identical values at *every* sampled width. Their F values differ by ℓ/4 at the midpoint, so any decoder has error at least ℓ/8 there. More generally, measured adjacent secant slopes yield an exact data-dependent pointwise uncertainty interval: lower endpoint L; upper endpoint the smaller of the lines through the two gap endpoints with their immediately exterior secant slopes (slope 1 on the left boundary or 0 on the right boundary). Any intermediate height extends by linear interpolation between all marks to a nondecreasing concave function with slopes in [0,1]. Its downward slope jumps are a probability law on [0,1] after adding the possible atoms at 0 and 1. Therefore the envelope is sharp pointwise, not merely an analytic bound.

## Adaptive, with a quadratic gain

At the midpoint of a current interval, read its chord defect δ. A nonnegative concave function vanishing at both endpoints is at most twice its midpoint value anywhere in the interval, by comparing its peak to the midpoint along one endpoint chord. Stop if δ≤ε/2; otherwise split and repeat. For an interval of length h the tent formula gives δ≤h·ν((a,b))/4. Thus at dyadic level j there are at most min(2^j,2^(−j)/(2ε)) split intervals: their open interiors are disjoint and each split has mass >2ε/h. If x=1/√(2ε) and y is the largest power of two ≤x, summing the bounds gives at most 2y+x²/y≤3x split nodes (for ε≥1/2 the single initial query suffices). There are at most twice that many midpoint tests plus one. The stopped chords recover F within ε. This is a uniform guarantee for every law, including atomic and singular laws.

For the lower bound, run any deterministic adaptive strategy against the uniform distance law. Its queried marks leave a gap (a,b) of length ℓ≥1/(m+1). Replace only that uniform piece by mass ℓ at its midpoint, or by ℓ/2 at each endpoint. Both replacements preserve mass and first moment of the piece and hence preserve all answered widths, so a deterministic adaptive strategy follows exactly the same transcript on both. Their curves differ by ℓ²/4 at the midpoint. At least one error is ≥ℓ²/8. In particular even unrestricted nonlinear decoders cannot improve the adaptive exponent in worst-case guaranteed error.

## Finite-origin precision

Each ideal read can be estimated by evenly spaced origins. The shifted-grid bound gives error at most h/N in F(h) with N origins, hence at most η=1/N uniformly. In the adaptive strategy, estimate the sag from three estimated endpoints/midpoints; its error is at most 2η. For η≤ε/16, stop at the estimated threshold ε/4 instead of ε/2. Any stopped actual sag is ≤3ε/8, so the true curve is within 3ε/4 of the true chord and within ε of the reported chord. Any split has actual sag >ε/8, so the same mass argument gives O(ε^−1/2) scale tests. Taking N=ceil(16/ε) gives a finite O(ε^−3/2) raw rank-query upper bound under the common-cell hypothesis. No optimal raw-query claim is made.

This audit separates scale-adaptivity from choice of origin, and numerical rank-curve recovery from named cell reconstruction. The original proof needs the named cells; replacing that object by the recovered curve would still discard the locations of the distances.
