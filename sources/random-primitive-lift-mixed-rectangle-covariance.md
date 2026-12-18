# Mixed primitive-lift box noise is not spatial white noise

The [fully mixed primitive-lift count](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f5b21762b3b65b75b559b6d8ddc70668d45c9a78/sources/random-primitive-lift-fully-mixed-variance.md) has variance asymptotic to a constant times side length. Its cross-covariance for two scaled rectangles has an exact integral involving the overlaps of their residual arcs on circles. In every even dimension, disjoint boxes can have strictly positive covariance at that same scale, so a spatial white-noise covariance is ruled out despite the square-root normalization.

Let B_L=∏ I_(L,i) and C_L=∏ J_(L,i) be integer boxes, with each interval of length O(L). Work in the independent odd-prime random chart of dimension d≥2. For a box B let T(B) be the orthogonal projection of its survivor count onto Fourier characters nonzero in every coordinate. For modulus r, write e_i,f_i for the remainders of the two interval lengths modulo r, and A_i,B_i for their residual arcs in Z/rZ: the start residue and the first e_i or f_i consecutive integers. Then

    Cov(T(B_L),T(C_L))
      = δ² C Σ_(r odd squarefree) w(r) ∏_(i=1)^d (|A_i∩B_i|/r − e_i f_i/r²),

with δ, C and w as in the variance theorem. This is exact, including for negative starting offsets.

## Conductor argument

For a nonzero one-coordinate Fourier frequency modulo r, complete periods contribute zero to either sum. Orthogonality over all frequencies, then subtracting the zero term, gives the cross multiplier r|A_i∩B_i|−e_i f_i. Inclusion–exclusion for vector conductor q, followed by summing the remaining squarefree conductor multiple, is identical to the variance calculation. Each multiplier divided by r² has absolute value at most 1. When r exceeds both interval lengths in a coordinate, it is O(L/r), uniformly over starts. Thus the large-r product is O_d((L/r)^d), guaranteeing absolute summability and justifying the interchange in the exact formula.

## Limit for scaled shapes and a disjoint-box check

Suppose starts and lengths divided by L converge to fixed real starts and positive real lengths. For each x>0, reduce the limiting intervals modulo the circle of circumference x, retaining the residual arcs after deleting all complete periods. In coordinate i let their lengths be u_i(x),v_i(x), and overlap o_i(x). Then

    lim L^−1 Cov(T(B_L),T(C_L))
     = K_d ∫_0^∞ ∏_i [o_i(x)/x − u_i(x)v_i(x)/x²] dx,
    K_d=(1/2) ∏_(p odd) [(1−1/p)(1+1/p−2/p^d)].

To pass to the integral, bound the small-x region by its length and the large-x region by the integrable O(x^−d) bound. On compact positive x ranges the normalized arcs are continuous in starts and fractional lengths off finitely many length-wrap points. At a wrap point one arc changes between full and empty; either has centered overlap zero, so the kernel has the same limiting value on both sides. Equivalently, the centered residual arc agrees in L¹ across the wrap. The arithmetic weight averages from the variance theorem then give the integral. Taking identical boxes with all side lengths L recovers the one-box variance.

Now compare {1,…,L}^d with {L+1,…,2L}^d. These boxes are disjoint, and each coordinate has the same overlap expression, so for even d the integrand is nonnegative everywhere. For x>2 their residual arcs are disjoint, giving coordinate factor −1/x². The limiting cross-covariance is therefore at least

    K_d · 2^(1−2d)/(2d−1) > 0    for even d.

This does not rule out a correlated Gaussian limit; it rules out the covariance of a spatially independently scattered Gaussian model. The mechanism is periodic reuse of primitive-lift residue addresses, preserved in the genuine d-way interaction after all lower marginals have been removed. This is still the random lattice model, not a height estimate for fixed arithmetic sections.
