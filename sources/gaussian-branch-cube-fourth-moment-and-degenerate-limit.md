# The Gaussian branch cube has a growing fourth moment and no binomial limit

Extend the [four-branch 1105 law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e3e00c0b53baeb00ebaac2bfecd2080726837b30/sources/gaussian-1105-four-branch-fourth-order-height-law.md) to d freely chosen split-prime branches plus the fixed branch at 5. Use one common Gaussian product for each choice, as in the [common 5/13 frame](https://github.com/eliottcassidy2000/absolute-shtuka/blob/117eb7f3c39afda9dbfbb8503cdf5446eb943bc0/sources/two-anchor-gaussian-two-place-branch-height-and-reserve.md). Distinct Gaussian prime pairs make the marked angles jointly Haar along every positive-step synchronous rung sequence. The limiting branch variables are therefore the median indicators of \(x+\sum_{j=1}^d \varepsilon_j y_j\), with x,y_j independent uniform turns modulo π, and all ε_j∈{±1}. This description concerns the limiting law at each fixed d; next let d grow.

Put B=2^d, let K count branches below the median, and let \(Z_d=(K-B/2)/(\sqrt{B}/2)\). Then
\[
\mathbb E Z_d=0,\qquad \mathbb E Z_d^2=1,\qquad
\mathbb E Z_d^4=1+(3/2)^d-2^{-d}.
\]
Yet \(Z_d\) **converges in probability to 0**, not to a standard normal. Even though every triple of distinct branches is independent, the normalized variance is carried by increasingly rare events.

## Why the excess is exactly the count of rectangles

Every triple of distinct cube vertices is affinely independent. Four distinct vertices fail affine independence exactly when they form a parallelogram. For an elementary proof reflect coordinates to make one vertex 0. If the other spanning vertices are a,b, inspect the coordinate types (a_i,b_i)=(1,0),(0,1),(1,1). If all three are present, the only binary points in their span are 0,a,b. If only two occur and the vectors are independent, the two corresponding forms give all four points of a parallelogram. Thus nonrectangular quadruples are jointly Haar and every rectangle contributes the same centered mixed moment 1/48 from the 1105 law.

There are \(R=2^{d-3}(3^d-2^{d+1}+1)\) such rectangles: pick two nonempty disjoint coordinate-change sets, then an initial vertex; divide by eight for the ordered edges and four possible starting corners. For an independent fair sum the fourth centered moment is \((3B^2-2B)/16\); each rectangle adds \(24/48=1/2\). Dividing by \(B^2/16\) gives the formula. The first rectangle counts are 1,12,100,720 for d=2,3,4,5.

## Why the variance does not produce a normal limit

On a circle of period one let f be the centered indicator of the median half-interval. Fourier expansion in x gives
\[
Z_d=2\sum_{k\ne0}\widehat f(k)e^{2\pi i kx}
          \prod_{j=1}^d \sqrt2\cos(2\pi k y_j).
\]
For each nonzero k the log absolute value of a factor has mean \(-\tfrac12\log2\), from the elementary log-cosine integral. Thus the product tends to zero almost surely for each fixed k under the coupling with infinitely many independent y_j. On the other hand its mean squared modulus is exactly one for every d. Orthogonality in x therefore bounds the L² norm squared of the Fourier tail \(|k|>R_0\) by \(4\sum_{|k|>R_0}|\widehat f(k)|^2\), uniformly in d. First choose a large fixed cutoff and then let d grow. The finite sum vanishes and the tail can be made arbitrarily small in probability.

This is a sharp distinction between a pairwise/triple-independent count and an actually binomial count on one marked integer-frame family. It makes no claim about the analytic distribution of zeta zeros or unrestricted shtuka descent.
