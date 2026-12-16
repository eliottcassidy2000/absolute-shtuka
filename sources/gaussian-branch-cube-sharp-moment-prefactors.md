# Sharp moment prefactors, including the first-moment endpoint

Keep the variance-one Gaussian branch count Z_d and μ_q=E|√2 cos(2πY)|^q from the [moment exponent theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/dfd6dc57b1076ce9628a9d3efe1a65d1c3ccc89a/sources/gaussian-branch-cube-exact-all-moment-exponents.md). Its bounded prefactors at q>1 have an exact limit, and its O(d) endpoint loss is necessary:
```
lim E|Z_d|^q / μ_q^d
  = E|cos(2πX)|^q · (4/π)^q · (1−2^(−q)) ζ(q),   q>1.
E|Z_d| = Θ((d+1) μ_1^d).
```
At q=2 and q=4 the first constant is 1, agreeing with the exact variance and leading rectangle count. At q=1 the harmonic sum diverges, and exponentially many distinct frequencies can still contribute nearly additively to absolute mass.

## Different harmonics are asymptotically disjoint in moment mass

For positive odd k write the real paired harmonics as V_k=4 fhat(k) A_k cos(2πkX), after translating the center if necessary, with A_k=∏_j √2 cos(2πkY_j). Then E|V_k|^q/μ_q^d=|4 fhat(k)|^q E|cos(2πX)|^q. For k≠l and 0<δ<q, strict Hölder gives
```
E |√2 cos(2πkY)|^(q−δ)|√2 cos(2πlY)|^δ < μ_q,
```
since the two magnitudes are not proportional almost everywhere. Independence in j makes each cross moment exponentially smaller. For any fixed finite set of harmonics, the inequality for |sum|^q minus the sum of |terms|^q is bounded by a constant times mixed terms with δ=1 or q−1; this follows by the two-term mean-value bound and induction. Thus the limit for a finite sum is the sum of the individual prefactors. For q>1 the two [Fourier tail bounds](https://github.com/eliottcassidy2000/absolute-shtuka/blob/dfd6dc57b1076ce9628a9d3efe1a65d1c3ccc89a/sources/gaussian-branch-cube-exact-all-moment-exponents.md) bound the L^q tail by μ_q^(d/q) times an ℓ^q or ℓ^(q/(q−1)) coefficient tail, uniformly in d. Pass from the finite limit to the full series. The half-interval has |fhat(k)|=1/(πk) for odd k and zero for even k, giving the displayed sum.

## First moment: a uniform gap makes exponentially many modes usable

Let g(Y)=|√2 cos(2πY)|^(1/2). Its first nonconstant Fourier coefficient is at frequency 2 and is nonzero: the integral against cos(4πY) is positive, since g and cos(4πY)=2cos²(2πY)−1 are strictly increasing functions of |cos(2πY)|, and the latter has mean zero. If k<l, g(kY) has this coefficient at 2k while g(lY) has zero there (its first nonconstant frequency is 2l). Parseval and the two conjugate coefficients therefore give
```
E g(kY)g(lY) ≤ μ_1 − |ghat(2)|² = ρ μ_1,   0<ρ<1,
```
uniformly over all distinct positive k,l. Hence E min(|V_k|,|V_l|) is bounded by C(kl)^(−1/2)(ρ μ_1)^d, by min(a,b)≤√(ab).

Apply the Fejér projection at N; convolution by its positive kernel cannot increase the L¹ norm. The projected sum has harmonic weights 1−k/(N+1). For any finite list, the sum of magnitudes minus the magnitude of the sum is at most twice the sum of pairwise minima (pair each nonmaximal term with a maximal one). It follows that the Fejér sum has L¹ norm at least
```
c μ_1^d log N − C N (ρ μ_1)^d
```
for N≥4: keep the odd harmonics k≤N/2 for the positive sum, and use (Σ_{k≤N} k^(−1/2))²=O(N) for the error. Choose N exponential in d with growth base strictly between 1 and 1/ρ. This proves the matching lower order d μ_1^d. The upper order is the earlier truncation estimate. In particular the first moment is not a bounded multiple of the single-harmonic prediction.

All moments are for the Haar model supplied by fixed-dimension branch equidistribution, with the branch dimension then taken to infinity. No number-theoretic uniformity in the sampled precision is claimed.
