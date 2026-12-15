# Sharp quadratic moment order in the affine rational frame

The [one-frame moment decoder](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6dd5a55f23d3927e629ab2242e7d703ea99d790b/notes/one-marked-elliptic-moment-recovers-common-jet.md) gave an O(J²) sufficient order when the rational frame may depend on the old modulus J. The quadratic order is necessary in the same fixed-shape family. There is also a best shear offset and an exact asymptotic constant for that family. These are ideal normalized line-series reads, not finite-sample estimates or a statement about the released gate.

Write W_b for unoriented primitive lines (x,y) with y invertible modulo J and x+b y≡0 mod J. Fix rational constants λ>1/12 and 0<h<1/2 and use
```
Q_J(x,y)=(x+h y)²+λ J² y²,
Z_b(t)=Σ_{w∈W_b} Q_J(w)^(−t/2),  t>2.
```
Here t is the exponent on the length; the usual Haar moment order is t−1. Write δ(h)=min(1−2h,4h). For t/J²→c∈(0,∞), the smallest ratio of a larger to a smaller Z_b(t) over distinct jets tends to
```
exp(c δ(h)/(2λ)).
```
Thus factor-two separation has sharp threshold t/J²→2λ log(2)/δ(h). The optimal fixed offset in this family is h=1/6, giving threshold 3λ log(2); h=1/4 gives 4λ log(2). No claim of optimization among other families of positive forms is made.

## Uniform dominance at the quadratic moment scale

For any b use y=1 and the centered x with x≡−b mod J. Its Q lies between λJ² and (λ+1/4)J², while |y|≥2 costs at least 4λJ². The strict λ>1/12 makes y=1 uniformly shortest. The next representative with y=1 increases the square by at least c_h J: the fixed offset keeps x+h at distance at least min(h,1/2−h) from the boundary ±J/2. Opposite orientation is one line. There is no y=0 eligible line for J>1. Thus the next eligible Q exceeds the minimum by a multiplicative factor ≥1+c'/J uniformly in b.

Within radius R there are O((1+R/J)²) eligible lines: |y|=O(R/J), and at each y the x progression contains O(1+R/J) choices. Since minimum length is comparable to J, dyadic annuli give a constant bound on the normalized line sum for any exponent ≥3. Applying this bound to half of a growing exponent leaves the ratio penalty from the next eligible line for the other half. Hence
```
Z_b(t) = [λJ²+(x_b+h)²]^(−t/2) · (1+O(exp(−c''t/J)))
```
uniformly in b for t≥6. In particular at t comparable to J² the error is exponentially small in J.

## Adjacent values and the lower bound

Order the centered x-values by |x+h|. Except at the far end, the sequence of distances is h,1−h,1+h,2−h,2+h,… . Consecutive square gaps are (1−2h)(2k−1) and 4kh for k≥1. The two smallest potential gaps are therefore at k=1, yielding δ(h). More precisely the minimum adjacent log-ratio of lengths, multiplied by J², converges to δ(h)/(2λ): for any fixed k this follows by expanding the log; and k→∞ cannot minimize, since the gap grows linearly and every squared length is ≤(λ+1/4)J². Ratios between nonadjacent lengths are products of adjacent ratios. Uniform dominance at t comparable to J² completes the asserted limit for the series. The optimum h solves 1−2h=4h.

No t=o(J²) can separate every pair by two. On a subsequence with t→∞ compare the two jets corresponding to x=0 and x=−1. For these central classes there is a uniform constant gap in relative squared length to their next eligible line (the next y=1 representative is distance about J, or |y|≥2 costs at least 4λJ²). With the same annular argument their tails tend to zero as t→∞, while their leading ratio tends to one when t=o(J²). For bounded t, the map (x,y)↦(x+y,y) bijects W_1 with W_0, and under it the norm ratios are uniformly 1+O(1/J) by the triangle inequality in the scaled coordinates (x+h y,√λ Jy). This bounds the *whole* convergent line-series ratio uniformly for bounded t>2, even near t=2.

For odd J the condition λ>1/12 is also the sharp limiting condition for uniform y=1 dominance in this constant-shape construction: choose b=(J−1)/2, when (1,2) is primitive and eligible, with Q=4λJ²+O(1), while the y=1 centered Q is (λ+1/4)J²+O(J). It wins if λ<1/12 for large J. At the endpoint no claim is made. At even J the y=2 competitor is unavailable, so that particular lower bound is not asserted.

This separates three different costs: bounded moment order with a [bank of marked shears](https://github.com/eliottcassidy2000/absolute-shtuka/blob/358cd931e88ef8ff30a8fb3bb7d9b67432090863/research/sheared-fourth-moment-recovers-common-jet.md), one normalized read with diverging order and a moving frame, or the actual sampling expense. The archive's [same-prefix ambiguity](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5e1ecb69beb88517eb0b21290f85409cde881fd7/notes/same-jet-opposite-height-tails.md) still applies after recovering a finite jet; [fixed-root coefficient bounds](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e4a8b477e5ecd8fa4dc3563687cfdd46d67127fd/notes/marked-second-root-linear-certificate-threshold.md) are extra information, not a consequence of one normalized read.
