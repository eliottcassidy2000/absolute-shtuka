# Sharp two-read premium with unequal level prices

Consider [Hardy's finite abelian quotient model](hardy-project11-two-level-all-host-finite-quotient-premium.md) with kernel size K and nontrivial coarse quotient. Use the same per-edge base weights, but multiply all coarse prices by λ>0 and fine prices by μ>0. The sharp joint-to-separate ratio is
$$
\frac{(\lambda+\mu)^2}{\lambda^2+\mu^2+(1+1/K)\lambda\mu}.
$$
In particular the worst relative pricing is λ=μ. A balanced pricing need not maximize absolute dollar excess, which is a different scale-dependent question.

For separate unscaled optima A,B, take the fine optimum with coarse failure weight O. Its joint cost is μB+λO. Hardy's random lift repairs old coarse error weight x with expected saving (λ+μ/K)x; new error weight z increases cost by at most (λ+μ)z. From A=O−x+z and x≤O, the adjusted cost is at most μB+(λ+μ)A−μO/K. Comparing the two candidates and using O≤B yields
$$
C \le \mu B+\min\left(\lambda B,\frac{\lambda(\lambda+\mu)}{\lambda+\mu/K}A\right).
$$
Divide by λA+μB. When B>0 the maximum is at A/B=(λ+μ/K)/(λ+μ), giving the claimed expression. When B=0 both costs vanish.

To attain it, take one coarse class with K equal fine-bin masses totaling x, and a different class with one fine-bin mass y=x(λ+μ/K)/(λ+μ). The independent costs are A=y and B=x. For the common optimum a lift in the first class costs λy+μ(y+x−x/K), while the singleton class costs (λ+μ)x; these are equal by construction. The example can be realized by internally disjoint paths. If edge prices must be integers and the necessary ratio is irrational, approximation gives the same sharp supremum. This result compares exactly two requested levels, without pricing any intermediate digits.
