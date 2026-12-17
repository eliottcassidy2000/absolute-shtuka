# The best resonant frequency multipliers for determinant volume

The [multiscale conditioning law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3f25059187296f11aeb62822bc84463757bdc59f/research/artin-resonant-conditioning-multiscale-and-clustered-frequency-laws.md) gives the high-frequency exponents. At fixed exponent cost, the leading determinant prefactor still depends on where the frequencies sit. Here is its exact maximizer, for a fixed number of bins and fixed paired low anchors.

For a minimally determined experiment, observe s raw sine and c raw cosine high reads with s+c=R−2L after L paired low anchors. Frequencies must be at least Ω. Let w=ω/Ω and x=1/w²∈(0,1]. For either phase independently, with n reads and p=1 for sine or p=2 for cosine, the optimal limiting nodes are 1 and the n−1 roots in (0,1) of the shifted Jacobi polynomial P_(n−1)^(1,p−1)(2x−1). There are no nodes if n=0. Thus for two raw sine reads the optimal frequency ratio is √3, while for two raw cosine reads it is √2. Both phases may select their nodes independently. This optimizes the volume measured by the determinant, **not** the smallest singular value or the minimum recovery error.

## Extract the design factor

The [mixed-phase theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cb09e179c3636a48556c2eec4d9065834fcd3ccc/research/artin-resonant-conditioning-mixed-high-phase-budgets.md) proves independence of the fixed anchor rows and the first s even and c odd moments. In those coordinates the phases give Vandermonde matrices in x_i with respective row factors x_i^(p/2). The alternating signs and the change from moments to original bin weights give a nonzero factor independent of the nodes. Thus for one phase the part of the leading absolute determinant to maximize is

    product_i x_i^(p/2) · product_(i<j)(x_j−x_i).

This is not just a pointwise expansion for well-separated nodes. Divide out the actual Vandermonde factors using the exact divided differences of the multiscale proof. For any distinct x_i∈(0,1], the divided difference rows tend to the same marked moments uniformly, since the denominator factors in their integral are 1+t²x_i/Ω². Their difference from the limiting moment rows is O(Ω^−2) in fixed finite dimension. Therefore the relative determinant asymptotic after factoring out the exact design product is uniform, even for clustering or for x_i tending to zero. Consequently maximizing the product really gives the asymptotically optimal leading determinant over the entire frequency schedule. Actual grid resonances can approximate all the chosen multipliers to O(1/Ω), choosing the first available resonance at or above Ω when x=1.

## Solve the weighted Vandermonde problem

On 0≤x_1≤…≤x_n≤1 the product vanishes at zero or collisions, and is strictly increasing in x_n until x_n=1. For n>1 its logarithm is strictly concave in the other nodes: log x_i has strictly negative second derivative and each log(x_j−x_i) is concave on the ordered chamber. Hence its positive maximum is unique. At an interior node x_i the critical equation is

    p/(2x_i) + 1/(x_i−1) + Σ_(j<n, j≠i) 1/(x_i−x_j)=0.

Write y for the monic polynomial of the n−1 interior nodes and let k=n−1. Because y''(x_i)/(2y'(x_i)) equals the displayed sum, the polynomial
`x(1−x)y''+[p−(p+2)x]y'+k(k+p+1)y`
vanishes at all x_i and has degree below k after cancellation of the leading term. So it is zero. This is the shifted Jacobi equation, or it can serve as a direct definition: successively comparing coefficients gives a unique monic polynomial. For k=1 the sole interior node is p/(p+2). The limiting smallest-frequency node is always retained, but the correct separation between that node and the next is phase-dependent.

The design factor measures a full marked volume, unlike the last-pivot law for worst-direction error. The distinction persists even when all raw observations are exact and the minimum number of readings is already fixed.
