# Independent noise gives a third optimal two-frequency spacing

The [Jacobi design](https://github.com/eliottcassidy2000/absolute-shtuka/blob/09a8d379f39ec8c64f7734d84f2bd534dbb3077c/research/artin-resonant-d-optimal-jacobi-design.md) maximizes determinant volume, and the [Chebyshev design](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6aa50b31f62c281d26b14cf57117411b8422796a/research/artin-resonant-robust-frequency-design-chebyshev.md) minimizes worst-case independently bounded errors. For independent centered sampling errors of equal variance, minimizing the expected squared coefficient error gives a different pair.

Use the minimally determined scalar resonant experiment with fixed paired low anchors and **two reads in the controlling high phase**, i.e. the phase carrying the largest noise exponent. Keep the other phase at any fixed separated limiting design. With Ω the lower frequency bound, the optimal asymptotic frequency pair is Ω and Ω/√x, rounded to resonances, where x is the unique root in (0,1) of

    2 x^(p+1) + (p+2)x - p = 0,

with p=1 for raw sine and p=2 for raw cosine. The ratios are approximately 1.887 for sine and 1.485 for cosine. Thus the variance-optimal spacing lies strictly between the determinant-optimal and bounded-noise-optimal spacings in both phases.

## Independence replaces the sum of absolute values by its square-sum

In the marked moment coordinates of the Chebyshev proof, the leading inverse is rank one, and its two noise weights in the controlling phase are the leading-coefficient interpolation weights. Put x_i=(Ω/ω_i)^2. The squared sum of those weights is

    (x_1^(-p) + x_2^(-p))/(x_2-x_1)^2,    0<x_1<x_2≤1.

The other observations contribute only smaller-order variance for fixed separated multipliers. For independent centered errors with common variance η², the covariance of the exact linear reconstruction is the inverse times its transpose times η²; Gaussianity is not required for this expected squared error calculation. In the unrestricted Gaussian shift model the same estimator is minimax for squared error: a centered Gaussian prior with variance tending to infinity yields the same limiting Bayes risk. No assertion of exact constrained minimaxity is needed here.

A common dilation of the nodes by a factor a multiplies the squared sum by a^(-p-2), so the larger node sits at 1. The residual function is (x^(-p)+1)/(1-x)^2. Its derivative has the sign of 2x^(p+1)+(p+2)x-p, which is strictly increasing from negative to positive. There is one minimum, and neither endpoint can compete.

This is also the asymptotic global optimum over changing controlling-phase pairs with the other phase held as stated. By the [divided-difference pivot theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3f25059187296f11aeb62822bc84463757bdc59f/research/artin-resonant-conditioning-multiscale-and-clustered-frequency-laws.md), the controlling phase's second pivot is Ω^(-p-2) x_1^(p/2)(x_2-x_1) in increasing node order. If the small node tends to zero or the gap tends to zero, the inverse operator norm exceeds the candidate scale by an unbounded factor. The expected squared error also exceeds it unboundedly because the squared Frobenius norm of the inverse dominates its squared operator norm. On the remaining compact separated configurations the inverse row asymptotic is uniform. Rounding to the fixed resonance lattice changes each limiting multiplier by o(1).

For p=1 the root is (√17-3)/4. For p=2 it solves x³+2x-1=0. This is a scalar design comparison, not an arithmetic modification.
