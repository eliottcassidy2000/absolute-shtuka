# A shared noise mode can force one blank frequency read, and never more than one extra site

This extends the [all-budget scalar saturation theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9003cf079ca576ff946319ce427820b52b453a6f/research/artin-replicated-optimal-design-exact-saturation-all-budgets.md) to a *specified* noise model. It does not assert that this covariance occurs in the Artin source. The archive mechanism is [B02, missed interaction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md): preserve the shared direction, not only single-read variances. [A06 in the same atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) is the parallel distinction between a common comparison and independently optimized comparisons.

## Exact support theorem

Write f(x)=x^α(1,x,…,x^(n−1)) for α>0 and x∈[0,1]; e selects the final coefficient. Take B≥n observations with covariance I+λ11ᵀ, λ≥0. Equivalently add an independent common random offset of variance λ to unit independent errors. Minimize
`Σ a_j²+λ(Σ a_j)²` subject to `Σ a_j f(x_j)=e`, over weights and sites.

Every optimal design uses exactly n distinct positive sites, one of them 1. The only possible additional distinct site is 0, a blank that reads the offset but no signal.

Existence: with C=I+λ11ᵀ and F having columns f(x_j), the extended optimal value is the lower semicontinuous supremum over v of 2eᵀv−vᵀFC⁻¹Fᵀv on the compact design cube. It is finite at a design of n distinct positive sites. Such sites are necessary for estimability: if fewer are present, a monic degree-(n−1) polynomial can vanish at all of them. Conversely they guarantee full rank by the Vandermonde determinant.

At an optimizer the normal equations are a_j+t=f(x_j)ᵀv, with t=λΣ a_j. No a_j can be zero: deleting that read leaves the same optimum and the remaining design still estimates e, hence has full rank. Keeping those weights, move the deleted read to a y with f(y)ᵀv≠t. Such a y exists since f(0)=0 and full rank rules out an identically zero response. Give that read weight ε and change the retained weights by εb with Σ b_i f(x_i)=−f(y). The derivative of the cost at zero is 2(t−f(y)ᵀv), so one sign of ε strictly improves the design.

Differentiate the optimized variance in a single interior x_j. The result is −2 a_j f′(x_j)ᵀv, by differentiating the constraints and applying the normal equations. Thus every distinct interior positive site is a root of αP+xP′, where P(x)=v_0+…+v_(n−1)x^(n−1). This is a nonzero polynomial of degree at most n−1 since α>0 and v≠0. Counting roots and imposing full rank force n−1 distinct interior sites and endpoint 1. No asymptotics are used.

## Exact quota problem, and when a blank is necessary

For distinct positive sites x_1<…<x_n=1, set w_i=x_i^(−α)/Π_(h≠i)(x_i−x_h) and S=Σw_i. The signal constraints fix the total weight w_i on every site by interpolation. With positive-site quotas k_i and z=B−Σk_i blanks, the exact loss is
```
Σ_i w_i²/k_i + λ S²/(1+λ z).
```
Indeed the optimal total blank weight is −λzS/(1+λz), shared evenly. All optimization is over those quotas and n−1 positive coordinates. The sum S is not zero: it is the divided difference of x^(−α), so its magnitude is at least (α)_(n−1)/(n−1)! by the divided-difference mean-value formula, with equality not needed here. For B≥n+1 and sufficiently large λ every optimizer takes a blank: no blank incurs at least λ[(α)_(n−1)/(n−1)!]² while any fixed legal design using a blank has uniformly bounded variance. For λ sufficiently small, no optimum uses a blank: at λ=0 dropping a blank and duplicating any positive site of nonzero weight strictly improves variance, and the compact class of designs containing a blank has its own strictly higher minimum at λ=0. The monotonicity of variance in λ and a fixed no-blank minimizer at λ=0 preserve that gap for small λ.

## Two sites, sine exponent α=1: sharp constant and exact finite hits

At (x,1), the weights are −1/[x(1−x)], 1/(1−x), and the weight needed to cancel their sum is 1/x. For λ>0 the formula treats z+1/λ as the effective quota for that last weight. Cauchy–Schwarz therefore gives the bound
```
V ≥ (2/[x(1−x)])²/(B+1/λ) ≥ 64/(B+1/λ).
```
Equality holds exactly when x=1/2 and (z+1/λ,k_1,k_2)=(1/4,1/2,1/4)(B+1/λ) are feasible physical quotas after subtracting 1/λ from the blank quota. For example λ=1 and B=4m−1, m≥1, have exact minimum 16/m at (z,k_1,k_2)=(m−1,2m,m). For all fixed λ>0, rounding the proportional quotas at x=1/2 gives V=64/(B+1/λ)+O_λ(B^−3) as B grows; the linear rounding term vanishes because the effective quota errors sum to zero. At λ=0 the independent-noise model instead has V∼16/B. Thus λ→0 and B→∞ do not commute for B times the optimal variance.

This is a result for the limiting scalar experiment on [0,1], not a claim that the arithmetic frequency grid includes a blank or has rank-one shared covariance. A practical scope test is whether a candidate common-mode calibration measurement has zero modeled signal and the same offset as the signal reads.
