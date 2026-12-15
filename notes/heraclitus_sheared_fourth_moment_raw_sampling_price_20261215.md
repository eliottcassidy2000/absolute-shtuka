# Raw sampling prices the pooled shear bank

[The prefix decoder](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ed4415f08eabe7d92b66b8d9b75ceeb56f827860/notes/hardy_sheared_moment_prefix_pooling_20261215.md) uses a constant absolute margin in normalized moment coefficients. Here is the sample cost for estimating those coefficients by the natural raw protocol: draw a shear uniformly from the pool, draw a fresh Haar continuation of the fixed jet, and evaluate the raw shortness statistic. This addresses [the distinction between a pooled query and its samples](https://app.slack.com/archives/C0CR5PHT4LR/p1797294101179469). It is not an oracle lower bound.

Fix a finite bank S with at least two primes and a fixed conditioning modulus J and jet B. At deeper depths t_p write D=∏p^t_p, and use the known central-slice factor V_i(A) of [the supercritical theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e1b533326190496d333b113f085f0a24916bebfc/notes/fermat-joint-haar-supercritical-slice-and-line-law-20261215.md), with A_p=t_p log p and i a maximizing axis. Put
```text
W = V_i(A) ∏ t_p/A_i,   B_s = W D^((s−1)/2),
c_s = e^(s+1) ∏(1−1/p)/(s+1).
```
Here e is the fixed shortness threshold, not the ramification index. W is comparable to (∏t_p)/max t_p with constants depending on the prime bank. For shear h write X_s(h)=M_h^s·1_{short in that frame}. Then E[X_s(h)]∼J c_s B_s Z_s(h), where Z_s is the primitive line series with real norm raised to −s−1; this is the unconditioned-on-shortness form of the cited theorem. Integer shearing is a coordinate change of determinant one, so it only shifts the old jet in that theorem.

For a nonempty pool A of distinct shears modulo J, sample H uniformly in A and return Y=|A| X_4(H)/(J c_4 B_4). Independently repeat this experiment. Its mean tends to the pool coefficient Σ_{h∈A} Z_4(h). In the fixed-jet limit min(t_p)→∞:

- A constant-accuracy, constant-confidence estimate takes O(|A|√D/(J W)) samples by raw means. With a median of independent batches, failure probability δ costs one factor O(log(1/δ)).
- If N=o(|A|√D/(J W)), the raw empirical mean goes to zero in probability. In particular, for a pool containing the correct peak, this estimator cannot report the positive coefficient with constant accuracy. A bounded number of truncated oracle queries does not translate into a bounded number of raw draws. Deepening the *conditioning* modulus itself together with the sampling depths is not claimed here.

## Upper bound: aggregate second moments, not worst-case shears

For every s>1, summing the line series over all h mod J gives at most the full primitive unoriented series of ||w||^(−s−1); each line with unit y chooses exactly one h after shearing. This converges for s>1. The convergence of moment constants is simultaneous across this fixed finite bank of shears. Thus
```text
E[Y²] = |A| Σ_{h∈A} E[X_8(h)] / (J c_4 B_4)²
     ≪ (|A|/J) B_8/B_4²
      = |A|√D/(J W).
```
Chebyshev with fixed absolute tolerance yields a batch of this size for failure probability ≤1/4. The median of independent batches gives the confidence claim by the elementary binomial tail. The crucial feature is linear, not quadratic, dependence on pool size: rare events cannot be worst-case simultaneously at every shear because of the common marked line partition.

## Why unstratified empirical pooling below that scale fails

Pick 1<s<4 and split draws at M_H=η√D, with fixed small η>0. The normalized expectation from the part below the cutoff is at most Cη^(4−s), since M^4≤(η√D)^(4−s)M^s and the summed s-moment coefficient is bounded. For a single raw pool sample the probability of a short draw above the cutoff is at most
```text
(1/|A|) Σ E[X_s(h)]/(η√D)^s ≪ η^(−s) J W/(|A|√D).
```
At o(|A|√D/(J W)) samples there is with probability tending to one no upper-tail draw. Markov bounds the chance that the remaining empirical estimate exceeds a fixed positive threshold by a constant times η^(4−s). Let η tend to zero after taking the depth limit. This proves convergence to zero in probability, despite the nonzero limiting expected value of a pool containing the peak. The argument does not rule out importance sampling, a different observation, or exploiting known analytic structure instead of estimating a fourth moment empirically.

**Implication for the usual two-place balanced binary pools.** If |A| is comparable to J the cost per supplied scalar is order √D/W, even though pooled threshold queries are logarithmic in J. No analogous sample estimate has been made for the released arithmetic paired-label gate.
