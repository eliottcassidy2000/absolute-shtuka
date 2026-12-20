# The radial repair entropy endpoint and its logarithmic extension

[Shannon's typical-nearest-repair theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bff20f2d8231b28331bc84ece30910eac4dcb32e/research/shannon-project11-typical-nearest-repair-degree-window.md) gives the exact surviving fraction 2^(−2d_s) for every fixed slope strictly below the entropy cutoff, where d_s is the dimension of the invariant scalar Boolean tests of degree at most s. Both the endpoint and an explicit logarithmic extension follow by counting invariant tests rather than all Boolean tests.

Let rho solve 2H₂(rho/2)+rho=1 with 0<rho<1, and set A=1+log₂((2−rho)/rho). Then for any fixed c<1/(2A), the same conclusion holds with probability 1−o(1) *simultaneously* through

    s = floor(rho m + c log₂ m),

as m tends to infinity through odd degrees. Numerically rho≈0.1679465043 and 1/(2A)≈0.1124255416. More precisely the proof covers rho m + (log₂ m)/(2A) − omega(1) as an upper cutoff. This is a sufficient window for the exact fraction law, not a claimed optimal boundary.

## Exact dimensions at every cap

For any odd m, set n=2m−2. The homogeneous fixed-space rank generating polynomial (successive differences of d_s) is

    G_m(z) = (1/m) Σ_{d|m} phi(d) (1+z^d)^(2m/d)/(1+z)^2.

The formula computes integer dimensions. In one lane the Frobenius on F_(2^m), as a binary vector space, has minimal polynomial T^m−1: a relation of smaller operator degree would be a nonzero linearized polynomial in the field element of degree <2^m, vanishing at every field element. Its eigenvalues therefore consist of all m-th roots once, and removing the trace pin removes exactly the trivial eigenvalue. This is the finite-field cyclic representation in the [normal basis theorem](https://kconrad.math.uconn.edu/blurbs/galoistheory/linearchar.pdf#page=4). The homogeneous degree-j associated graded of Boolean functions is the exterior power on the binary coordinate dual because a repeated coordinate squares to lower degree. Taking invariants is exact by odd-order averaging. The characteristic-zero sum computes the integer count by lifting the labels of the m-th roots and using ordinary character orthogonality (not by interpreting a mod-two trace as a rank). A clock element of order d has m/d copies of the full d-th roots per lane, giving (1+z^d)^(2m/d) since d is odd, and one trivial root per lane must be removed. The denominator cancels in each summand. At m=5 the increments are 1,0,8,8,18,8,8,0,1, recapturing the exact quadratic rank and the 52 orbit registers. At m=7 the first increments are 1,0,12,28,75,108,138 and the total is 586.

## Endpoint estimate

Uniformly for s=rho m+O(log m), the nonidentity summands in G_m are exponentially smaller than the identity contribution up through s. To see this take t=rho/(2−rho) in (0,1). Replacing the denominator expansion by (1−z)^(-2), the sum of the first s+1 absolute coefficients of each nonidentity term is at most

    t^(−s) (1+t^d)^(2m/d)/(1−t)^2.

For d≥3, (1+t^d)^(1/d)≤(1+t^3)^(1/3)<1+t, a fixed exponential gap. The total weights phi(d) are at most m. The identity contribution is (1/m) times the cumulative binomial count on n bits, and Stirling and the bounded geometric ratio of successive terms give

    d_s = (1+o(1)) (1/m) Σ_{j≤s} binom(n,j)
        = O(m^(−3/2) 2^(n H₂(s/n))).

Shannon's proof supplies failure probability at most exp(−K 2^(m−s)/m) for each nonzero test and a fixed positive lower bound for the parity-conditioning event. There are only 2^d_s invariant tests. Write s=rho m+Delta. Taylor expansion at the entropy root gives n H₂(s/n)+s−m = A Delta+O(1) for Delta=O(log m). Consequently the ratio of the logarithm of the number of tests to the single-test failure exponent is O(m^(−1/2)2^(A Delta)), which tends to zero throughout the stated window. The union-bound event at the largest s implies the one at every smaller s. The injective moment map then gives exactly Shannon's fraction 2^(−2d_s), rather than just a lower bound on the number of degree-constrained repairs.

The result is for typical admissible palettes, invariant Boolean degree on the finite quotient, and unrestricted local majority tie choices. It says nothing about field-polynomial degree or global absolute descent.