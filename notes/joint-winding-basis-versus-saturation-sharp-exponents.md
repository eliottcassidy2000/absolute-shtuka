# A named basis saves one power in simultaneous winding repair

In the [joint marked clock model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/137e4713d9fc497f12cbe2f6949541220e8958de/notes/joint-marked-clock-sharp-dimensional-repair-length.md), write B=floor(N/M) and fix d. Separate the two conditions: saturation alone permits length Θ_d(N (N/M)^d), while a basis consisting of actual named rows gives Θ_d(N (N/M)^(d−1)). In particular the triangular example in the linked note grows with exponent d−1, not d, in the factor multiplying N. Both sharp examples can have connected support with zero connector cost.

## A named basis

The graph of a named basis is connected, because its rows project onto the full reduced incidence lattice. Choose a spanning tree within that graph and eliminate the incidence parts of the remaining d rows. Their last coordinates are M times the winding columns A of the corresponding simple fundamental cycles. The index of the full congruence kernel is M^d, so det A=±1. Each winding coordinate has magnitude at most B, so the coordinates of A^(-1)e₁ are bounded by (d−1)! B^(d−1), by cofactors. Traverse the requisite signed circuits from a common root at O(N) cost each. This proves the upper bound for any unit coordinate. For d≥2 use the linked triangular bouquet, except insert Mb additional zero-step edges in the final ring (subdivide an edge with new vertices and put its original step on one of the resulting edges). Its triangular winding matrix still has determinant one, and the last ring needs b^(d−1) net circuits, each of length M(b+1), giving the claimed order. For d=1 one simple ring with unit winding and arbitrarily many inserted zero steps realizes linear length.

## Saturation without a named basis

Use d−1 rings with windings b e_i−e_(i+1), i=1,…,d−1. Add two final rings with windings b e_d+e₁ and b e_d+3e₁. For d=1 these simply have windings b+1 and b+3. Join all rings in one vertex, otherwise disjoint; realize each coordinate of winding by the appropriate signed run of M unit steps. Take b a positive even integer. The first d−1 columns generate the kernel of the primitive functional with coefficient row (1,b,…,b^(d−1)): in their quotient e_(i+1)=b e_i, leaving one free generator e₁. The two final windings have values A=b^d+1 and A+2 under this functional. Their gcd is one, so all the winds generate Z^d. But for any unit-winding repair to e₁ the multiplicities x,y on those final rings must satisfy
```
A x+(A+2)y=1.
```
In particular 2y≡1 mod A, so |y|≥(A−1)/2=b^d/2. The last ring has length M(b+3), and N is Θ_d(Mb); hence the physical cost is Ω_d(N (N/M)^d). This matches the saturated-graph upper bound in the linked note. For sufficiently large b this example cannot have a named basis, by the preceding upper bound. The distinction is integral cancellation across clocks, not the doubled transport cost of disconnected support.

All statements are for the marked graph and finite winding lattices, not global arithmetic descent.