# Extra frequency sites do not improve the third-order integer quota correction

In the [replicated scalar frequency design](https://github.com/eliottcassidy2000/absolute-shtuka/blob/494a0ccbb5ee1f323aeb8c04ade38c12466d3366/research/artin-replicated-gaussian-frequency-design-and-tick-law.md), the sharp third-order count-lattice correction was proved for exactly n distinct sites. The same correction holds with **arbitrarily many distinct sites among the B reads**. Thus for two sine nodes the unrestricted optimum is 16/B + 36/(5 B³) + O(B⁻⁴) when 3 does not divide B, and exactly 16/B otherwise. This is the controlling-phase polynomial experiment with independent, equal-variance noise, taking the high-frequency limit before the B limit; it does not address extra observations in the arithmetic proof.

## Localization from the dual polynomial

Write f(x)=x^(p/2)(1,x,…,x^(n−1)) and let e select the last coordinate. Let P be the weighted monic minimax polynomial, of norm E, with Chebyshev nodes x_i⁰, one at 1 and all others interior. For B arbitrary sites x_j, let A=B⁻¹Σ f(x_j)f(x_j)^T. Work with normalized variance V=e^T A^(-1)e=B times the physical variance. Full rank is necessary for estimating the leading coefficient: fewer than n distinct positive sites admit a monic polynomial vanishing on them. The already proved rounded saturated design has V≤E⁻²+O(B⁻²), so only designs at least this good need consideration.

If α_j are the optimal raw interpolation weights, Σα_j f(x_j)=e and Σα_j²=V/B. Pair with the coefficient vector of P: 1=Σα_j P(x_j). By Cauchy, Σ(E²−P(x_j)²)=O(B⁻¹). More precisely completing a square also gives
```
Σ (α_j−P(x_j)/(B E²))²
 = V/B − 2/(B E²) + Σ P(x_j)²/(B² E⁴) = O(B⁻³).
```
Split the readings into their clusters at the Chebyshev nodes. The clusters are well-defined for large B, since the deficit has isolated zeros. Its interior zeros are nondegenerate quadratic minima and the endpoint has nonzero one-sided derivative, as follows directly from the Chebyshev formulas. Therefore the sum of squared displacements in the interior clusters is O(B⁻¹), and the sum of endpoint displacements is O(B⁻¹).

If k_i is the number of reads in cluster i, take the reconstruction identity above and replace each f(x_j) and P(x_j) by its value at that cluster node. The total error is O(B⁻¹): the weight errors sum to O(B⁻¹) by Cauchy, and the sum of absolute displacements is O(1). The n vectors f(x_i⁰) are a basis, and the exact proportional design gives e=Σ π_i⁰ P(x_i⁰)f(x_i⁰)/E². Comparing coefficients shows k_i=Bπ_i⁰+O(1). In particular every cluster has Θ(B) reads.

## Compressing clusters cannot lose at the relevant order

Compress each cluster to its mean location y_i, with the same integer multiplicity k_i, and call its normalized information matrix C. By localization the interior means are x_i⁰+O(B⁻¹); the endpoint mean is 1+O(B⁻²). Thus C differs by O(B⁻¹) from the exact proportional Chebyshev information matrix C₀, which is positive definite. Let v=C^(-1)e and v₀=C₀^(-1)e. We have v=v₀+O(B⁻¹) and v₀^T f(x)=P(x)/E²: pairing the proportional reconstruction identity with the basis verifies the latter directly. The convexity inequality for inverse quadratic forms, or the variational formula with test vector v, gives
```
e^T A^(-1)e ≥ e^T C^(-1)e − v^T(A−C)v.
```
To bound the last term, put G_v(x)=(v^T f(x))². At every interior extremum of P, G_v has negative second derivative throughout a fixed small neighborhood for large B, by continuity from v₀. Jensen therefore makes each interior cluster's contribution to v^T(A−C)v nonpositive. At the endpoint the second derivative is bounded and the sum of squared deviations about its mean is O(B⁻²), since all absolute displacements from 1 sum to O(B⁻¹). Taylor with the linear term canceled by the mean gives endpoint contribution at most O(B⁻³) after the factor 1/B. Hence normalized variance cannot improve on the compressed design by more than O(B⁻³), or O(B⁻⁴) in physical variance.

The compressed design has exactly n sites and the same actual integer quotas, so the earlier sharp nearest-lattice expansion applies. Conversely those saturated designs are allowed by the unrestricted experiment. Thus making more sites available does not erase the B⁻³ count penalty: any near-optimum first groups around the same n marked extrema, and splitting a cluster cannot help at that order.
