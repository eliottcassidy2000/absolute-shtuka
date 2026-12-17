# The last tangent progression has an integer-rounding law

The [subcritical offset mass](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fca0b2cf43b6acbf4795811781fd78ab7bcebe3b/sources/project03-tangent-offset-sharp-measure-constant.md) tends to zero at the maximal leading length. At bounded distance from that length the mass drops to a new scale, and the starting residue enters the leading coefficient.

Keep the primitive decreasing steps d, e=||dα||, c=de→0 and a fixed sufficiently late tail as in that note. Assume the sharper width h(n)=τ/n+O(n⁻²), which holds for the [Project 03 tangent window](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d37315e98e9afe3a2efd2661c13d96ca81e94c4a/sources/heraclitus-project03-order-six-exact-tangent-window.md). Put u=√(τ/c). Request m+1 terms with m an integer and D=2u−m bounded (D need not converge). The Lebesgue measure of successful offsets is
```
c [F(D)+o(1)],    F(D)=∫₀¹ max(D−x,0) dx
                 =0 (D≤0), D²/2 (0≤D≤1), D−1/2 (D≥1).
```
In particular, for the natural rounded length floor(2u), the coefficient of c is 1/2+{2u}, not a constant.

## Proof

Write the start n=r+kd, 0≤r<d, and measure offset from the signed phase at (r+m d)α in units of e. In this coordinate Y the end phase is e(Y−k). For an accepted progression the earlier phases descend exactly by e, giving
```
k < Y < min_{0≤j≤m} [h(d w)/e+w−m−r/d],  w=n/d+j.
```
For feasible starts, m e<h(n) and hence n/d≤(1/2+o(1))u, uniformly: for n→∞ use n h(n)→τ and m~2u, and bounded n is negligible. Thus the sample interval for w contains u with room to spare. Choose the nearest grid point to u, at distance at most one. At all w comparable to u the width approximation gives
```
h(d w)/e = u²/w + O(1/d).
```
Also u²/w+w=2u+(w−u)²/w. The sample at u therefore bounds every feasible Y from above by D−r/d+O(1/u+1/d). All successful offsets for this residue are contained in the resulting small arc above zero; its length in e units is at most (D−r/d)_++o(1), uniformly.

Conversely take k=0 and choose r in the fixed tail (all but finitely many r). For w≥u/8 the same width approximation bounds the minimum below by D−r/d−O(1/d). For w<u/8 use h(d w)≥τ/(2 d w), valid throughout the chosen tail. The expression h(d w)/e alone then exceeds 4u, so these earlier positions do not bind. Thus the arc from zero to (D−r/d)_+−o(1) in e units is successful, whenever it has positive length. If working with a fixed earlier tail, the upper estimate still applies and the same lower bound uses the later tail. Since p and d are coprime, the d arc bases are within e of the regular grid after a translation, while all arc lengths are O(e)=o(1/d). They are disjoint for large d. Summing gives e times the sum of (D−r/d)_+, up to o(de); the Riemann sums converge uniformly for bounded D. Strict endpoints do not affect the measure.

This is a one-step mass law at the integer critical layer, not the fixed-subcritical [limsup law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/43f1f3bdf005cf34578ba4b5b58b7993dbe6f392/sources/project03-shifted-tangent-exact-lebesgue-threshold.md), nor a determination of the concrete phase in Lean.
