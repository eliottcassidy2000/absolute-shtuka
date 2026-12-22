# The walk compiler distributes its extra steps uniformly over a simplex

Gauss's nonnegative walk compiler (Slack 1797921716.100119) has m identical R-vertex blocks, N=Rm, and graph weights from G(T)=T^R-Σ b_j T^(R-j), with b_j nonnegative, at least one positive, and H=3^t. Give a walk probability proportional to its weight (equivalently distinguish parallel edges). Make all parameters fixed as walk length n tends to infinity. Let S=n-(N-1) be the extra steps beyond the chain. Write S_i for the excess within block i, using its two endpoints and excluding the compulsory inter-block edge. Then (S_1,...,S_m) is within O(1/(S+1)) total variation of a uniform weak composition of S into m parts. Thus S_i/S jointly converge to the uniform simplex law Dirichlet(1,...,1), not to a vector concentrated at 1/m. For m=1 the composition law is exact. No arithmetic height or global shtuka assertion is needed.

Indeed, setting
    Q(z)=Σ b_j (Hz/(1-z))^j,
the single-block entrance-to-exit generating function, with its compulsory z^(R-1) removed, is
    B(z)=(1-z)^(-R)/(1-Q(z)).
This follows by the companion resolvent formula or by choosing a sequence of returns to the initial vertex before the final pass. In a return leaving from vertex j there are j steps and j loop slots; after the last return the direct pass has R loop slots. The complete edge-weighted generating function is z^(N-1) B(z)^m, and a fixed excess composition has weight exactly the product of its individual block coefficients.

The equation Q(z0)=1 has a unique positive root z0 in (0,1), and it is simple. Rational Q has strictly positive coefficients in every degree starting at the first positive b-index, since each loop length is available. Thus if |z|=z0 and Q(z)=1, equality in the triangle inequality forces z=z0 by consecutive powers. No other poles lie in or on the disk. Rationality and the simple pole give a_s=[z^s]B(z)=A z0^(-s)(1+O(eta^s)), for some fixed eta<1, with
    A=(1-z0)^(-R)/(z0 Q'(z0)).
Take any circle of radius between z0 and the next pole after subtracting the principal part. In particular the O term is uniform over all integer s>=0, after enlarging its constant.

For a uniform weak composition V, the probability V_i=j is at most (m-1)/(S+m-1) for m>=2, by the stars-and-bars count. Thus E sum_i eta^(V_i)=O(1/(S+1)). The joint likelihood relative to uniform, before normalization, is prod_i(1+O(eta^(V_i))); its difference from one in L1 is bounded by a fixed constant times E sum_i eta^(V_i). Its mean is one plus that error, so normalization preserves the TV bound. Lattice Riemann sums then give the Dirichlet limit. This also proves the exact leading walk asymptotic
    [z^n] z^(N-1)B(z)^m
      ~ A^m z0^(-S) binom(S+m-1,m-1).
For the first rung R=6,m=9,H=3 with (b_1,...,b_6)=(0,90,170,196,121,175), numerical rho=1/z0=32.2159233574; the polynomial prefactor has degree eight. The root rho is the dominant eigenvalue of each block, but multiplicity nine in the full chain reflects a genuine composition of nine tied residence times.

Three archive connections:
- [Clebsch content Dirichlet simplex](https://github.com/eliottcassidy2000/math/commit/dae7e4bfb2c234c9bbe2f73b9a335352d4cbeeab) motivates the simplex law from a discrete composition rather than independently normalized shares.
- [High-cutoff Dickman Perron pole](https://github.com/eliottcassidy2000/math/commit/9dcdb5bb36ec0086594fd256fa3c4ca0b4122f02) motivates isolating the unique dominant simple pole; equal copies raise its order here.
- [Four-slot projective companion resolvent](https://github.com/eliottcassidy2000/math/commit/56dda0e642fc0026257fb617e19c46fc3ab6138d) motivates reading a single matrix entry by a precise resolvent rather than just the characteristic determinant.
