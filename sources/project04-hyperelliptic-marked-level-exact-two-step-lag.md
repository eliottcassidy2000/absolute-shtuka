# Project 04: exact marked levels and a sharp two-step lag on hyperelliptic curves

Use the [pinned valuation-to-section comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4699fa2d2e60db2248b17452243694008639f610/sources/project04-pluricanonical-pole-divisor-exact-model.md). For a fixed named tuple and pole weight c, absorb c into its common pole divisor B. Work over an algebraically closed field of characteristic zero, on a smooth hyperelliptic curve X of genus g≥2. The result concerns this characteristic-zero geometric model, not Lean execution, number-field heights, or an absolute shtuka.

Let π:X→P¹ be the hyperelliptic map, d=g−1, and split π_*O_X(−B)=O(a)⊕O(b), a≥b. The marked degree-m section space, after choosing the rational differential frame, is H⁰(X,mK−B). Since K=π*O(d), its two summands are H⁰(P¹,O(a+md)) and H⁰(P¹,O(b+md)). Set A=a+md, D=b+md. The following tests are exact:

| Test | Condition |
| --- | --- |
| A nonzero common denominator exists | A≥0 |
| Its section ratios generate a field over which k(X) is algebraic | A≥1 or A=D=0 |
| The section ratios generate the full field k(X) | A≥1 and D≥0 |

In the last row the first positive degree is max(1, ceil((1−a)/d), ceil(−b/d)).

## Proof of the tests

The first row is the section count on P¹. For the second, the ratio field is nonconstant exactly when the section dimension is at least two, and any nonconstant rational function on a curve gives a finite extension of its rational function field. If A≥1 and D≥0, the first summand supplies x, a coordinate on P¹, as a ratio. A ratio between nonzero sections of different summands is not in k(x): at the generic point their values are independent over k(x) in the rank-two pushforward. Thus we get all of k(X), a quadratic extension of k(x). If D<0, ratios, when defined, only come from the first summand and stay in k(x). The only remaining case to check is A=D=0. There are two sections, whose ratio generates a rational subfield, not a function field of genus g≥2.

## Why the lag is always at most two degrees

The splitting gap obeys a−b≤g+1. In fact the trace-zero summand of π_*O_X is O(−g−1). Its action on O(a), projected onto O(b), is a map O(a−g−1)→O(b). If a−b>g+1 this map must vanish. The first summand would then be stable under the quadratic function field at the generic point, which is impossible for a one-dimensional k(x)-line. This gives the bound without any estimate of B.

If algebraic generation holds with A≥1, then D≥−g. Advancing by two degrees adds 2(g−1)≥g to D. If A=D=0, one more degree suffices. Thus full generation starts at most two degrees after algebraic generation, uniformly in the marked divisor. Both thresholds persist thereafter.

The lag of two is sharp in **every genus**: put H=π*O(1) and take a pole divisor B of x^(g−2), hence B∼(g−2)H (for genus two the mark is constant). At m=1 the two degrees are (1,−g); at m=2 the second degree is −1; at m=3 it is g−2. For genus two one can also use B=2H to get a nonconstant mark and the same lag between degrees 2 and 4.

## Same pole degree, different readout: an explicit genus-two pair

On y²=x⁵−x+1, let P be the point at infinity and Q=(0,1). The functions x³ and y+(y+1)/x have pole divisors 6P and 5P+Q, each of degree six. At the other point above x=0 the numerator y+1 cancels the denominator. At infinity x and y have pole orders 2 and 5, so adding y retains order 5 in the second function.

Here K∼2P. The first marked register has splitting (−3,−6); its first algebraic degree is 4 and first full degree 6. For the second, m=3 gives the nontrivial line bundle O(P−Q) of degree zero; m=4 gives O(3P−Q) of degree two, not K, hence exactly one section by Riemann–Roch. The splitting is therefore (−4,−5), using deg π_*O(−B)=−9, and its first algebraic and full degrees are both 5. At m=4 both marks admit a common denominator, but their section dimensions are 2 and 1. At m=5 the first field is still k(x) while the second already gives k(X).

This exhibits the extra information absent from a scalar pole budget. The named mark changes both the weaker and stronger onset; in this model the two pushforward summands retain exactly the information needed.
