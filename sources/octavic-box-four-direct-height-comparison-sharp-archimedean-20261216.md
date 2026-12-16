# Sharp direct height comparisons for the octavic box-four chart

Keep Lagrange's [four separately charged divisor rates](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4103a7def55a0827826731eef798ce1a093ae6/sources/octavic-mixed-exponent-return-cubic-four-signed-divisors-20261216.md). Instead of estimating heights via W, use the degree-two maps to U=1/W−1 directly:
```
U=(X²+1)/(2X),           U=−(Y²+Y+1)/(Y+1)².
2h₁(X) ≤ h₁(U)+d log(1+√2).
2h₁(Y) ≤ h₁(U)+d log((2+√3)/√3).
```
At finite places normalize the maximum input norm to one. In the X map the two unit coordinates give product of norm |2|; if just one is a unit the square sum is a unit. The possible aggregate finite loss is d log 2. For the Y map there is no loss at all: at a residual zero of Y+1 the quadratic Y²+Y+1 is a unit, and a point reducing to infinity gives unit leading coefficients in both forms.

At infinity the X output max is at least max(1−r²,2r), r the smaller normalized radius. Its minimum is 2(√2−1), attained on a purely imaginary ratio. Combining with the finite loss gives the first bound. For the Y ratio z set y=|z|² and s=|1+z|². The exact identity
```
|z²+z+1|² = [y−(1+s)/2]² + (3/4)(1−s)²
```
reduces the minimum to that of max(s,(√3/2)|1−s|), namely s₀=2√3−3. Take y=(1+s₀)/2 and choose the argument of z so that |1+z|²=s₀; the bounds (1−√y)²<s₀<(1+√y)² make this possible. This proves the second bound.

In the four-signed-divisor estimate one can therefore replace the displayed C by
```
C_direct=(α/2)log(1+√2)+(β/2)log((2+√3)/√3)+(log14)/2+(log2)/4.
```
The slope γ and the coefficient A₄ of the source field term do not change.

## Sharp direct comparison for the whole tuple

For the simultaneous tuple P in the normalization of [Euler's W comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/062ad70fc4d6459066c708ab4d98b343a280b7c7/sources/octavic-reciprocal-chart-sharp-height-distortion-20261216.md), one has
```
h(P) ≤ 2h(U)+log[2(2+√3)²/3].
```
Let D=max(|W|,|1−W|). The product formula says the sum of log D is h(U); compare the local L of the tuple multiplied by W² to D². At finite places D=max(|W|,1), and L=max(|W|²,|2|)≤D² by the existing ledger.

At infinity normalize a=|W|/D and b=|1−W|/D. For X the two reciprocal magnitudes after multiplying by a have product a² and sum [1+|1−2W|]/D. The parallelogram law bounds this sum by 2√(a²+b²), since 1+|1−2W|²=2(|W|²+|1−W|²). Its larger root is at most √(a²+b²)+b≤√2+1. For Y the larger magnitude after scaling by √2/D equals √2 divided by the normalized output maximum of the Y→U forms. It is thus at most √2/s₀, larger than √2+1. Squaring proves the stated comparison.

The offset is sharp as a global supremum, already with Gaussian-rational Y. Approximate a complex minimizing z above by (u+iv)/2^k with u,v of opposite parity. Then the numerator is a unit at the dyadic place of Q(i), so |Y|>1 and |W|>1 there. Its finite local ratio is exactly one; at odd places the ratio is also one since |2|=1. The complex place approaches equality. This sharpness concerns the chart, not the additional octavic power equations.

Thus the generic tuple estimate can use
```
(2/γ)[W(S)+d(C_direct+A₄(1+log|disc F|))]
 + d log[2(2+√3)²/3].
```
This refines explicit additive constants in the existing conditional argument. It does not alter the weighted-prime coefficient, establish a smaller final public bound, or claim a checked Lean build or absolute shtuka.
