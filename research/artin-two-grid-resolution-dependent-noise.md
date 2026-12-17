# Resolution-dependent noise changes the optimal Artin grid pair

Keep the smooth scalar two-parameter family and exact optimizer of the [bounded-noise calibration theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3438dad9514632c74f5a3a221373d97e9c31a655/research/artin-two-grid-calibration-sharp-noise-amplitude-penalty.md). The coarse mesh is μ=W/R. Now allow error at most η t^p on each endpoint of the grid with mesh μt, for t=R/R'≤1, where 0≤p<1 and η/μ²→0. No independence of errors is assumed.

Put a=1−p. Let t_* be the unique positive solution

    1−((a+1)/a)t_* = t_*^(a+1)/a,

in (0,a/(a+1)). Then observing a coarse grid and a finer grid with R'/R→1/t_* is asymptotically as good as observing *all* finer grids. With unknown amplitude the sharp minimax absolute error in m is

    (4/5+o(1)) η / (μ² s_- ||K₀||∞ · E_p),
    E_p=t_*^(a+1)/a.

Here s_- is the lower end of the allowed positive amplitude interval. Relative to known amplitude at s_-, the penalty is 1/E_p. With resolution-independent noise p=0 this recovers the penalty 3+2√2. With square-root noise decay p=1/2, the best ratio is **exactly four**, and the penalty is **exactly four**: t_*=1/4, E_p=1/4.

## Weighted two-read geometry

After dividing each observation by its noise factor t^p, a joint parameter displacement (δm,δs) gives leading endpoint change
`(5/4)μ²s K₀ [t^(a+1)δm − t^a δs/((5/4)μs)]`.
The best uniform hiding of a unit shift in m is consequently the single-parameter problem

    min_u max_(0≤t≤1) |t^a(t−u)|.

We can restrict u to [0,1]: projecting u onto this interval weakly reduces every absolute residual. On the positive branch the maximum is 1−u at t=1; the negative branch has its unique extremum at t=a u/(a+1) with magnitude u/(a+1)·(a u/(a+1))^a. The branches are strictly decreasing and increasing in u, respectively. They meet exactly once. Substituting t_*=a u/(a+1) gives the stated equation; at those two t-values the residuals are opposite and equal. The same u therefore proves a lower bound even on the full grid bank.

For a direct matching upper bound, compare the coarse endpoint and a fine endpoint at a quantile within O(μ) of a maximizer of |K₀|, and subtract 1/t times the fine reading from the coarse read to eliminate the first-order amplitude. Its leading m derivative is (5/4)μ²s K₀(1−t) and its noise bound is η(1+t^(p−1)). The ratio is optimal at t=t_*: indeed E_p=(1−t_*)/(1+t_*^(−a)) by the defining equation. For the nonlinear forward model this calculation bounds the diameter of the consistency set. Integrate the exact finite derivative along the segment between two feasible pairs; the coarse read first gives |δs|=O(η/μ+μ|δm|), so the residual amplitude derivative of the difference, O(μ²), is absorbed into the main m derivative. Taking the feasible m-midpoint gives the stated asymptotic upper bound.

For the matching lower bound, take the exact optimizer forward map on the curve ds/dm=(5/4)μs_- u, starting within O(η/μ) above s_-. The finite-optimizer derivative errors at mesh μt are O((μt)³) in m and O((μt)²) in s. After dividing by t^p the combined error remains O(μ³) uniformly over all finer grids. Thus two values separated in m by twice the stated minimax error, with an asymptotically vanishing discount, have overlapping observation boxes on *every* grid at once. No asymptotic bias term is compared directly to η.

The marked overlap is the common direction of the nuisance displacement. Resolution-dependent noise changes how the two endpoints of its residual are priced, so four wins in the square-root case although two and three were tied under equal noise. This is the scalar inverse problem only.
