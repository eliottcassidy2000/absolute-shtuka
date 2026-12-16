# Deep Hermite clusters eventually use the bottom corner at every jet length

The [first-column theorem](https://github.com/eliottcassidy2000/math/blob/9673338fa23a8a570717126d4cc35cc4a9ea3b4d/research/hermite-full-bank-fourier-first-columns-and-triple-jets.md) still has to choose rows, even for triple jets. At arbitrary jet length there is a depth beyond which this row search disappears, with a simple exact correction to the purely geometric loss.

Use its notation Q=q−1, n∈[r,r+Q−1], and a character block with entries binom(n+Qi,j)d^(n+Qi−j), 0≤i,j<r, v_p(d)=k. For 0≤t≤r define c_0=0 and
```
 c_t = sum_(i<t) v_p binom(n+Qi,r−t)
      + sum_(i<t) v_p(i!)
      − sum_(i<t) v_p((r−t+1)⋯(r−t+i)).
```
The empty rising product is 1. This integer is nonnegative: it is the valuation of the binomial determinant of the bottom t rows and first t columns. If k≥max_t c_t for this block, the t-th determinantal divisor has valuation
```
k [t(n−r)+ t(t+1)/2 + Q t(t−1)/2] + c_t.
```
Consequently the t-th block Smith valuation is k[n−r+t+Q(t−1)] + c_t−c_(t−1). If k is strictly larger than the displayed bound, the cheapest minor is unique among row-and-column selections, for every t. There is no hypothesis r≤p. A common explicit (coarser) cutoff for all characters is k≥r(r−1) floor(log_p(rq−1)); for r=1 read the cutoff as zero.

**Proof.** The pure power of d in a t-minor is minimized uniquely by the first t columns and the last t rows, and any other selection raises that power by at least one. The corner determinant is the falling-factorial Vandermonde from the cited note. Rewrite its factors (X)_a/a! as binom(X,a), where a=r−t; the remaining factorial ratio gives exactly c_t (Q is a unit). A competing minor has an integer binomial determinant, so it cannot beat the corner if its extra depth k already pays c_t. For the rough uniform cutoff, omit the negative denominator valuations in the original falling-factorial formula. There are at most t(r−t) falling factors and t(t−1)/2 numerator factorial factors, each at most rq−1, giving the stated looser bound.

**Sharp change of winning row at q=9.** In the triple block n=9, the two-column bottom row pair (1,2) has correction v_3(n(n+8))=2 and pure row saving 3k. The middle pair (0,2) has correction v_3(2n+8−1)=0 and saves 2k. Hence the middle pair wins at k=1, they tie at k=2, and the bottom pair wins at every k≥3. The failure of a geometric rule at shallow depth is a finite arithmetic surcharge, not a different interpolation space. This remains a local diagnostic, not a proof that the Project 11 Witt packet has this chart.
