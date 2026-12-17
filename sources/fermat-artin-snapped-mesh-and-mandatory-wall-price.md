# Artin scalar mesh with both a mass lattice and mandatory walls

The [wall-only scalar cost](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e5636bbd08ab6e3c3c6c0d23c54ae9025f9caa12/sources/fermat-artin-adaptive-third-order-and-integer-wall.md) and [unwalled mass-lattice dead zone](https://github.com/eliottcassidy2000/math/blob/746c1f8f76edbf02ac744415d0e0c4d5cb303e9c/research/artin-adaptive-bin-mass-lattice-sharp-retuning-threshold.md) do not give additive corrections. The coupled model has an exact third coefficient. Even the flat envelope gives a strict interaction.

## Law

Use the wall-only notation, with y the square-root mass, length L, μ=L/R, b=−(log g)', c=7b²/12−b'/6, B=∫b. All cuts are on the equally spaced grid of R² mass ticks. Work along R for which each fixed wall lies on that grid. The walls define intervals I_j of lengths L_j. Allocate r_j bins to each, and put δ_j=r_j−R L_j/L. For any bounded vector of these offsets define

    P_j(δ) = sup_λ [ −λ L δ
        + ∫_(I_j) min_(q∈Z) { q² + (2L b(y)−λ) q } dy ].

Then the snapped walled minimum is

    L μ + B μ² + μ³ [ ∫c + L^(-2) min_(r_j) ∑ P_j(δ_j) ] + O(μ⁴),

where r_j are positive integers summing to R. The minimum in the coefficient can be restricted to bounded offsets, independently of R. For rational wall masses relative to L, that coefficient is periodic on the admissible residue classes, since all R-dependence is in the cosets of δ_j.

To evaluate the dual, the local integer q is the nearest integer to (λ−2Lb(y))/2. Tie points can mix adjacent integers. Choose λ to give the required integral of q, −Lδ. Equivalently P_j is a convex resource cost on the marked strip. Replacing q∈Z by q∈R recovers exactly the earlier walled-only formula, since unconstrained completion of the square gives the shifted targets used there.

## Proof

A bin mass is d_i=μ+μ²q_i/L with integer q_i; in strip I_j the sum of q_i is exactly −Rδ_j. Start with r_j rounded proportionally under the total-sum constraint and distribute that strip's ticks as evenly as possible. This gives bounded q_i and hence an upper bound with the same first two orders as equal mass. The Taylor estimates in the wall-only proof now apply to a snapped minimum too: first V=∑(d_i−μ)²=O(μ²), then V=O(μ³), hence ∑|d_i−μ|=O(μ). In particular δ_j is bounded, since ∑_(I_j)(d_i−μ)=−μδ_j. They give, uniformly,

    C = L μ + B μ² + μ³∫c
        + (μ⁴/L²) ∑ [q_i²+2L b(y_i)q_i] + O(μ⁴).

In any such partition, the actual left endpoints in a strip differ by O(μ) from the uniformly spaced r_j left endpoints in that strip, because ∑|d_i−μ|=O(μ) and L_j/r_j=μ+O(μ²). Also ∑|q_i|=O(R). Replacing b(y_i) by its value at the uniform strip endpoints thus changes the quadratic sum by O(1). Conversely any bounded integer choice of q_i summing to −Rδ_j gives valid positive bins for large R, with the same estimate.

For the sampled integer energy at fixed total, there is exact one-dimensional duality. Each site's cost increments are strictly increasing in q with common increment 2; choose a common threshold λ so the requested integer total lies between sums of the lower and upper minimizing q. Pick the necessary number of ties independently to realize the exact total. The maximizing λ, and the minimizing q_i at such a λ, stay bounded for bounded δ_j: their mean is bounded and all optimal q_i are within a bounded distance of λ/2, since b is bounded. Thus the surrogate integer program constructs a genuine feasible mesh. For the integral formula, too, the dual may be restricted to a common compact λ interval by the same estimate on possible q (or by the signs of the one-sided derivatives). On that interval the sampled minima are uniformly Lipschitz in y. Multiplying the finite dual by μ takes the term λ∑q_i to exactly −λ Lδ_j, and replaces the sampled sum by the integral with error O(μ), uniformly in λ. This proves the claimed O(μ⁴) error. Finally the limiting coefficient is coercive in the offsets: by q²+2Lbq≥q²/2−2L²b² and the test λ giving the quadratic dual bound, P_j≥L²δ_j²/(2L_j)−2L²∫_(I_j)b². The rounded candidate bounds it above, so no unbounded offsets can win.

## Exact flat control

Let f=1 on [0,1], and force the wall at 1/4. The wall is on the tick grid whenever R is even. For multiples of four all costs agree exactly with 1/R. For R=2 mod 4, the nearest allocations have δ=±1/2 on the left. In the wall-only continuous model their third coefficient is 1/[4(1/4)]+1/[4(3/4)]=4/3. Adding the grid makes the mean q in the left strip ±2, with squared cost 1; the other mean is ∓2/3, with minimum average squared cost 2/3 by mixing zero and ∓1. Its weighted cost is 1/2. Thus the coupled coefficient is 3/2. Offsets with |δ|≥3/2 are excluded by the continuous quadratic lower bound alone. The lattice without walls costs nothing, so the additional 1/6 is a genuine interaction. This control can also be obtained for each even R by assigning tick lengths in each strip to the floor and ceiling of its exact average; the asymptotic formula does not depend on a floating-point fit.

## Reused mechanisms and limits

* [Reflection-balanced tournament star rounding](https://github.com/eliottcassidy2000/math/commit/81ad5783324cd3c22b2811ecc3af12f602741ea6): a rational relaxed center and coercive cost make a residual periodic. Here the centers are bin quotas, not tournament populations.
* [Noisy multipartite cut repair](https://github.com/eliottcassidy2000/math/commit/a19113a87ab99116ee135ad73418d5b0eefd6234): use supporting lines at marked cumulative cuts before invoking a downstream moment estimate. Here one support parameter per strip enforces the exact quota, not noisy order-statistic recovery.
* [Small Poisson quantile squares](https://github.com/eliottcassidy2000/math/commit/33b72d4e8561d33c05ef1ccf618064690f0a35d8): straighten a family by quantiles while retaining the labels of the maps. Here equal mass straightens leading scalar cost, but the tick and wall addresses must remain marked.

These tick grids are in y, not the original Lean spatial coordinate. The result does not transfer to the arithmetic assembly without a new normalization and a new same-integer-part proof.
