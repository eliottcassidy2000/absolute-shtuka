# Mixed-width rounding is conditioned exactly by the odd layers and their shared directions

The [same-source nearest-grid covariance](https://github.com/eliottcassidy2000/absolute-shtuka/blob/87a62107c0c6cfb4495262427c56315785e28948/sources/project-zeros-common-shift-rounding-covariance-actual-lean-step.md) is a quantitative consequence of the one-object comparison in [Lean M06609](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M06609.lean#L29-L54). Normalize each signed nearest-rounding error to variance one, take aligned origins, and write the distinct integer widths after a common rescaling as 2^a u with u odd. This extends the [pure dyadic ladder result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d77950af519cca9061e856de5c002e9e27ab6139/sources/project-zeros-dyadic-rounding-gram-exact-inverse-and-stability.md) to arbitrary finite selections, including banks not closed under divisors.

## Separating dyadic transport from odd directions

The normalized Gram kernel is
```
G((a,u),(b,v)) = C₂(a−b) K(u,v),
C₂(0)=1,  C₂(j)=−2^(−|j|−1) for j≠0,
K(u,v)=gcd(u,v)²/(uv).
```
The sign is the parity factor in the shared CRT ramp, and the gcd size factors over prime powers. For an integral feature representation of the odd incidence, put J₂(d)=d²∏_{p|d}(1−p⁻²). Then
```
φ_u(d) = 1_{d|u} sqrt(J₂(d))/u          (odd d),
K(u,v) = ⟨φ_u,φ_v⟩,
```
by summing J₂ over divisors of gcd(u,v). Different odd widths give independent features: in any finite combination, the coordinate d=u of a maximal u under divisibility detects its coefficient.

For level a put V_a=span{φ_u:2^a u is in the bank}, allowing V_a=0. Given scalar coefficients c_(a,u), let z_a=Σ_u c_(a,u)φ_u. The full Gram energy is the dyadic quadratic form of this **vector-valued** sequence. By the pure dyadic Fourier multiplier, extending by zero to empty levels, it lies between
```
(1/3) Σ_a ||z_(a+1)−z_a||²
and
3 Σ_a ||z_(a+1)−z_a||².
```
The multiplier ratio to the path-difference form lies in [1/3,3] and applies componentwise. Thus a nearly invisible direction requires consecutive dyadic levels that can all carry approximately the **same odd feature vector**, not merely consecutive exponents somewhere in the bank.

## Exact uniform criterion for arbitrary families

A family of finite mixed banks has uniform two-sided Gram bounds if and only if both tests below hold uniformly over the family.

1. The same-level odd Grams K have lower and upper bounds bI and BI with b>0.
2. There are a fixed integer L≥2 and δ>0 such that for every length-L interval I of dyadic levels and every vector v in the odd feature Hilbert space,
```
Σ_(a∈I) dist(v,V_a)² ≥ δ L ||v||².
```
The second condition uses a marked interval and one shared test vector. It allows a long stretch of populated levels when their allowed odd directions keep changing.

For sufficiency on one interval write v=(Σ z_a)/L. The angular test gives δL||v||²≤Σ||z_a−v||². Hence its total squared norm is at most (1+1/δ) times the within-interval variance. The Neumann chain Poincaré bound makes that variance at most the internal path energy divided by 2(1−cos(π/L)). Sum over a partition into intervals. The dyadic comparison and the layer lower bound then give a uniform Gram lower bound. Its upper bound is at most 12B, using the path difference operator norm squared at most four.

For necessity the layer bounds follow from principal submatrices. If the full Gram lower bound is mI, use the layer upper bound and the dyadic upper comparison to get a path-energy lower bound η=m/(3B) on all allowed vector sequences. For one marked interval take z_a to be the orthogonal projection of v onto V_a there and zero outside. Write S=Σ dist(v,V_a)². Its squared norm is L||v||²−S. Its difference energy is at most 4||v||²+8S: compare with the constant v on I, which pays only two boundary edges, and use the operator norm bound on the difference between that constant and the projections. Thus (η+8)S≥(η L−4)||v||². Choose any L>8/η and obtain the required positive δ. This proves both directions.

## When only finitely many odd primes occur

Fix a finite set F of odd primes allowed in the widths, without bounding their exponents. On the distinct odd parts the gcd kernel is the principal restriction of the tensor product of one-prime kernels p^(−|i−j|). The geometric Fourier symbol at each prime has lower bound (p−1)/(p+1). Write B_F for the product of those lower bounds and let ℓ be the longest consecutive dyadic run **among widths with one fixed odd part**, maximized over odd parts. Then
```
B_F λ_dyadic,sparse(ℓ) ≤ λ_min(G) ≤ λ_dyadic,complete(ℓ),
```
where the lower expression can use the explicit bound (2/3)(1−cos(π/(ℓ+1))) from the sparse dyadic theorem; its upper expression uses a longest run as a principal submatrix.

For the lower bound lift the odd Gram on distinct odd parts back to all width labels, repeating its entries as needed. It dominates B_F times the matrix whose entry is one iff the two odd parts coincide. Take the entrywise product with the dyadic kernel; the Schur product theorem preserves positivity. This gives a block-diagonal lower estimate on each fixed-odd-part sparse ladder. The tensor upper estimate also bounds the odd Gram uniformly. It follows that with a fixed odd-prime set the sole obstruction is an unbounded consecutive dyadic run **within one odd part**, not in the pooled valuation list.

For example, alternate widths with odd part 1 and 3 at successive dyadic exponents. The pooled run can be arbitrarily long but every fixed-odd-part run has length one. In fact the exact infimum of its Gram eigenvalues over finite prefixes is 4/9: the kernel depends only on exponent distance, with negative nonzero-distance coefficients; their Fourier symbol is minimized at zero, and its value is 1−1/3−(1/3)(2/3)=4/9. Constant vectors approach that value. Conversely even a single dyadic level is not enough with unrestricted odd primes: the bank of all squarefree divisors of a growing odd primorial has minimum eigenvalue ∏(1−1/p)→0, by the tensor product of the two-by-two kernels. This is a distinct, purely odd obstruction.

Neither this mixed-prime factorization nor the two-sided criterion identifies the input law of actual cross-prime Lean comparisons. It tests a proposed common-source rounding chart and does not establish cross-prime descent.
