# Two critical exponents in resolution-dependent Artin calibration

Extend the [weighted Artin grid pair](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8f554fd8ff5aadbb1c1a3de8933bdc2757806fe0/research/artin-two-grid-resolution-dependent-noise.md) beyond 0≤p<1. Keep its scalar two-parameter family c=m+s k₀, and the same bounded absolute endpoint noise ηt^p at relative mesh t=R/R', with η/μ²→0 for μ=W/R. A finer-observation cap admits t∈[τ,1]; τ=0 below means access to all finer finite grids. Let

    H = (4/5) η/(μ² s₋ ||K₀||∞)

be the benchmark with known amplitude at s₋ and only the coarse grid. We do not assume independent noise.

## All finer grids: the two transitions

* At **p=1**, the sharp minimax error is (2+o(1))H. The best pair uses the coarsest grid and a grid whose relative mesh tends to zero; no fixed positive fine mesh attains that constant.
* For **1<p≤2**, the sharp error is (1+o(1))H. Reading arbitrarily fine endpoints identifies the nuisance amplitude **exactly**, but still cannot improve the leading bound for m over a calibrated coarse read.
* At **p>2**, access to all finer grids identifies both parameters **exactly**, even at nonzero fixed η and μ. In fact this noiseless limit recovers the whole nonflat scalar profile from those grids, without knowing its shape in advance.

These thresholds use the derivatives and endpoint expansion already established. As λ=μt tends to zero, the first correction (Z_λ−z)/λ has noise at most η t^(p−1)/μ, which vanishes exactly when p>1. Thus K=sK₀ can then be recovered by matched limits (every z is approximable by mesh indices and the nominal coordinate is subtracted). For p>2 the second correction has noise η t^(p−2)/μ²→0. Its recovered field H₂(z) and the first field K determine the mean by the [integrated two-digit identity](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1cf41da57d1e1df0d5c387324991cbaf2fcfc5ad/research/artin-two-grid-calibration-stability.md); if K=0 the actual exponential family remains invisible. For 1<p≤2, fix s=s₋ to get a noise lower bound: after dividing by t^p the m derivative is (5/4)μ²s₋K₀·t^(2−p)+O(μ³), whose largest size over the entire bank is at most (5/4)μ²s₋||K₀||∞(1+O(μ)). Together with the calibrated coarse read this proves sharpness.

At p=1 the weighted derivative residual of a joint displacement is proportional to t−u. Its sup norm on [0,1] is minimized at u=1/2 and equals 1/2. The same amplitude curve gives intersecting noise boxes on *all* finer grids, including ones with arbitrarily small t, because the divided remainders remain uniformly O(μ³). The upper bound takes t→0 in the coarse-minus-(1/t)-fine read, whose total noise is 2η and whose leading mean-slope coefficient tends to the full coarse coefficient. Fine indices can be matched within O(μt), so the difference still has only O(μ²) residual amplitude sensitivity.

## Finite refinement cap: an exact switch at p=2

For fixed 0<τ<1 and p≥1 the minimax error is (1+o(1))H/E, where

    E = min_u max_(τ≤t≤1) |t^(1−p)(t−u)|.

Both the derivative lower bound and the finite-model inverse upper bound are sharp. In the latter read two endpoints at the opposite-signed extremal resolutions, eliminate the shared amplitude with their resolution ratio, use the coarse or either selected reading to bound δs=O(η/μ+μ|δm|), and absorb the residual amplitude sensitivity O(μ²)|δs|. Since τ is fixed all differentiated errors after weighting are uniformly O(μ³). Integrality of R' changes fixed resolution ratios by o(1).

For **1≤p≤2** use both endpoints t=τ and t=1:
```
E=(1−τ)/(1+τ^(p−1)).
```
On t≤u the negative magnitude grows toward the finest grid; on t≥u the positive branch is increasing. Balancing the two endpoints gives the formula.

For **p>2** let v_* be the unique solution >1 of
```
v_*−1 = ((p−1)/(p−2)·v_*)^(1−p) · v_*/(p−2),
B_* = (p−1)/(p−2)·v_* .
```
If 1/τ≤B_*, the same two physical endpoints are optimal and the same E formula applies. If 1/τ≥B_*, use **the finest grid and a grid B_* times coarser in mesh**, at t=τ and t=τB_*:
```
E = τ^(2−p)(v_*−1).
```
To see the switch, write t=τr, u=τv. On r∈[1,1/τ] the negative extremum sits at r=1; the positive branch reaches its unconstrained maximum at r=((p−1)/(p−2))v. The two maxima are opposite in monotonicity as v varies. If the unconstrained balancing point is in the allowed interval, it gives the second formula. Otherwise the balancing positive extremum is the coarsest physical grid, since an interior extremum satisfying the balance would necessarily be the same unique v_*. The cases agree at equality. In particular for **p=3**, B_*=1+sqrt(2); the same ratio that solves the flat-noise comparison now works from the *fine* end of the available grid bank.

For p<1 and a finite cap, the earlier optimum is unchanged if its selected fine mesh t_*≥τ; otherwise both physical endpoints give the preceding endpoint formula. This is a bound for the scalar inverse problem, not a claim about stochastic noise, sampling arithmetic bins, or what a Lean proof licenses.

Three archive transfers from the [observation atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md): the finite-precision scale mark (A10) separates a direction that becomes noiseless on refinement from one that does not; the two coupled pencil entries (A09) must be normalized at their actual observation scales; the first-hit endpoint test (C13) distinguishes a stationary extremum that exists from one beyond the available boundary. The critical powers 1 and 2 are respectively the orders at which the amplitude and calibration actually enter the scalar endpoint tape.