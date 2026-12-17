# The uniform Artin estimate improves to 447Δ

Use the original grid, normalization and microcell estimates from the [449Δ derivation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e10cb7f334e5a49f6753696066556ff28e60217e/research/artin-uniform-bin-449-delta-trapezoid-slack.md). The kernel bound Δ²/8 there can be replaced by its actual mean Δ²/12 for the rational terms.

On each bin, h'' is convex for h(x) proportional to (u+x)^(-1) or (u+x)^(-2), with nonnegative coefficient. The symmetric average of h'' at points equidistant from the center increases with distance from the center. The symmetric trapezoid kernel K(t)=t(Δ−t)/2 decreases with this distance. Their covariance is nonpositive, as seen by integrating (K(s)−K(t))(H(s)−H(t)) over the half-bin squared, where H is the symmetric average. Consequently ∫K h''≤(Δ²/12)∫h''. Summing the cells gives the new slope correction.

The harmonic endpoint constant in that proof changes from 17/256 to A₀=25/384, and the inverse-square multiplier from 73/64 to B₀=109/96. In the proof's notation the remaining A-term divided by Au is bounded by
```
u λ/2 + A₀ + (B₀−1/M)L + ε exp(−1/2)[(9/4)L+25/8].
```
As there, use εM≤5/8, exp(−1/2)<5/8 and L≤λ+log4−1/M. The residual over A₀+B₀(λ+log4) is at most [(625/512−B₀)−31L/256]/M<0 since L>2. Also log4<111/80 and λ>8/5. These give
```
(uλ/2 + A₀+B₀(λ+log4))/(uλ+1)
 ≤ 1/2+B₀ + (A₀+B₀(111/80−1)−1/2)/(13/5)
 < 819/500.
```
For the first inequality separate 1/2, bound the positive remaining numerator over uλ+1 by its value at u=1, then use the positive rational upper bound on the residual. The δ and constant terms still satisfy the earlier 49/32 bound. Thus the envelope sum costs at most (819/500)H.

In the assembly, the leading c₁⁻² coefficient is 640(819/500)q<447 (with q<4261/10000). The stand-alone rounding remainder (25/4)q² and the c₁⁻¹ coefficient 320q are separately below 447, so their original (|G|+1) budget also fits. This changes only the paper estimate, not the hypotheses or the Lean file.

Geometrically the improvement uses where curvature is largest: the trapezoid kernel favors the middle, while the even part of the rational curvature favors the ends. Replacing one with its maximum loses that anti-correlation.
