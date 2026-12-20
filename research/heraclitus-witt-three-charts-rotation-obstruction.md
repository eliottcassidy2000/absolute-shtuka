# Three reversible Witt charts can require more stretch than every pair

This follows the [sharp two-chart comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5dcc9eb59348d41f755e357ea55507454ef17642/research/heraclitus-witt-two-charts-sharp-common-archimedean-metric.md) and makes the failure of a pair-only archimedean bound explicit.

## Original source and what transfers

In the original Project 11 archive [M36453 lines 60–88](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M36453.lean#L60-L88), ev evaluates each variable at the indexed Witt coefficient, w317477 supplies the universal vector, w073250 is the algebra map induced by the universal sum, and D extracts one coefficient of that pullback. The map v159054 is the fixed-first-summand version. In [M44118 lines 312–356](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M44118.lean#L312-L356), w755816 writes linear coefficient extraction as a combination of ordinary partial derivatives, and w279293 recovers the vanishing of those derivatives on a single leg via the triangular diagonal. These are exact algebraic recovery statements, not common metric estimates. The reading edition was again f43740422600d2ee86e973ff98fc44bd437d142e, with no open PR. No standalone Lean build is claimed here.

At p=2, fixing the first summand to (2,0) gives the actual two-coordinate map (x,y)↦(x+2,y−2x) by the first two Witt ghost coordinates. Its linear part is T=[[1,0],[-2,1]]. Change coordinates in both input and output by U=I, U=R, U=R⁻¹, where R=[[3,−4],[4,3]]/5. These are valid changes over the 2-adic integers and preserve the fixed output Euclidean norm. The three linear parts are U⁻¹TU and their Grams are UᵀTᵀTU. Each map and inverse preserves all finite precision; the displayed affine changes passed 16,380 round trips over the rings of sizes 2,4,…,64. This is an actual length-two Witt fixture in valid local bases, not a construction of transport between primes.

## Equal-shape two-dimensional minimax

Represent a symmetric determinant-one Gram A with eigenvalues exp(±a) by
```
A = cosh(a) I + sinh(a) Q_phi,
Q_phi = [[cos phi, sin phi],[sin phi, -cos phi]].
```
Then phi is twice the angle of its major axis. Let the comparison Grams have the same a>0 but possibly different angles phi_i. The input metric G has determinant one and can be written in the same way with parameters t≥0 and psi. Since det(G⁻¹A_i)=1, its largest eigenvalue is increasing in half its trace, which is
```
cosh(a)cosh(t) − sinh(a)sinh(t)cos(phi_i−psi).
```
Let μ=max_psi min_i cos(phi_i−psi). For a given t the worst half-trace minimized over directions is the same expression with μ in place of the cosine. If μ≤0, t=0 is the unique minimizing metric and the minimum worst half-trace is cosh(a). If μ>0, elementary differentiation gives tanh(t)=μ tanh(a), and the minimum worst half-trace is sqrt(cosh(a)^2−μ^2 sinh(a)^2). A half-trace c corresponds to worst linear stretch sqrt(c+sqrt(c²−1)). In particular, if the doubled major axes are not contained in any open semicircle, the optimum is the isotropic input metric even when all individual chart metrics are anisotropic.

For the three actual Witt charts a has cosh(a)=3. Their doubled-angle directions are 0 and ±2θ after rotating the reference, with cos θ=3/5 and sin θ=4/5. They are not contained in an open semicircle. Hence the triple's optimal worst stretch is **1+√2**. For the pairs involving I the optimal half-trace is √153/5, and for the other pair it is √5233/25 (the corresponding μ² are 9/25 and 49/625). Both are strictly below 3, so every pair optimum is strictly below the triple optimum. The literal matrices need only rational coefficients, with a denominator invertible at 2. A uniform pairwise stretch bound therefore does not certify a uniform stretch bound of the same size for a three-chart family, even though all the finite-digit maps are reversible.

For contrast, any number of Grams simultaneously diagonal in a common real congruence basis have a simple exact solution: after the chosen congruence, the determinant-minimizing common upper bound has the coordinatewise maximum diagonal. For any common upper bound, each successive Schur pivot is at least that maximum diagonal coordinate, because its variational minimum dominates that for each diagonal lower bound, separately at that coordinate. The product gives the determinant lower bound, attained by the displayed diagonal. The obstruction above comes from the different axes, not just from using three constraints.
