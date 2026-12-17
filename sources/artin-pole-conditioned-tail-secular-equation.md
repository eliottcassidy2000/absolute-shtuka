# The sharp unread Artin sine tail when the endpoint marks are fixed

Use the [two-mark Dirichlet decomposition](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f888ad097e5f85bbf6a61be56a4c8b0d407e7fc9/sources/artin-pole-two-mark-dirichlet-tail-and-conditioned-frontier.md). Suppose two signed L² packets agree on A,B and the first m sine coefficients. Their difference H has those marks zero. The exact largest normalized Dirichlet energy of this **difference** is strictly smaller than the unconditioned first unread sine weight.

Put s_n=nπ/T, d_n=1/(a²+s_n²), b_n=s_n d_n. For each parity, let j be its first index greater than m. There is a unique number λ_j strictly between d_(j+2) and d_j such that
```
Σ_(n≥j, n≡j mod 2) b_n²/(d_n−λ_j) = 0.
```
Then the exact supremum of Σ_(n>m) d_n |⟨H,e_n⟩|² / ||H||² under the zero marks equals the larger of the two λ_j. Multiplying by a/g gives the pole-tail coefficient. Equivalently, with known endpoints and first m reads this is the sharp quadratic curvature along the fiber of admissible signed packets. It is **not** a bound on the difference of two full energies by the squared norm of their difference: that subtraction also has a mixed term.

To see the constraints, integrate twice by parts against sin(s_n u). For f(u)=cosh(a(u−T/2)) or sinh(a(u−T/2)), the integral is s_n[f(0)−(−1)^n f(T)]/(a²+s_n²). Thus the cosh mark restricts only odd sine coordinates and the sinh mark only even coordinates, each as one linear condition Σ b_n h_n=0 (up to a fixed nonzero factor). On each parity compress the compact positive diagonal operator diag(d_n) to b⊥. The Rayleigh maximum is strictly below d_j since the unique top basis vector is not orthogonal to b; it is strictly above d_(j+2) by taking a nontrivial combination of those first two basis vectors that is orthogonal to b. A maximizing eigenvector satisfies (d_n−λ)h_n=μ b_n. Its orthogonality is exactly the equation displayed above. The series converges uniformly on closed subintervals between the two poles, is strictly increasing there, and ranges from −∞ to +∞, giving uniqueness. Conversely the series solution defines an ℓ² eigenvector, so the bound is attained. Parseval recombines the two independent parities.

This uses both endpoint marks as actual linear constraints, rather than treating them only as terms already subtracted from the upper frontier. No positivity restriction on the difference is imposed. The log-derivative contribution and the terminal proof are unchanged.
