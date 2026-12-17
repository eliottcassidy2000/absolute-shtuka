# Two nested optimal endpoint grids recover the scalar Artin calibration

The [two-digit reconstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9894446e21337529f61f2f6372d15d58f35de730/research/artin-adaptive-mesh-fifth-order-retuning-law.md) uses limiting optimal mass lengths and differentiates the centered log-slope. There is a finite reconstruction from just two nested endpoint grids that never differentiates a noisy slope, and needs no external endpoint ratio.

Write g=dx/dz, c=(log g)', m=mean(c), k=c−m, and K(z)=∫₀ᶻk. Take the smooth positive nondecreasing scalar setup in that source, with W and the physical length X known. Assume k is nonzero. If each supplied mass endpoint for R and 2R cells has absolute error at most η, then for this fixed nonflat profile, there is a reconstruction of m with error

    O(1/R + R²η),

whenever that bound is sufficiently small. The same bound holds for uniformly reconstructing c on the coarse grid, and for g after normalizing ∫g=X. This concerns the scalar envelope only.

## Two-scale extraction

Let λ=W/R, t=iλ. Write Z_λ(t) for the exact optimal mass endpoint at this index, and use even indices in the 2R-grid to read Z_(λ/2)(t). The fifth-order solver gives the optimal endpoint expansion

    Z_λ(t) = t − λK(t) + λ²H(t) + O(λ³),
    H = Kk + Q/2,
    Q(z)=∫₀ᶻ (q−mean(q)),   q=c'/2+5c²/4.

Indeed, the inverse of the second quantile coordinate has this expansion; the solver bounds its length-vector distance from the optimizer by O(λ^(7/2)). A prefix sum costs at most √R in Euclidean norm, so the endpoint residual is O(λ³), uniformly.

For A=Z_λ(t)−t, B=Z_(λ/2)(t)−t, form

    K_hat=(A−4B)/λ,
    H_hat=2(A−2B)/λ².

Then K_hat−K=O(λ²+η/λ), H_hat−H=O(λ+η/λ²). First differences of K_hat, with one-sided differences at the two ends, recover k to O(λ+η/λ²): the true derivative has bounded first derivative and the discretization step is λ. This differentiates a primitive only once, not the recovered slope.

## Keep the calibration in a single integral pairing

Let ⟨u⟩ denote the average over [0,W]. Integrating the q formula, including its mean subtraction, gives

    2(H−Kk) = (k(z)−k(0)−z(k(W)−k(0))/W)/2
               + (5/4)∫₀ᶻ (k²−⟨k²⟩) + (5/2)m K(z).

Compute the left side and the first two terms with the recovered arrays and ordinary Riemann sums. Pair the resulting residual with K_hat, and divide by (5/2) times its squared norm (using the same quadrature). This gives the error claimed: each input error is O(λ+η/λ²), the smooth quadrature error is O(λ), and the denominator tends to (5/2)∫K²>0. No derivative of k is ever used. Integrating c then recovers log g up to its additive constant, fixed by X.

The positivity condition on ∫K² is essential. Constant c produces exactly equal mass grids at every resolution, so this read cannot recover the calibration there. The bound above is a sufficient precision guarantee, not a lower bound on all noisy procedures. The connection to the [marked-lattice atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) is the matched prefix: combine the two observations at the same quantile index before taking differences, and center the derivative term *after* integrating it so the endpoint correction is retained.
