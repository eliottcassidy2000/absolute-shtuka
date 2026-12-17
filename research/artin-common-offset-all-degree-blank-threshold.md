# The blank threshold is 2n−1 in every monomial degree

Consider the [shared-offset scalar model](https://github.com/eliottcassidy2000/math/blob/9f6456e7e73b1030bc9d6a0075d79235760621cb/research/artin-common-offset-chebyshev-endpoint-all-degrees.md) for estimating the coefficient of xⁿ from x,…,xⁿ on [0,1], with B reads, independent unit noise, and common-offset variance λ=a/B. For each fixed a>0:

* The relaxed optimum uses no physical blank iff a≤2n−1.
* If a<2n−1, every integer-budget optimum uses no physical blank for all sufficiently large B.
* If a>2n−1, the blank fraction at every sequence of integer-budget optima tends to (a−(2n−1))/(2na).

This includes n=1 and specializes to threshold 3 for the two-positive-site sine experiment. It does not address arithmetic frequency constraints or the integer critical window. The pertinent [gluing-atlas distinction A06/B02](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) is to keep the shared endpoint mass during optimization rather than impose its lower bound afterwards.

## One convex constraint on a measure

Add the virtual blank of quota B/a and augment the regressors to g(x)=(1,x,…,xⁿ). As in the Chebyshev endpoint argument the virtual coefficient cancels the sum of physical coefficients, so the original and augmented variances agree. Normalize the effective total quota B(1+1/a) to one. The relaxed problem is then to minimize
```
L(μ) = sup_v [2eᵀv−∫(vᵀg(x))² dμ(x)]   with   μ({0}) ≥ t=1/(1+a).
```
The true variance is L divided by the effective quota. L is convex and weakly lower semicontinuous. The lower bound at a closed singleton survives weak limits, so the compact feasible set attains its finite minimum.

The unique unconstrained minimizing probability μ* is the shifted Chebyshev extremum design with endpoint masses t*=1/(2n) and interior masses 1/n, by the cited exact equality argument with real quotas. When t≤t*, it is feasible, giving physical blank fraction ((1+1/a)t*−1/a), zero at equality. If t>t*, any feasible μ with strict slack has L(μ)>L(μ*). A small step toward μ* remains feasible and strictly decreases L by convexity. Thus the constraint binds in every relaxed optimum.

More quantitatively let A(t) be the minimum with bound t. For any μ with μ({0})≥t+δ, t>t*, mix μ toward μ* just far enough that the mixture has atom exactly t. Convexity yields
```
L(μ)−A(t) ≥ δ [A(t)−L(μ*)]/(t−t*).
```
This inequality is global; it does not require uniqueness or differentiability of the constrained optimum.

## Transfer back to integer budgets

A relaxed optimizer can be taken with exactly n positive sites and possibly a blank. For rigor, start with the necessary full rank of the augmented information matrix at finite loss (a monic degree-n polynomial certifies failure below n+1 distinct sites), set v=M⁻¹e, and vary the normalized physical measure by transferring a small amount of mass toward an arbitrary site. Thus (vᵀg(x))² equals its global maximum on the support of the physical measure. The maximum is positive and every interior support point is a zero of the derivative of the nonzero degree-n polynomial vᵀg(x). Consequently at most n−1 interior sites are possible. The fixed virtual atom and full rank force 1 and exactly n−1 interior positive sites.

For t>t*, the physical probabilities on those n positive sites are all positive. Perturbing them with sum preserved has first variation zero. Round those probabilities to counts summing to B; full rank persists and the normalized loss changes by O(B⁻²). By contrast, one physical blank increases the atom above t by at least 1/[B(1+1/a)] and therefore has normalized excess Ω(B⁻¹) by the quantitative inequality. For t<t*, rounded unconstrained optimum designs converge in loss to L(μ*). Any weak limit of integer optima must be μ* by lower semicontinuity and uniqueness. Their positive sites also cannot drift to zero: each physical optimum has exactly n distinct positive sites by the exact shared-offset saturation theorem, and μ* has n distinct positive atoms, each of positive mass. Small disjoint neighborhoods of those atoms already consume all n positive sites for large B. Hence only physical blanks contribute mass in a sufficiently small fixed neighborhood of zero, and their fraction converges to the formula above.
