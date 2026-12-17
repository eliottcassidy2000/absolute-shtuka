# The fourth-order Artin mesh coefficient reads skewness and endpoints

Continue the [scalar mesh and solver](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4201f4dbec5ef2392d8268cae82c1bce92607d24/research/artin-adaptive-bin-envelope-third-order-optimal-mesh.md) with positive nonincreasing f, assumed C⁶ for spare Taylor regularity. In sqrt(f)-mass coordinates let W be the total length, λ=W/R, b=(log x')', m=(∫b)/W, and u=m−b. All integrals and endpoint brackets below are in mass coordinates; [v]=v(W)−v(0). Then the minimum scalar envelope is

    Wλ + λ²∫b + λ³(7/12 ∫b² − [b]/6 − ∫u²) + λ⁴K + O(λ⁵),

where

    K = W m³/4 + (m/4)∫u² − (1/2)∫u³ + [m u+u²]/6.

The third order reads variance, but the fourth distinguishes the signed third moment and the endpoints. This is still a scalar partition statement, not a modification of the arithmetic common-grid argument.

## Calculation

Use the explicit slope-corrected mesh from the solver paper, whose excess cost is O(λ⁵). Put u_i=u(iλ), t=R⁻¹Σ u_i, and take lengths l_i=λ+λ²(u_i−t). Then t=−λ[u]/(2W)+O(λ²). If H(z)=∫₀ᶻu, the mesh begins its i-th cell at z_i=iλ+λH(iλ)+O(λ²), uniformly; H is zero at both ends.

Taylor expansion in length, recast using cell integrals instead of left samples, gives

    cost_i = l_i² + l_i²∫cell b + l_i³∫cell D + l_i⁴∫cell G + O(l_i⁶),
    D=7b²/12−b'/6,    G=b³/4−bb'/6.

For example the left-sampled fifth-degree coefficient is b''/12+5bb'/12+b³/4; subtract b''/6 and D'/2 when converting to cell integrals.

Write δ_i=l_i−λ. The length-square sum is Wλ + λ³∫u² − λ⁴[u²]/2 + O(λ⁵). For the cubic term, separate λ²∫b, 2λΣδ_i∫cell b, and Σδ_i²∫cell b. The latter two together give

    2λ³∫ub + λ⁴( −[ub]+m[u] + 3∫u²b + 2∫u b'(H+1/2)) + O(λ⁵).

Here ∫cell b=λb(iλ)+λ²(u_i b(iλ)+(H(iλ)+1/2)b'(iλ))+O(λ³), and the term m[u] is exactly the discrete centering correction from t. The D and G sums give λ³∫D + λ⁴(3∫uD+∫G)+O(λ⁵). The fourth-order boundary terms from the first two sums combine to [u²]/2, canceled by ∫u b' since b'=−u'. Also 2∫u b'H=∫u³ by integration by parts with H=0 at both ends. Thus K=∫(G+3uD+3u²b+u³). Substitute b=m−u and ∫u=0 to obtain the stated form.

For b constant the formula gives K=Wb³/4, agreeing with the exact equal-mass cost R((exp(bλ)−1)/b)², continuously interpreted at b=0. For b=m+α(z−W/2), the centered cubic moment and [u²] vanish, but K still shifts by mα²W³/48−mαW/6. Reversing the linear slope keeps mean and variance but flips the latter term. This is the endpoint-versus-distribution distinction in the [observation atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md): a profile histogram does not retain the marked ends.
