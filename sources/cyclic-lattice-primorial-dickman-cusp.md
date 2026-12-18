# Primorial lattice cusps have an exact Dickman transition

Let N_y be the primorial through y and L a uniformly chosen cyclic index-N_y sublattice of Z². Let λ₁ be its Euclidean first minimum. The [exact cusp identity](https://github.com/eliottcassidy2000/abstract-structures/blob/79c981391daa0dbfa9c942c4b8d541827fac9fd0/abstract-concepts/cyclic-lattice-short-vector-exact-cusp-law.md) reads, for R²<N_y,
```
Pr(λ₁≤R)/(R²/N_y) = E f(R/M_y),
```
where f(x) is half the number of primitive ambient vectors in the disk divided by x², f(x)=0 below 1, and M_y is the product of independent primes p≤y selected with probability 1/(p+1). Write F_D for the distribution function of the standard Dickman random variable. Then:

* **Critical scale:** if log R/log y→u∈(0,∞), the ratio tends to (3/π) F_D(u).
* **Subcritical scale, uniformly:** for every R→∞ with R≤y, the ratio is asymptotic to (3e^(−γ)/π)(log R/log y).
* **Supercritical scale:** if log R/log y→∞, subject to R²<N_y, the ratio tends to 3/π.

## Below y: a direct harmonic count

If R≤y, every squarefree integer d≤R has all prime factors at most y. The independent prime law gives Pr(M_y=d)=C_y/d for such d, with C_y=∏_(p≤y) (1+1/p)^(-1). Thus
```
E f(R/M_y) = C_y Σ_(d≤R) μ²(d) f(R/d)/d.
```
From f(x)=3/π+O(log(2x)/x) for x≥1, the total error on replacing f by 3/π in the sum is bounded absolutely: sum log(2R/d)/R over d≤R is O(1). Squarefree harmonic summation gives Σ_(d≤R) μ²(d)/d=(log R)/ζ(2)+O(1) by elementary Möbius inversion. Finally C_y∼ζ(2)e^(−γ)/log y by Mertens. This proves the uniform equivalent even when log R/log y tends to zero, where a weak-limit argument alone would not give a relative error.

## At and above y: the critical crossing

The law of log M_y/log y tends to the Dickman law with Laplace transform exp(∫₀¹(e^(−tu)−1)du/u). This is the Bernoulli-prime case of [Bhattacharjee and Goldstein's Dickman approximation](https://arxiv.org/abs/1706.08192); it also follows by taking logs of the independent Euler factors and applying the reciprocal-prime sum on fixed subintervals of (0,1], with the range p≤y^ε contributing O_t(ε). The limiting law has continuous density e^(−γ)ρ(u), with ρ=1 on (0,1). For any η>0, on log M_y/log y≤u−η the argument R/M_y tends uniformly to infinity, and on log M_y/log y≥u+η it is eventually below 1. The omitted interval has arbitrarily small limiting mass by continuity. This proves the critical formula, agreeing with the direct expression on u≤1. Supercriticality follows either by tightness of the same Dickman convergence or by bounding E log M_y.

The arithmetic correction comes from ambient primitive directions and their least lattice multipliers, not from a basis chosen after seeing the lattice. No assertion about a prescribed basis congruence follows.
