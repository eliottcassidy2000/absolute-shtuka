# Sharp finite-grid noise in scalar Artin calibration

The [two-grid reconstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1cf41da57d1e1df0d5c387324991cbaf2fcfc5ad/research/artin-two-grid-calibration-stability.md) has error O(1/R+R²η). The noise power R² cannot be improved even when the centered shape is known exactly. Moreover allowing just its **amplitude** to be unknown increases the sharp noise constant by a factor of six. This is deterministic endpoint noise, with W and physical X fixed, and only a scalar inverse result.

Fix a smooth mean-zero nonzero shape k₀ on [0,W], and set K₀(z)=∫₀ᶻ k₀. Put c=m+s k₀ with s in a fixed positive compact interval [s₋,s₊] with nonempty interior; take m in a compact interval of positive length for which c stays nonnegative. Normalize g proportional to exp(mz+sK₀(z)) by ∫g=X. That normalization cancels out of all cell costs. Observe all the optimal mass endpoints at R and 2R, each with arbitrary absolute error ≤η. Put μ=W/R and assume positive η with η/μ²→0. Minimax means worst absolute error infimized over estimators, with arbitrary bounded errors.

* If s is known at a fixed value s₀, the sharp minimax error is
  `(4/5+o(1)) η / (μ² s₀ ||K₀||∞)`.
* If only k₀ is known and s is unknown in [s₋,s₊], the sharp minimax error is
  `(24/5+o(1)) η / (μ² s₋ ||K₀||∞)`.

In particular this lower bound also applies if the entire centered profile is unknown and the class contains this family. It is not a noise lower bound for a controller that also receives an exact endpoint ratio or uses original arithmetic correlations.

## Differentiate the finite optimizer, not an asymptotic error term

Let Z_λ(t) be the exact optimal mass endpoint at uniform quantile index t; λ is μ or μ/2. Use the Hessian result and the [second quantile mesh](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9894446e21337529f61f2f6372d15d58f35de730/research/artin-adaptive-mesh-fifth-order-retuning-law.md). The optimizer is unique, interior and differentiable on the compact parameter rectangle for all large R, by the strictly positive fixed-total Hessian and the finite-dimensional implicit function theorem. In its cells
```
ell_i = λ − λ² s k₀(t_i) + O(λ³),    z_i=t_i+O(λ),
t_i=iλ.
```
The two endpoint derivatives, uniform in matched indices and parameter values, are
```
∂m Z_λ(t) = (5/4)λ² s K₀(t) + O(λ³),
∂s Z_λ(t) = −λ K₀(t) + O(λ²).
```

Here is a direct proof of the first, to avoid differentiating a uniform remainder without justification. The cell cost F=ell²+c ell³+d ell⁴+O(ell⁵), where d=c'/3+7c²/12, is smooth in (m,s) by its integral formula. The explicit derivatives are
```
∂m F_ell = 3ell² + (14/3)c ell³ + O(ell⁴),
∂m F_z   = (7/6)c' ell⁴ + O(ell⁵).
```
At fixed lengths, the latter contributes a tail sum (7/6)λ³[c(W)−c(t_i)]+O(λ⁴) to the mixed full gradient. Expanding the former and projecting away constants leaves −(5/2)λ³ s k₀(t_i)+O(λ⁴) entrywise. Multiplying by the negative inverse of the projected Hessian 2I+O(λ) gives ∂m ell_i=(5/4)λ³ s k₀(t_i) up to an error O(λ^(7/2)) in Euclidean norm. Prefix summation costs at most O(λ^(-1/2)); the quadrature and the discrete centering add only O(λ³). For s the analogous derivatives are ∂s F_ell=3 k₀ ell²+O(ell³) and ∂s F_z=k₀' ell³+O(ell⁴). Together they leave 2λ² k₀(t_i)+O(λ³) after projection, proving the second endpoint derivative by the same argument.

## Geometry of the sup-norm error ball

Choose a coarse index t near a point maximizing |K₀|; both grids have this quantile. With s known, its coarse endpoint is locally monotone in m with derivative magnitude (5/4)μ² s₀ ||K₀||∞(1+O(μ)). Every other endpoint in either grid has at most that magnitude up to O(μ³). So the feasible m diameter is at most twice the stated error, and two interior values at that separation have intersecting error boxes. Taking the midpoint of the feasible diameter gives the matching upper bound.

With s unknown, two feasible parameter values differ by (δm,δs). They have endpoint distance at most 2η in each observation. From the coarse read and its s derivative one gets
`|δs| = O(η/μ + μ|δm|)`.
Now take the combination Z_μ−2Z_(μ/2) at the matched index. Its m derivative is (5/8)μ²sK₀(t)+O(μ³), while its s derivative is O(μ²). Integrate along the parameter segment and use the preceding bound on δs; the possible noise in the combination is 6η. Thus the m-projection of the consistency set has diameter at most
`(48/5+o(1))η/(μ²s₋||K₀||∞)`.

For the matching lower bound, at s near s₋ move along ds/dm=(25/24)μ s₋. On this curve the leading derivatives of the two endpoint vectors per unit dm become **opposite and equally small**, +5μ²s₋K₀/24 on the coarse grid and −5μ²s₋K₀/24 on the fine grid. All their remainders are O(μ³) uniformly when starting O(η/μ) above s₋, since η/μ²→0. Two parameters separated by (48/5−o(1))η/(μ²s₋||K₀||∞) then have intersecting error boxes; put the observed data at their componentwise midpoint. This proves the lower bound at arbitrarily small positive η, with no μ³ noise floor. Unlike estimating by a truncated reconstruction, this finite-family inverse argument need not charge a deterministic discretization bias when η=0.

Archive transfers from the [observation atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md): the common normalized scale mark (A10) fixes which nuisance direction is allowed; the two named pencil entries (A09) keep both grid readings before projection; and the paired shore budget (C14) charges the shared movement just once. Here the exact factor six comes from equioscillating that common amplitude movement between the two nested grids, not from treating their measurement errors as independent.

## Choosing grids: no collection beats the best pair

More generally, if the fine grid has R' bins with R'/R→ρ>1, the sharp unknown-amplitude penalty relative to one known-amplitude coarse grid is ρ(ρ+1)/(ρ−1). For the upper bound use the same two-endpoint difference with coefficient ρ_R=R'/R in place of 2. Match indices to within O(μ); exact nesting is unnecessary because the coefficients K₀ differ by O(μ), and all bounds compare changes of known forward data at the two respective indices. The m derivative is (5/4)μ²sK₀(1−1/ρ_R)+O(μ³) and the error diameter is at most 2(1+ρ_R)η. For the lower bound choose the common amplitude displacement proportional to (ρ_R²+1)/(ρ_R(ρ_R+1)) times (5/4)μs₋, which balances the two derivatives. The best real ratio is 1+sqrt(2), with penalty 3+2sqrt(2), slightly smaller than six; the integer nesting ratios 2 and 3 tie at six.

In fact **even observing every grid finer than the coarsest one cannot improve** on a pair at the best ratio, under the same per-endpoint bounded-noise model. Let t=λ/μ range throughout [0,1]. In the hard family choose ds/dm=(5/4)μs₋ u with u=2(sqrt(2)−1). At each grid the leading derivative is then (5/4)μ²s₋K₀·(t²−ut). The sup absolute value of t²−ut on [0,1] is exactly 3−2sqrt(2); its two equal extrema of opposite sign occur at t=1 and t=sqrt(2)−1. The derivative remainders are uniformly O(μ³) over all these grids. The same intersecting-box proof supplies the universal lower bound, and the optimal pair attains it. In particular this improvement does not require any assumption of random noise or gains from averaging many resolutions.
