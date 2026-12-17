# The logarithmic wall Fourier endpoint has a Tauberian converse

The [forward endpoint law](https://github.com/eliottcassidy2000/math/blob/feb0f274bcc494a4c88ea240eb26dad8b3974364/research/artin-wall-fourier-endpoint-counting-laws.md) says that the Gaussian-subtracted decay detects logarithmic accumulation. It has an exact converse, with no a priori counting asymptotic.

Let (b_i) be a nonzero square-summable profile of positive weights. Write F(x)=∫₀¹ exp(ixu²)du, K(x)=−log |F(x)|², D(t)=Σ K(tb_i), and N(u)=#{i:b_i≥u}. Suppose the exact residual satisfies
```
D(t) ~ A (log t)^γ,  A>0.
```
Then γ≥1 and
```
N(u) ~ Aγ (log(1/u))^(γ−1).
```
For γ=1 this forces a finite profile with exactly A weights, so A is a positive integer. If D(e^T)=A T^γ+O(T^(γ−δ)) for δ>0, the count has error O(T^(γ−1−min(δ,1)/2)) at u=e^−T. No arithmetic interpretation is used.

## Proof

Put M(T)=N(e^−T). The kernel is nonnegative, K(x)=O(x²) for 0≤x≤1, and K(x)=log x+O(1) for x≥1, as in the forward law. One nonzero weight already forces γ≥1. At e^(2T), every weight counted by M(T) contributes at least T−C, so the residual upper bound implies M(T)=O(T^(γ−1)).

For weights at least e^−T, the sum of log(e^T b_i) is the integral of M(s) over s≤T, starting at any fixed s₀ below the first weight threshold. The approximation by K costs O(M(T)). For the smaller weights, split their log-thresholds into unit intervals past T. The x² upper bound gives an error at most a constant times Σ_{j≥0} e^(−2j)M(T+j+1)=O(T^(γ−1)). Therefore
```
I(T):=∫_(s₀)^T M(s) ds = D(e^T)+O(T^(γ−1)).
```
Since M is nondecreasing, the backward and forward difference quotients of I over relative length εT bracket M(T). Substitute I(T)~AT^γ, send T→∞, then ε→0. This gives the converse. In the quantitative version put η=min(δ,1) and use interval length T^(1−η/2). Taylor error and the I error divided by interval length are both O(T^(γ−1−η/2)). For γ=1 integer-valued monotonicity makes the count eventually constant.

Example: a squared-log residual A(log t)² forces N(u)~2A log(1/u). At a discrete geometric profile this recovers the exponential spacing rate from Fourier data, without imposing it during the inversion. The argument does not claim a converse at the critical square-summability endpoint.

Archive contrasts: [finite cumulant reconstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cc00c07fc1e56d20cd1c3a4a84d1f90e08645400/research/artin-wall-finite-cumulants-sharp-profile-budget.md) recovers the individual visible weights under sparsity rather than an accumulation law; [two-grid calibration](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1cf41da57d1e1df0d5c387324991cbaf2fcfc5ad/research/artin-two-grid-calibration-stability.md) also balances a deterministic difference-quotient error against loss of precision; [the Pascal endpoint census](https://github.com/eliottcassidy2000/abstract-structures/blob/4c0ae6303f23f42a281e4d012a5dc20c7c03a57c/research/gilbreath-pascal-plateau-endpoint-exact-extremizer-census.md) counts labelled finite masks, not spectral asymptotics. This is an inverse statement for the exact scalar limiting law, not finite-sample reconstruction or a change to the Lean arithmetic grid.
