# Fifth-order retuning of the scalar Artin mesh

[Ramanujan's fourth-order quantile mesh](https://github.com/eliottcassidy2000/math/blob/8cdf9ce864e591a5bcd3d5afe8d1fe0ed23c1c28/research/ramanujan-artin-scalar-mesh-sharp-fourth-order-cost.md) can be improved at precisely fifth order unless a new differential invariant is constant. The improvement is an explicit squared norm, different from the third-order log-slope variance.

Use mass coordinate z on [0,W], μ=W/R, g=dx/dz, c=(log g)', m=mean(c), k=c−m, K(z)=integral_0^z k. Assume g is positive nondecreasing and C^5, as for the source scalar envelope. Define

    q = c'/2 + 5c²/4,    Q(z) = integral_0^z (q−mean(q)).

Write E1 for the exact cost of Ramanujan's uniform mesh in z+μK(z), and E2 for the exact cost of the uniform mesh in z+μK(z)−μ²Q(z)/2. Then

    E1 − min E = μ^5/4 integral (q−mean(q))² + O(μ^6),
    E2 − min E = O(μ^7).

Thus E1 itself provides all coefficients through fourth order, and the displayed correction supplies the fifth coefficient relative to that exact finite mesh. The second coordinate captures the minimum through sixth order. This is scalar; it does not furnish a nonuniform version of the original Lean correlation argument.

## Derivation

Put t=iμ. The first mesh solves z_i+μK(z_i)=t, so

    z_i = t − μ K(t) + μ² K(t)k(t) + O(μ³),
    ℓ_i = μ − μ² k(t) + μ³ [ K(t)k'(t)+ k(t)² − k'(t)/2 ] + O(μ⁴).

For the differenced series use the smooth inverse expansion, with uniformly bounded derivative of the remainder. The single cell cost is F(z,ℓ)=(integral_z^(z+ℓ) g / g(z))², with F=ℓ²+cℓ³+dℓ⁴+O(ℓ⁵), d=c'/3+7c²/12. The length derivative of total cost is F_ℓ(z_i,ℓ_i)+sum_{j>i} F_z(z_j,ℓ_j).

The tail gradient through third order is

    μ²(c(W)−c(t))
     + μ³[−(c'(t)+c'(W))/2
               + integral_t^W (−K c''−3k c'+d')] + O(μ⁴).

The first correction is the right endpoint rule with both endpoints omitted. Integration by parts turns the integral into K(t)c'(t)−2 integral_t^W k c' + d(W)−d(t). Adding F_ℓ, the K terms cancel. The second-order term is independent of i, and the third-order term modulo a constant is

    −c'/2 + 3d − c' − 6ck + 3k²
      = −c'/2 − 5c²/4   modulo constants.

Indeed the derivative contributions are −k' from 2ℓ, −c'/2 from the tail endpoint, and c' from 3d. Equivalently the unreduced third order is 2k²−k'−6ck+3d−c'/2+k² plus an i-independent constant. Subtracting the mean leaves gradient −μ³(q(t)−mean(q))+O(μ⁴) entrywise.

By [the fixed-total Hessian estimate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4201f4dbec5ef2392d8268cae82c1bce92607d24/research/artin-adaptive-bin-envelope-third-order-optimal-mesh.md#finite-r-stability-and-an-exact-mesh-solver), the cost decrease to optimum is one quarter of squared projected gradient, up to relative O(μ) in the quadratic bounds. Squaring and summing gives the first claim. Changing the quantile coordinate by −μ²Q/2 changes each mass length by μ³(q(t)−mean(q))/2+O(μ⁴): this agrees with the half-gradient step entrywise to O(μ⁴). The new projected gradient has Euclidean norm O(μ^(7/2)), by the Hessian bound, so strong convexity gives the second claim.

## Check

For g(z)=1+z on [0,1], q=3/[4(1+z)²] and the coefficient is exactly 3/512. Direct differences (E1−E2)/μ⁵ on R=32,64,128,256 give 0.00611914, 0.00599143, 0.00592594, 0.00589281, approaching 0.005859375. When g is exponential, q is constant and the difference vanishes, in agreement with the exact equal-mass solution.


## Strictness for the actual Artin envelope

In the original coordinate, q = −f''/(4f²)+11(f')²/(16f³). For the envelope of [the original bin note](https://github.com/eliottcassidy2000/math/blob/7c194e107d01a5fd98f060cde785fb1ab7dbcc50/research/heraclitus-artin-bin-mesh-factor-and-sharp-envelope.md), this is never constant on a positive-length interval. If A>0, the envelope has f~B/x with B=A u²/2>0, and q~3/(16Bx), which is nonzero and tends to zero. If A=0, write f=B/(x+u)²+J exp(−x/2), where B=D u²>0 and J=ε exp(−εT)D>0. The pure inverse square contributes q₀=5/(4B) exactly. The leading perturbation comes from the second derivative of the exponential in −f''/(4f²): q−q₀~−J x⁴ exp(−x/2)/(16B²). The other terms are O(x³ exp(−x/2)) or smaller. Analyticity on x>0 then excludes constancy even on a small positive-length interval, proving that the fifth-order gain is always strict for this envelope. The mixed logarithmic slope and curvature here are not the Schwarzian of the separate reflection-symmetric comparison.


## Reconstruction from the next tape digit

[The first optimal-length correction](https://github.com/eliottcassidy2000/math/blob/ec53b70449f162400e245f95196881fd57dd8eae/research/artin-optimal-bin-tape-reconstructs-centered-slope.md) recovers k but not its missing mean m. The next correction recovers m without an endpoint ratio whenever k is nonzero. Indeed build the first quantile mesh using k, which is already recovered. Subtract its length vector from the actual optimal length vector and divide by μ³. The limit uniformly over cell positions is (q−mean(q))/2: the discrepancy between the exact optimizer and the second quantile mesh has Euclidean norm O(μ^(7/2)), hence maximum entry o(μ³). Now

    q−mean(q) = k'/2 + (5/4)(k²−mean(k²)) + (5/2) m k.

Pair against k to solve for m, since integral k²>0. Thus the entire sequence of optimal mass tapes, with W and physical length X known, determines the envelope with no extra endpoint mark unless k vanishes. Recover c=k+m and integrate to get g up to a scalar, then normalize by integral g=X and invert z↦x. If k vanishes, all the exponential g have exactly the same equal-mass tapes, so even every order cannot recover m in that family. Every actual Artin envelope here has k nonzero: constant c would imply constant q, already ruled out. This is an instance where a second view of the same marked tape removes a calibration ambiguity without new endpoints.
