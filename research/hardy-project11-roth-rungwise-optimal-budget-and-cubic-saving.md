# The rung-wise optimal Roth witness degree and its cubic saving

The [fixed global witness constant](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5c9e698eec49d1609c739e0325fe681fd3aa2cee/research/heraclitus-project11-roth-sharp-uniform-outer-selector-8729-over-300.md) is sharp at d=15, but it is not the right asymptotic constant at each accuracy. In the same numerical witness package one gets a matching rung-wise leading constant. Compared with plugging the global bound into the [exact direct-prime branch](https://github.com/eliottcassidy2000/absolute-shtuka/blob/078a452c517ba8ec7b84cf3a87ef061b5e8fec03/research/lagrange-project11-roth-direct-prime-branch-asymptotic-floor.md), this saves a positive **cubic** term in the logarithm, even though it cannot affect the leading n³(log₂ n)² term or [its floor oscillation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/05630a752065b10b45bc12604f8e5d99ba1a04ac/research/weil-project11-roth-prime-branch-sharp-growth-and-floor-oscillation.md).

Use the source outer n=12(floor(log₂ d)+1)(t+1)²+2 and T=12(t+1). Set β=1/T, κ=κ_* with d[4(κ−1)/κ²]^n=1, α=κ+β, x=(κ−2)/κ. Let e_min denote the least common integral numerical witness degree that works for all admitted original exponents in the source package (other witness parameters may vary). Then
```
4κ α nT < e_min ≤ floor[κ α T (4n+2+2/x)]+1.
```

**Lower bound, allowing any slope.** Take the admitted boundary exponent κ. The [exact elimination for the slope](https://github.com/eliottcassidy2000/absolute-shtuka/blob/54f108bc9d72c9efb8d2051bd5ddfa822c76d29e/research/heraclitus-project11-roth-exact-binary-parameter-selector.md) requires 2B<A and 4B(A−B)/e²<4(κ−1)/κ², where A=e+4 and B=ν+2. The left side, as a function of B/e, increases up to (1+4/e)/2, and at B/e=1/κ it already exceeds the right side. Hence B<e/κ. In the source, r=t₀−1 satisfies αr>e+1 and ν≥r+4n. Therefore e/κ>r+4n+2>(e+1)/α+4n+2, which implies the strict lower bound (even with an extra 2+1/α inside the parentheses).

**Upper bound.** Pick the integral upper endpoint, use slope κ−2 uniformly and clock r=ceil((e+2)/α). The [checked strict sufficient inequality](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6b884448bafffeec3d47c18999cd8c6e0c50df9f/research/hardy-project11-roth-selector-117-over-four.md) is exactly e>κ α T(4n+2+2/x). Its remaining guards are unchanged. Taking the minimum of this rung-wise budget and the sharp global construction is also valid.

At fixed t and d→∞, set
```
x_t = sqrt(1−2^[−1/(12(t+1)²)]),     κ_t = 2/(1−x_t),
c_t = 4 κ_t (κ_t+1/T).
```
Since (log₂ d)/n differs from 1/[12(t+1)²] by O_t(1/n), we have κ=κ_t+O_t(1/n), and x is bounded away from zero. Thus **e_min=c_t nT+O_t(1)**. The constructed upper endpoint has that same error. Examples: c_0≈28.350485, c_1≈21.027458, c_2≈19.144486. These are leading rung-wise values, not uniform bounds at small degree.

## Cancellation against the exact global-selector cutoff

At fixed t, the source k is asymptotic to 6(e+2n+2)^(4n−2) on both selectors: its other terms are only 2^O_t(n). If e_g=floor((8729/300)nT) and e_r is the rung-wise upper endpoint, this gives
```
Δ log₂ k = 4n log₂ [((8729/300)T+2)/(c_t T+2)] + O_t(1).
```
This compares the reported budget sizes used in the exact formula, not the best k obtainable by arbitrary nonstandard choices.

Subtract the two exact log-cutoff expressions *before* bounding the dimension term. Let A_0=90820800000 as in the pinned coefficient ledger. Writing X=2000 k^8+2, the k-dependent coefficient of log₂ X in log₂ M is 38220n+40, up to the bounded log₂(1+1/R) correction. The multiplier is 1200z(n), where z(n)=45050n+49820 for large n. All dimension-only factors cancel. The outside factors and the bounded corrections contribute O_t(n²) to the difference; use Δ log₂ X=8Δ log₂ k+O(1) and the same outer d,t on both sides. Consequently
```
log₂ C_dir(e_g) − log₂ C_dir(e_r)
 = 728 A_0 n³ log₂ [((8729/300)T+2)/(c_t T+2)] + O_t(n²).
```
At t=0 the coefficient is approximately 2.46382e12. This is a comparison on the already released numeric branch, not a new estimate for prime distribution, a lower bound on effective Roth, a Lean rebuild, or reconstruction of geometric absolute shtukas.
