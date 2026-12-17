# Exact cosine spectrum of Chebyshev quota retuning

The [all-degree movable-site quota quadratic](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2b4bdb354732f2c09d0964a19b9ad1d2efc4710a/research/artin-common-offset-all-degree-site-retuned-quota-quadratic.md) diagonalizes in the discrete Chebyshev cosine basis. This holds above the blank boundary in the monomial scalar model, not on the discrete resonance grid.

Use t_i=cos(iπ/n), i=0,…,n, so the shifted physical sites are x_i=(1+t_i)/2. In this order p_i is 1/n inside and 1/(2n) at each endpoint. Write f_i=e_i/p_i for the normalized effective quota deviations; they have weighted mean zero. Expand f_i=Σ_(m=1)^n b_m cos(miπ/n). With C=2^(2n−1), the optimized quadratic is exactly
$
Q(e)/C^2=b_n^2+\frac12\sum_{m=1}^{n-1}\frac{n^2}{n^2+(n-m)^2} b_m^2 .
$
In contrast the fixed-site coefficients are b_n²+(1/2)Σ_(m<n)b_m². Every mode m<n benefits from retuning, the first is helped most, and the alternating mode m=n is entirely invisible to first-order site motion. The sharp uniform factor (for arbitrary real quota defects with mean zero) is n²/[n²+(n−1)²], tending to 1/2. The degree-three ten-percent example is just the m=2 factor 9/10. This diagonalizes the metric, not the integer nearest-lattice choice of e.

## Derivative on the Chebyshev extrema

Let v_i be site velocity in the t-coordinate, with endpoints fixed. The logarithmic derivative of the absolute leading-coefficient barycentric weight is
  (Lv)_i = −Σ_(j≠i)(v_i−v_j)/(t_i−t_j).
Use velocity modes v_m(t)=(1−t²)U_(m−1)(t), with endpoint value zero, so v_m(cos θ)=sin θ sin(mθ). The key identity is
  (Lv_m)_i=(n−m)T_m(t_i),  1≤m<n.
For a verification, write F_t(z)=Σ_(l≥0)T_l(t)z^l=(1−tz)/D_t, D_t=1−2tz+z². Its divided difference is z(1−z²)/(D_t D_s). At the extrema the unweighted sums of T_l for 1≤l<2n equal 1 for even l and 0 for odd l, whereas the sum of T_0 is n+1; this follows by summing cos(liπ/n). Thus, through the coefficients needed for m<n,
  Σ_j 1/D_(t_j) = [n+(1+z²)/(1−z²)]/(1−z²).
Insert this in the divided difference and subtract the self term. Using v_m=(T_(m−1)−T_(m+1))/2, L T_0=0, and L T_1=−n gives the generating series
  Σ_(m≥1) (Lv_m)_i z^m = [n(A−1)−z A′]/2
through degree n−1, where A=(1−z²)/D_(t_i)=1+2Σ_(m≥1)T_m(t_i)z^m. This proves the identity.

## Two scalar squares per mode

The original curvature term in the t-coordinate, divided by C², is Σ_(i interior) p_i n² v_i²/(1−t_i²): the shifted-coordinate factor of four cancels against (dx/dt)², and the Chebyshev differential equation gives |T_n″(t_i)|=n²/(1−t_i²). The other term is ||Lv−f||_p². The interior sine modes after division by sin θ are orthogonal with squared norm 1/2. The nonconstant cosine modes are orthogonal in p, with squared norms 1/2 except for norm one at m=n. Thus if the velocity coefficient is s_m, the m<n contribution is [n²s_m²+((n−m)s_m−b_m)²]/2, minimized at s_m=(n−m)b_m/[n²+(n−m)²]. The alternating mode has no velocity counterpart. This proves the formula and gives the actual first-order displacement at every marked site.

The calculation uses the [barycentric weight formula of Berrut and Trefethen](https://math.pku.edu.cn/teachers/litj/notes/numer_anal/SIAMRev_46_501_Trefethen_Barycentric.pdf) and keeps the derivative's physical node labels. An independent floating-point check of the derivative identity through n=40 gave maximum absolute discrepancy 5.7×10^−13.
