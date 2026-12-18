# The unrestricted long-clock saving has a limit

Normalize the phase torus to periods one. Let H_k(d) be the infimum of the total usable time of a positive d-input clock that cancels every nonzero integer frequency with width
`W(u)=max(0,u₁,…,u_d)−min(0,u₁,…,u_d)≤k`.
Set g_k=d−H_k(d). This is the unrestricted positive-measure problem, not only the [uniform lattice-coset problem](https://github.com/eliottcassidy2000/abstract-structures/blob/fa86bc0f463036d414404633d4e70041875d3cb7/abstract-concepts/artin-skew-lattice-long-horizon-clock.md).

The asymptotic constant exists and is the upper envelope of the *finite* certificates:

    lim_(k→∞) k g_k = sup_(j≥0) (j+1) g_j.

In radians, multiply the formula by 2π (or use radian horizons throughout). For d=2, the previously archived [mixed Fourier localizer](https://github.com/eliottcassidy2000/math/blob/0e00e6ab590ad58ab5dcd6ff4405ecfd21be7e52/research/littlewood-artin-mixed-hexagon-inscribed-triangle-constant.md) makes this a finite limit even without the general bound below. The theorem settles existence, not the limit's numerical value or equality with simplex flatness.

## The covering lift

First replace phases by their least nonnegative lifts in [0,1), which cannot increase the horizon. From any base clock X at order j, form

    Y = (X+B)/m,
    B uniform on {0,…,m−1}^d independently of X.

The Fourier coefficient at u vanishes unless every coordinate of u is divisible by m. In that case it is exactly the base coefficient at u/m. Thus Y cancels through order m(j+1)−1. Its horizon is at most (d(m−1)+h)/m if the base horizon is h, so the original top-corner saving survives divided by m. These are all sheets of the torus cover, not a lattice restriction on the base clock; a rational-grid base gives another rational-grid clock.

For any fixed j and all k, taking m=ceil((k+1)/(j+1)) gives g_k≥g_j/m by approximation to the base infimum. Since k/m→j+1, the liminf is at least every (j+1)g_j. The limsup is at most their supremum just by its definition. In particular, any single finite positive clock with (j+1)g_j>Flt_s(d) would prove that the unrestricted limit beats the entire lattice class. Conversely, lattice optimality is equivalent to a finite-family inequality at *every* order, not merely a bound on a chosen asymptotic construction.

## An elementary finite upper bound in every fixed dimension

Take n=floor((k−1)/2) for large k. On the one-dimensional torus choose the trigonometric polynomial q of degrees 0,…,n whose normalized coefficient vector is proportional to sin(π(r+1)/(n+2)). Its squared modulus has constant coefficient one, and the average of cos(2πx) against it equals cos(π/(n+2)), by the path tridiagonal eigenvector identity. Center the product Q of these d polynomials at deficits c in all coordinates from the top corner, with c=√d/(n+2). Let D=Σ_j (1−cos(2π(x_j−center_j))). The average of D|Q|² is d(1−cos(π/(n+2)))≤dπ²/[2(n+2)²]. Set L=dπ²/(n+2)². The test (L−D)|Q|² has strictly positive torus mean and Fourier width ≤2n+1≤k: |Q|² has frequencies in [−n,n]^d and D adds 0 or one signed coordinate direction. Thus an exact clock cannot miss the whole sublevel D<L.

For centered coordinate representatives |z_j|≤1/2, use 1−cos(2πz_j)≥8z_j². The sublevel sits in the Euclidean ball of radius √L/√8, which is slightly larger than c as defined above. Instead center at deficits **2c**, so every deficit is strictly positive, and their sum is less than 4dc. For n large the ball and this corner simplex fit in the cube. Hence g_k≤4d^(3/2)/(n+2). The limit is finite in every fixed dimension. This upper bound is only for finiteness, not for matching simplex flatness.

The construction is an exact instance of composing on a named register before forgetting: the uniform sheets erase all nondivisible frequency names, and on the surviving names every original coefficient is retained verbatim. It changes the possible horizon without assuming anything about arithmetic Artin divisors.
