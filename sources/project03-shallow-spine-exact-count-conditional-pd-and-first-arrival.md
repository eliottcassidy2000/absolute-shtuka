# Exact piece-count conditioning changes the shallow spine’s Poisson–Dirichlet parameter

Use the already formed [finite shallow-spine crossover](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9d55a407c687426ac3163cb323efe8967ac44216/sources/project03-marked-spine-root-scale-poisson-bridge-crossover.md) with parameter c. Let K_c be its piece count. Take c→∞ and condition on the **exact** event K_c=k, where k/log c→θ in (0,∞). Then the ranked masses converge in ℓ¹ law to **PD(0,θ)**, not necessarily PD(0,2). The size of the first attached piece converges to Beta(1,θ). Its arrival time, in the coordinate 2π² times the crossover position, converges to Exp(1), independently of that size. Thus the count changes the typical winning mass without changing the first arrival clock.

The exact-count probability has a uniform local asymptotic. Put θ_c=k/log c, λ_c=2 log c. For θ_c in a compact subinterval of (0,∞),
```
Pr(K_c=k) = [1+o(1)] · e^(−λ_c) λ_c^k / [k! Γ(θ_c)].
```
The dependence on the actual k in the Gamma factor and in the Poisson mass is retained; no replacement of k by a rounded limit is needed.

## Exact-count asymptotic from the randomized Ewens representation

By the [Poissonized Ewens sampler](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e96bcb264632d930b9a2be352549b99730831719/sources/project03-shallow-spine-poissonized-ewens-and-quantitative-pd.md), conditional on the number n of labels the count has the Ewens(2) cycle law. Its distribution on n has exponentially small tails outside |n−c|≤c^(2/3). At fixed n, multiplying permutation weights by (θ_c/2)^K changes Ewens(2) into Ewens(θ_c), exactly, so
```
Pr_2(K_n=k) = (2/θ_c)^k · (θ_c)_n/(2)_n · Pr_(θ_c)(K_n=k).
```
Here (u)_n is the rising factorial. In Ewens(θ_c), K_n is the sum of independent Bernoulli variables with parameters θ_c/(θ_c+j−1), j=1,…,n. On the stated typical n range its mean is k+O(1), its variance is k+O(1), and the central lattice probability is (1+o(1))/√(2πk), uniformly. For completeness, Fourier inversion proves the last assertion: the centered characteristic function converges to the Gaussian at frequencies divided by the standard deviation; its absolute value is bounded by exp(−2 Var(K_n) sin²(t/2)) on [−π,π], giving an integrable Gaussian majorant on that scaled interval. The O(1) mean offset disappears at this scale. Stirling's formula gives (θ_c)_n/(2)_n=(1+o(1))c^(θ_c−2)/Γ(θ_c) uniformly. Combining these estimates with Stirling for k! proves the displayed asymptotic. The discarded n tails are negligible even relative to an atypical count, since the main term is c^(−O(1)) uniformly on the compact parameter range.

This sharpens [the count’s Gamma-corrected Poisson law](https://github.com/eliottcassidy2000/math/blob/1c5641d7e3af62a99429e778ca8e5db6a3e54d15/research/heraclitus-project03-shrinking-spine-piece-count-mod-poisson.md) by giving probabilities of exact atypical counts, without an analytic continuation bound on a full saddle circle. For classical context, see [the work on precise deviations of generalized Ewens cycle counts](https://www.numdam.org/article/AIHPB_2013__49_4_961_0.pdf); the Poissonized shallow-spine conditioning below uses the crossover density, not an identification of its spatial marks with ordinary permutation data.

## Size-biased insertion transfers an exact count to a smaller mass

Write H_c(a)=2(1−e^(−ca))/a, Z_(c,k)(r)=H_c^{*k}(r)/k!, and Z_c(1)=2c+c². Take j pieces successively by size bias, with masses a_i and residual R_i=1−Σ_(v≤i)a_v, R_0=1. On the open simplex their conditional density is
```
[Z_(c,k−j)(R_j)/Z_(c,k)(1)] ∏_(i=1)^j [a_i H_c(a_i)/R_(i−1)].
```
This follows by choosing ordered named pieces in the symmetric density; the falling factorial cancels the change from k! to (k−j)!. Scaling a summand gives Z_(c,k−j)(R) = Z_(cR,k−j)(1)/R. For R in a compact subset of (0,1], the local probability formula gives
```
Pr_(cR)(K=k−j)/Pr_c(K=k) → R^(θ−2) (θ/2)^j.
```
Indeed the Poisson means differ by 2 log R; the shifted factorial ratio contributes (θ/2)^j and the mean shift contributes R^(θ−2). The Gamma ratio tends to one. The ratio of the unmarked density normalizers, including the scaling factor 1/R, tends to R. Also a_i H_c(a_i)→2 in the simplex interior. Thus the limiting density is
```
θ^j R_j^(θ−1) / ∏_(i=1)^j R_(i−1).
```
After dividing each choice by its previous residual, this is the density of j independent Beta(1,θ) stick breaks. The limiting density integrates to one, so convergence on compact interiors leaves no boundary mass. The residual expectation after j choices tends to (θ/(1+θ))^j. Truncating the tail by its residual mass proves convergence in ℓ¹ of the size-biased vectors and then of the ranked vectors, since sorting does not increase ℓ¹ distance. For example, the chance that two independent mass samples pick the same piece tends to 1/(1+θ); it is 1/3 only at the usual θ=2.

## Exact count leaves the first arrival rate unchanged

Given the finite masses, in the coordinate z=2π²ρ each attachment mark has law Exp(rate a_i) truncated to [0,c], independently. This remains true when conditioning on the count. For a discarded part of mass a, at a fixed time w≤c its chance to arrive by w is at most w(a+1/c), since 1/(1−e^(−x))≤1+1/x. Thus the chance any piece outside the first j size-biased pieces arrives by w is at most w(E R_j+k/c). This vanishes in the successive limits c→∞ and j→∞. The first j marks converge to independent exponential marks conditional on their limiting masses. In the full limit the rates sum to one. The minimum is therefore Exp(1), independent of the winning index given the masses, and the index is sampled with probabilities equal to the masses. The unconditional winner size is the first Beta(1,θ) stick break. This concerns the first member of the crossover partition, not the tiny higher-mode dust in the original spine.

## Provenance and limits

Three underused draws: the [March Cayley address system](https://github.com/eliottcassidy2000/math/blob/9b16836a987cb1df8c0547d7e9fcd99a2a8154a4/05-knowledge/results/address_applications_s112.out) motivates passing from scale c to log c but provides no probabilistic implication; [October Camion counts](https://github.com/eliottcassidy2000/math/blob/f002fc425336929fc598f6d304ae4a067d651f6c/01-canon/theorems/THM-4746-camion-pseudoprimes-strong-tournament-counts-are-quasi-periodic-mod-p-korselt-criterion-carmichael-numbers-and-the-triangle.md) distinguish the exact integer count from a coarser read, suggesting conditioning on K=k rather than merely its normalized limit; [December Eisenstein book fibers](https://github.com/eliottcassidy2000/math/blob/9c708cb72b036a3cd363e1dd8f10aca90977e42a/05-knowledge/results/riemann_erdos1033_600_eisenstein_book_fibers_log_normal_20261212.md) supply the warning that sampling over fibers and sampling over their configurations give different answers. The marked-path atlas provides the reason not to discard spatial coordinates when taking the mass limit. This note starts from the crossover law, then conditions and takes c large. It neither exchanges those limits with the original finite bank nor proves any arithmetic statement about the Lean construction.
