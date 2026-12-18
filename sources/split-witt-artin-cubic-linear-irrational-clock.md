# Cubic Artin sign readout with linear time arguments

The [quadratic-clock triple correlation](https://github.com/eliottcassidy2000/math/blob/96d6a863941698740632680e5f8983a7365522e5/research/integer-valued-triangle-artin-cubic-correlation-and-fault-tolerant-toeplitz.md) recovers the signed cubed divisor weights after the divisor-location test. Its latest time argument is of order T² when averaged through T. There is a deterministic linear-window replacement if we average over an interval of slopes.

Let G(t)=Σ_γ a_γ exp(iγt)+o(1), with real a_γ and Σ|a_γ|<∞, as in the filtered Artin response. For fixed lag s set
```
H(s)=lim_(T→∞) (1/T) ∫_0^T ∫_1^2
   G((1+u)t+s) · conjugate(G(t)) · conjugate(G(ut)) du dt.
```
Then H(s)=Σ_γ a_γ³ exp(iγs). All input times are at most 3T+|s|, instead of T²+T+|s|. In the conductor variable x=exp(t), the largest sample size is only on the scale X³ for X=exp(T), rather than exp((log X)²+log X). The integral now uses two averaging variables, not one.

## Proof and finite-slope warning

For every t outside a fixed initial interval all three times tend to infinity uniformly in u, so replacing G by its limiting almost periodic response costs o(1) in the average. Absolute summability allows termwise averaging. The phase on the three frequency names γ,η,κ is
```
[(γ−η)+u(γ−κ)] t.
```
For fixed u the normalized t-average tends to zero unless that bracket is zero. If γ≠κ the exceptional u is a singleton and has no weight in the slope average. If γ=κ only η=γ survives. The diagonal has the asserted signed cube weight. Dominated convergence handles both the slope integration and the infinite frequency sum.

In fact almost every single u in [1,2] works for a fixed response: the countably many nondiagonal triples exclude at most countably many slopes. Merely choosing one predetermined irrational slope does not give a spectrum-independent guarantee, since an unknown spectrum can have its frequency ratios tuned to that number. The interval average avoids that hidden resonance with no assumptions on the ordinates. The same proof can be implemented as independent uniform sample points (t,u), if a statistical sampling comparison rather than a deterministic integral is wanted.

## Comparison constraints

The dyadic Toeplitz test and its entrywise-error certificate from the quadratic-clock result apply without change because the limiting H is identical. On a degree grid of vanishing logarithmic mesh, interpolating the underlying filtered response preserves the same limit: the limiting frequency series is uniformly continuous and the vanishing additive error is uniform beyond a fixed time. At a fixed finite frequency cutoff, each nondiagonal contribution has the usual linear-average decay away from a narrow interval of slopes around its possible resonance; no frequency-separation-free convergence rate is asserted. This is a more economical time window for the signed comparison, not a proof of its positive semidefiniteness or Artin holomorphy.
