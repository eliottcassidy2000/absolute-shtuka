# Uniform Witt alias barriers when the larger period steps by the gcd

[Riemann's lane-barrier formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/14384449d89deb2fac665dad05126e95940e9ff9/research/riemann-project11-weighted-alias-component-descent.md) closes for an infinite family of field pairs without a one-lane graph search. For positive integer periods a<b put d=gcd(a,b) and assume b≡d mod a, with d<a. In the field setting a=p^f−1 and b=p^g−1, this applies whenever g mod f=gcd(f,g) and f does not divide g.

## Uniform finite barriers

Collapse each positive residue class mod a to its representative in {1,…,a}. At a one-lane maximum M≥a, the edge from representative x to the representative of x+b becomes available at M=b+x. Indeed an actual b-edge starts at a positive exponent x+ka with k≥0; taking k=0 realizes the least possible maximum, and all within-class a-steps stay below that endpoint. Zero remains isolated. Each gcd class is a ring of representatives spaced by d, and b-edges go to the immediate successor, wrapping at the top.

For x>d the first edge joining x to anything smaller is the edge from x−d, which activates at b+x−d; the only other edge incident to x starts at x and activates later. Thus H(x)=b+x−d for x>d, and H=∞ for 0,…,d. Values M<a cannot give such a connection because no a- or b-edge fits. Every finite increment H(x)−x is therefore the same number B=b−d.

## Arbitrary positive integer lane weights

Write w for the lane weights. The exact first permanently correct strict cutoff is

    1 + d Σ_i w_i + max_(t in {w_i}) [(a−d) Σ_(w_i≥t) w_i + B t].

For a terminal vector with at least one coordinate above d, let t be the smallest weight of such a lane. Its last terminal cutoff is its weighted size plus Bt; to maximize its size, put a on all lanes of weight at least t and d on every other lane. This is feasible and has exactly the required minimum t, proving the formula. The field substitution follows from p^g−1≡p^(g mod f)−1 mod p^f−1. For arbitrary fields in the family and m unit lanes, the cutoff is ma+b−d+1.

The same constant barrier gives a dimension generating series, not only the final cutoff. Put A_i(z)=Σ_{j=0}^d z^(w_i j), B_i(z)=Σ_{j=0}^a z^(w_i j), and define

    C_t(z) = (∏_(w_i<t) A_i) (∏_(w_i≥t) B_i)
             − (∏_(w_i≤t) A_i) (∏_(w_i>t) B_i).

The excess dimension over the common-field span at integer strict cutoff N is the coefficient of z^N in

    Σ_(t in {w_i}) C_t(z) ·(z+z²+…+z^(B t)).

The subtraction fixes the least high-lane weight exactly, and each terminal vector of weight W contributes at N=W+1,…,W+Bt. For example p=2, f=4, g=6 gives (a,b,d)=(15,63,3), hence cutoff 15m+61 for unit lanes; the F₄/F₈ case gives 3m+7.

This is a truncated coefficient-operator intersection theorem, not an integral descent statement.
