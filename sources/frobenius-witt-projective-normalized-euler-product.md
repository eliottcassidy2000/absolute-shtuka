# A projective normalization of the critical Witt Euler product

The [projective transport law](https://github.com/eliottcassidy2000/math/blob/b00d6e04f77ae45b3a2cbff7639cb98a222c4e0e/research/frobenius-witt-critical-projective-transport-product-law.md) determines change of frame, not absolute height. One can nevertheless define an actual convergent, frame-independent product in that model, and isolate its finite bad-place factor.

Use three marks, even jet count d>=2, and g=3d/2 distinct rational nodes. At a finite place of residue size q, let κ be the critical primitive-shell integral. For nonintegral nodes use the same integral over the coefficient shell, or transport from an integral chart by the projective Jacobian; homogeneity gives the same quantity. Put Δ=prod_(i<j)(λ_i−λ_j) and β=2(d−1)/(g−1). Then κ |Δ|^β is unchanged by every projective change defined at all the nodes: |Δ| transforms by |det G|^binom(g,2) prod_i |cλ_i+e|^(-(g−1)), exactly canceling the transport factor. This is invariance at each place, not just after multiplying.

## Exact good-place polynomial

If the integral nodes have distinct residues, put x=q^-1 and K(q) for the value of κ. Then
```
K(q) = Σ_(k=0)^(d−1) binom(g,k) (x+x²)^k (1−x^[3(d−k)]).
```
To prove it, condition on a nonzero residue vector polynomial (three coordinates of degree <d). At each of its vanishing nodes the conditional mean contribution is M=q²+q+1; the lifted evaluations on those nodes are independent because the partial Vandermonde matrix has a unit minor. Expand the product of M's using M=1+(M−1). For any specified k nodes the probability of their vanishing with the residue polynomial nonzero is q^(-3k)−q^(-3d) if k<d, and zero otherwise. Summing over named subsets gives the formula.

In particular
```
K(q)/(1+q^-1+q^-2)^g = 1 − binom(g,d) q^(-d) + O_d(q^(-d-1)).
```
The omitted binomial tail starts at k=d and the primitive subtraction starts at order q^(-d-2). The ratio is positive and less than one.

## The product and exactly what it says

For rational nodes define the positive projective quantity
```
P(λ) = prod_p [ κ_p(λ) |Δ(λ)|_p^β / (1+p^-1+p^-2)^g ].
```
All but finitely many factors equal the universal ratio above, and d>=2 implies absolute convergence. Dividing by the universal product of these ratios over all primes leaves a finite bad-place invariant: the product of κ_p |Δ|_p^β / K(p) over the places where that ratio differs from one. The set where nodes are not separated in a chosen chart can be larger than this intrinsic set. For d=2 the three-node determinant law makes the finite bad-place invariant identically one, since K(q)=(1−q^-3)(1+q^-1)^3. For d>=4 this construction supplies an invariant of the named configuration, not a claim that it determines the configuration.

This separates the coordinate cost from the residual local arithmetic in the same way a named tournament seam separates relabeling from a true pairing change. It eliminates the universal divergent first-order factor. It does not bound the remaining bad-place factors in terms of height, nor prove any global shtuka or Diophantine inequality.
