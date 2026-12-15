# Project 11: exact normalized exchange distance and the best constant transfer

The new [WindowMoments reading chapter](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/6d68fc5188587c9aa72cacd5d23b44b8eba02b5f/RationalAbc/WindowMoments.md) derives the first two equalities of the original segment theorem and correctly notes that its third conclusion is separate. Here is an exact sharpening of that third, normalized comparison, and the unique nearest constant transfer **under the same geometric hypotheses**.

Original sources were checked against the MIT Arithmetic part 10 archive, SHA-256 `2806b4b5ab3f7917e134ec6f0e3a9e38f3cd87bc96474a455afed7efe46a40bc`.

* [M47456.w541533, lines 93–108](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M47456.lean#L93-L108) states two exact formulas and the bound η√(2L)/k for the normalized comparison with transfer 1/k. Lines 126–161 use the two pointwise profile errors and their orthogonality.
* [M52519.w893720, lines 57–70](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M52519.lean#L57-L70) permits independently chosen profiles at the same lift scale and retains their common base.
* [M08575.w893645 and w484499, lines 106–122](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M08575.lean#L106-L122) are the one-direction isometry and two-direction sum of squares. [M83176.w602950, lines 36–51](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M83176.lean#L36-L51) already gives the exact affine-profile scalar integral.

## Exact comparison, with the original transfer unchanged

Put a=ℓ(1−η/4), b=ℓ(1+η/2), L=log(b/a)>0, ν=dμ/μ on (a,b), k equal to the node count, and 0≤α≤1. Keep the source threshold `kαa≥2b`. After normalization by ka, the two interpolated profiles are `α−μ/(ka)` and `μ/(ka)` on the window. A constant repartition by β has profiles `α−β` and `β`, with 0≤β≤α. Both share the same base contribution, which cancels using the source transport/isometry also used on lines 139–146. The required level lifts exist by the segment lemma at α−β and β, since each lies in [0,1]. Thus the exact squared error is

`D(β)^2 = 2 ∫_(a,b) (μ/(ka)−β)^2 dμ/μ.`

In particular this is an exact evaluation for the *original* β=1/k, not an alternative theorem. Set r=b/a and δ=r−1. Its exact value is `2[(r²−1)/2−2δ+log r]/k²`. Bounding 1/(1+t)≤1 in the rescaled integral from t=0 to δ gives `D(1/k)≤sqrt(2/3) δ^(3/2)/k`, improving the original sup bound without changing the transfer, the interpolation, or downstream bookkeeping.

## The unique optimal constant in that same family

Complete the square:
`β_*=(b−a)/(ka log(b/a))`,
`D(β)^2=D(β_*)^2+2L(β−β_*)^2`.
The numerator divided by the log is the logarithmic mean of the window endpoints. It is strictly between a and b. In particular `0<β_*<b/(ka)≤α/2`, so the optimum is actually allowed. Its squared distance is

`D(β_*)² = 2[(r²−1)/2−δ²/log r]/k².`

To get a simple uniform bound, test the midpoint constant β=(a+b)/(2ka). Since 1/μ≤1/a on the window, its exact error integral is at most `δ³/(6k²)`; the optimum is no worse. As η tends to zero, the rescaled logarithmic density tends to uniform, so `D(β_*)~[3/(8√2)]η^(3/2)/k`, exactly half the first-order coefficient of the true endpoint error. At η=1/8 and k=3, the archived envelope is about .0179092, the actual endpoint error .00791270, and the best constant error .00400226. High-precision checks across 2,400 parameter pairs verified the displayed inequalities and the squared-error identity.

The change of β does not claim a better global transfer theorem: the original proof can use β=1/k for a named normalization or integer exchange step. The exact evaluation there is safe without altering those identifications; the centered point is a separate variational statement about the released local profile plane.
