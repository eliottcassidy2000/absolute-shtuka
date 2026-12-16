# Project 07: nonintegral slopes can hide cancellation in just one comparison direction

In the [optimal rational order calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0dc10a475497f81f1ee18d6281cb46a2667eca48/sources/project07-rational-combined-frame-optimal-quadratic-order.md), the rational part a₀ of the slope is integral and can be eliminated unimodularly. Without that hypothesis a new mixed minor appears. It can alter the inverse cost, but it cannot alter the optimum of the *larger* of the two costs when the four coordinate valuations are kept fixed.

Let (1,ω) be an integral basis over a DVR R. Write a=a₀+a₁ω and β=b₀+b₁ω, with a₁ nonzero and no integrality assumed. In the order R+π^c Rω, c≥0, the degree-one homogenized matrix for x−ay+β is
```
M_c = [ 1   −a₀         b₀       ]
      [ 0   −π^(−c)a₁   π^(−c)b₁ ]
      [ 0    0          1         ].
```
Write r=v(a₀), s=v(a₁), b=v(b₀), g=v(b₁), and ell=v(a₁b₀−a₀b₁). Zeros have valuation ∞. Directly taking the entry and two-minor minima gives
```
A_c = min(0,r,b,s−c,g−c)
B_c = min(0,r,s−c,g−c,ell−c).
```
In particular det has valuation s−c; the three Smith exponents are A_c, B_c−A_c, s−c−B_c. In total degree at most h the forward and inverse denominator depths are h times the following quantities:
```
F_c = max(0,−r,−b,c−s,c−g)
I_c = max(0,s−c,s−r−c,s−g,s−ell).
```
Homogenizing and taking symmetric powers gives these multipliers, as in the [translation Smith computation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e92cedf4fa37b71321894c4214ca68a0cbc3c4f5/sources/project07-translation-full-smith-spectrum.md). If r≥0, the mixed minor gives exactly the earlier formula after taking the other minima.

## What cancels and what doesn't

In max(F_c,I_c), the expression max(−b,s−ell) is exactly max(−b,s−r−g). If s+b and r+g are unequal this is immediate by the strict valuation minimum. If equal, cancellation may raise ell, but then s−ell≤−b, already paid in F_c. Thus no determinant read is needed for the reversible maximum. Put
```
C = max(0,−r,−b,s−g,s−r−g),    m = min(s,g),    z = s−min(0,r).
```
The reversible cost is max(C,c−m,z−c). Its minimum is D=max(C,−m), attained at c=max(0,s): if s≥0, the last two terms at c=s are at most C; if s<0, z≤−r or z<0, and the c=0 forward term is −m. All minimizing orders are the interval of integers max(0,z−D)≤c≤m+D.

For the directional distinction take p odd, a₀=π^(−2), a₁=π², b₀=π^(−2), b₁=±π², and c=4. The coordinate valuations are identical. With plus sign the oblique minor vanishes and the cost pair is **(2,0)**; with minus sign its valuation before the factor π^(−c) is zero and the pair is **(2,2)**. Both have reversible cost two, the optimum. This is an exact example for the affine comparison model, not a claim that both translating points arise from the same marked Lean normalization.

The separation parallels the [weighted marked obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4828a3385e3a5e6109b5af4c80f0a155a36a17dd/sources/project07-marked-denominator-dual-obstruction.md): a mixed read can matter to a single directional question even when a coarser joint budget has already paid for it. No global descent is asserted.
