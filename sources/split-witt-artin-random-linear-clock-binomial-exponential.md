# A once-randomized linear clock gives exactly exponential alias decay

The [Gaussian taper on a drifting digital clock](https://github.com/eliottcassidy2000/math/blob/77a301e7d48a3bed365b5ea0bf78115bf7ad510a/research/integer-valued-triangle-artin-gaussian-taper-exponential-alias.md) is deterministic and spectrum-independent, with exp(−cN/(log N)^a) cancellation on fixed finite spectra. If one allows a **single random choice of two slopes**, a linear clock and a binomial taper give exp(−cN) for almost every slope choice, without using any observation beyond N+|s|. The clock choice stays fixed at all later precisions.

Suppose G(t)=Σ a_γ exp(iγt)+o(1), with real a_γ and Σ|a_γ|<∞. Sample (λ,μ) uniformly on [3/4,1]×[1/4,1/2]. For n=0,...,N average
```
G(λn+s) conjugate(G((λ−μ)n)) conjugate(G(μn))
```
with weights 2^(−N) binom(N,n). For fixed lag s, extend G harmlessly on bounded negative times. A frequency triple has phase ωn+γs with ω=λ(γ−η)+μ(η−κ). Its binomial multiplier is exactly
```
[(1+exp(iω))/2]^N.
```
For any nondiagonal triple, aliasing means ω∈2πZ, a countable union of lines of area zero in the slope rectangle. Countably many triples still exclude a null set. Thus for almost every slope choice the limiting comparison is Σ a_γ³ exp(iγs). For any fixed finite spectrum and any good slope choice the nondiagonal terms decay exponentially. The input o(1) still gives only o(1): binomial mass below any fixed index tends to zero and all three positive clocks tend uniformly to infinity on the retained tail. Absolute summability then handles an unbounded spectrum by fixed cutoff.

## A finite-spectrum probability certificate

Let S contain J fixed frequencies, separated by at least Δ>0. For one nondiagonal triple at least one of |γ−η|,|η−κ| is ≥Δ. Condition on the other slope. The varying term is uniform on an interval of length at least Δ/4. Its chance of lying within δ of any integer alias 2πk is O(δ(1+1/Δ)), counting the strips of width 2δ. The union bound over at most J³ triples shows that with probability at least 1−O(J³δ(1+1/Δ)), all nondiagonal terms have absolute multiplier at most exp(−c Nδ²) for 0<δ<=1, using the elementary cosine bound. This certificate is conservative; it does not need frequency-ratio independence.

A deterministic fixed (λ,μ) cannot be spectrum-independent: e.g. choose a two-frequency spectrum with nonzero gap 2π/λ, then the triple with η=κ produces an exact alias. The null-set guarantee is per fixed spectrum, not simultaneous over all spectra. Once the slope pair is fixed, its binomial-weighted measurement is an ordinary deterministic bank. The Toeplitz positivity test still applies to the same limiting signed-cube measure. Unknown spectral tails, measurement errors and Artin positivity itself are not controlled by this finite-frequency rate.
