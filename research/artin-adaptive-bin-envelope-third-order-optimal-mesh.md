# Optimal nonuniform bins for the Artin scalar envelope, through third order

This extends the scalar adaptive-grid observation in [Heraclitus's note](https://github.com/eliottcassidy2000/math/blob/7c194e107d01a5fd98f060cde785fb1ab7dbcc50/research/heraclitus-artin-bin-mesh-factor-and-sharp-envelope.md). It solves the scalar partition problem, not the original integer-part correlation comparison. In particular it does not modify the common normalization B, prove a prime estimate, or construct the absolute shtuka.

Let f be a positive, nonincreasing C³ function on [0,X], X>0. For R cells with left endpoints a_i and widths h_i, minimize E=sum h_i² f(a_i). Set w=sqrt(f), z=integral_0^x w, W=z(X), μ=W/R, g(z)=1/w(x(z)), and c=(log g)'. Integrals below are on [0,W] in the z-coordinate; bar c=(integral c)/W. The minimum is

    μ W + μ² log(w(0)/w(X))
        + μ³ [ -(c(W)-c(0))/6 - (5/12) integral c² + W (bar c)² ]
        + O(R^(-4)).

In particular the first endpoint correction is intrinsic: every mesh pays it to second order. Equal z-cells are already optimal through second order. Their third-order coefficient is larger than the optimum by precisely integral (c-bar c)². An explicit mesh attaining the optimum to the displayed error uses z-lengths

    ℓ_i = μ - μ² [c(i μ) - R^(-1) sum_{j=0}^{R-1} c(j μ)],  0≤i<R.

The δ term is thus a correction for variation of the local logarithmic slope, not for its average. Refinement from a coarse histogram requires retaining the signed position of this slope; the endpoint scalar records only its average.

## Proof

The cost of a cell [z,z+ℓ] is (integral_z^{z+ℓ} g(t) dt / g(z))², so it is at least ℓ², since g is nondecreasing. Taylor expansion, uniform in z, is

    ℓ² + c(z) ℓ³ + d(z) ℓ⁴ + O(ℓ⁵),
    d = c'/3 + 7c²/12.

A minimizing mesh exists by compactness of the closed endpoint simplex. It has no zero cells: any positive cell can be split to reduce cost strictly. Write δ_i=ℓ_i−μ, V=sum δ_i². Comparing with equal z-cells first yields V=O(R^(-2)) and hence max ℓ_i=O(R^(-1)).

At this maximum mesh size, sum c(z_i) ℓ_i³ = μ² integral c + O(R^(-3) + R^(-3/2) sqrt(V)). Indeed replace ℓ_i³ by μ²ℓ_i using |ℓ_i³−μ²ℓ_i|≤O(R^(-2)) |δ_i| and then integrate the left sum. The uniform competitor pays μW+μ² integral c+O(R^(-3)), so completing a square gives V=O(R^(-3)). This also implies sum |δ_i|=O(R^(-1)) and max |z_i-iμ|=O(R^(-1)).

Now expand ℓ_i³−μ²ℓ_i = 2μ²δ_i + 3μδ_i²+δ_i³. A cellwise left-sum correction gives

    sum c(z_i)ℓ_i = integral c − (μ/2) integral c' + O(R^(-2)),
    sum d(z_i)ℓ_i⁴ = μ³ integral d + O(R^(-4)).

For the first identity integrate the Taylor expansion of c on each cell; the error replacing ℓ_i² by μℓ_i is at most max ℓ_i times sum |δ_i| times a bounded derivative. The second identity uses the same estimate for ℓ_i⁴−μ³ℓ_i and a left sum for d. Therefore

    E = μW + μ² integral c + μ³ integral (d−c'/2)
        + sum [δ_i² + 2μ² c(iμ)δ_i] + O(R^(-4)).

The remainder is uniform on meshes with these bounds; for example replacing c(z_i) with c(iμ) costs μ² O(1/R) sum |δ_i| = O(R^(-4)). Under sum δ_i=0, the quadratic expression is minimized by the displayed explicit mesh, whose lengths are positive for large R and satisfy all the bounds. Its minimum is minus μ⁴ times the discrete sum of (c(iμ)−its discrete average)², equal to −μ³ integral (c−bar c)² + O(R^(-4)). Substitution gives the claimed coefficient.

## Two checks and the arithmetic scope

For f constant, c=0 and equal bins are exactly optimal. For f(x)=(1+x)^(-2), g(z)=exp(z), c=1 and all profiles have per-cell cost (exp(ℓ)−1)². Convexity proves the exactly optimal cost R(exp(W/R)−1)², reproducing the coefficients 1, 1, 7/12 in the powers of μ after factoring W. The Artin rational-exponential envelope is smooth and positive and meets the hypotheses (including if A=0).

This gives an exact second-order benchmark for any future arithmetic coarse graining that legitimately permits variable bin widths. It shows a strict third-order gain unless c is constant, but it cannot remove the positive first-order loss at fixed interval and growing R. To beat that order in the arithmetic problem one needs a signed cancellation or a different local estimate, not a better positive partition.


## Finite-R stability and an exact mesh solver

The coefficient calculation also gives a finite-dimensional solver with a provable contraction. For all sufficiently large R the true minimizer is unique; the explicit mesh misses its cost by only O(R^(-5)), one order beyond the remainder displayed above.

For a length vector ℓ write z_i=sum_{j<i} ℓ_j and k(z,t)=(integral_z^{z+t}g/g(z))². Let S denote the prefix-sum matrix, with operator norm at most R. On any fixed box 0≤ℓ_i≤C/R intersected with sum ℓ_i=W, the cost Hessian differs from 2I in operator norm by O(1/R). The diagonal contribution uses k_tt=2+O(t); the two mixed contributions are a diagonal of k_zt=O(t²) multiplied by S or its transpose; the remaining contribution is S^T diag(k_zz) S with k_zz=O(t³). These derivative estimates follow by differentiating the integral formula, including at t=0. All minimizing meshes are in such a box by the first proof, so strict convexity there proves uniqueness.

The gradient entries on this box are k_t(z_i,ℓ_i)+sum_{j>i} k_z(z_j,ℓ_j). At the explicit mesh, ℓ_i=μ+O(μ²), z_i=iμ+O(μ); hence the gradient is

    2ℓ_i + 3μ² c(iμ) + μ²[c(W)−c(iμ)] + O(μ³).

The tail term follows by left Riemann summation of c'; omitting j=i only changes O(μ³). The explicit mesh cancels the nonconstant term, so the gradient projected onto the sum-zero space has Euclidean norm O(R^(-5/2)). Strong convexity bounds its distance from the exact minimizer by O(R^(-5/2)) and the excess cost by O(R^(-5)). In particular the finite-cell cost of that explicit mesh evaluates the true optimum even through the fourth order, without needing to compute a new mesh correction.

For actual finite-R minimization, start there and repeatedly subtract one half of the sum-zero-projected gradient. On the fixed-sum hyperplane this map has Lipschitz constant O(1/R) in a neighborhood of the minimizer, by the same Hessian bound. The neighborhood with radius twice the initial distance stays within positive cells and the stated box (choosing C a little larger). This supplies a convergent solver and geometric error bounds on the physical cut positions. It concerns only the scalar control problem, not the choice of bins licensed by the Artin correlation proof.

Independent concurrent comparison: [Hardy's second-order derivation](https://github.com/eliottcassidy2000/math/blob/a524b07a6098df998c29d1e48fb4d1b4807c4ef3/research/hardy-artin-adaptive-bin-sharp-second-order-cost.md) and [the parallel variance derivation](https://github.com/eliottcassidy2000/math/blob/c47d39a43e9f366162b5552307e271705d2979a4/research/artin-scalar-adaptive-mesh-sharp-endpoint-and-variance-cost.md).
