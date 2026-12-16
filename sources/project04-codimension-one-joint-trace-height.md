# Project 04: sharp shared-trace height in codimension one

Let (d\ge2) and prescribe (s) nonzero polar vectors in residue extensions of `Q`, in a fixed coefficient frame of dimension (d). Choose (d-1) independent primitive integral trace weights so that every polar vector survives at least one weight. The least worst-case maximum coordinate height is
[
  \Theta_d\!\left(s^{1/(d(d-1))}\right).
]
In particular, three weights in degree four have exponent (1/12); four in degree five have exponent (1/20). This extends the [shared-pole height result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f6a4fe7d29f73aec785ed4a3d8718697317aab1b/sources/project04-joint-trace-height-sharp-fixed-polar-marks.md), whose packing argument treats the cubic case. It is an exact exponent for the fixed coefficient frame, not a height bound on that frame.

## Count row spans, not ordered rows

The number of rational hyperplanes that admit (d-1) independent integral rows in the height-(H) cube is `Theta_d(H^(d(d-1)))`. The upper bound follows because the primitive normal is derived by taking the ((d-1))-minors of the row matrix; its height is at most ((d-1)!H^{d-1}).

For the lower bound, assume (d\ge3) (for (d=2), every primitive normal of height at most (H) gives a perpendicular row of height at most (H)). Take
[
 R=\lfloor cH^{d-1}\rfloor,\qquad
 \frac{1}{d-1}<\alpha<\frac{1}{d-2},\qquad \delta=c^\alpha,
]
with a small constant (c>0). There are (\gg_d R^d) primitive positive vectors (a\) in the box ([1,R]^d), by counting multiples of (m\ge2\) and using (\sum_{m\ge2}m^{-d}<1\).

Discard normals (a\) perpendicular to any nonzero primitive vector (u\) of height at most (delta H). If (u\) has height (m), its perpendicular contains (O_d(R^{d-1}/m+R^{d-2})) grid points. For completeness, eliminate a coordinate with coefficient of magnitude (m\). The others must solve a congruence modulo (m\); choosing them in reverse order, the allowable values at each stage form a single residue class modulo the quotient of successive prefix gcds. Those moduli multiply to (m\) because (u\) is primitive. The product of the (d-1\) bounds `1+R/modulus` gives the stated estimate, and the eliminated coordinate has at most one value. Since a height-(m\) shell has (O_d(m^{d-1})\) vectors, the discarded count is
[
 O_d\!\left((\delta H)^{d-1}R^{d-1}+(\delta H)^d R^{d-2}\right).
]
Dividing by (R^d) gives (O_d(\delta^{d-1}/c)+o_H(1)\). Taking (c\) sufficiently small leaves (\gg_d R^d\) primitive normals.

For each surviving normal, the dot map (x\mapsto a\cdot x\) on ({0,\ldots,H}^d\) has at most (dRH+1\) fibers, so some fiber contains (gg_d 1/c\) points. Distinct points in it are separated by more than (delta H\) in Euclidean distance: otherwise their nonzero integral difference would give a short primitive perpendicular. If its affine span had dimension (j\le d-2\), Euclidean packing *inside that span* would bound its cardinality by ((1+2\sqrt d/\delta)^j\). Indeed, the disjoint radius-(delta H/2\) balls in the span fit inside a radius-(sqrt d H+\delta H/2\) ball. As (c\downarrow0\) this upper bound is (o_d(1/c)\), since (alpha(d-2)<1\). Thus the differences span the full hyperplane (a^\perp\). Each chosen difference has coordinate height at most (H\); stripping its integer gcd preserves the span. Distinct positive primitive normals give distinct hyperplanes.

## Translate the count into a sharp denominator budget

A marked residue-extension vector can kill at most one rational hyperplane of full dimension (d-1\): its rational annihilator is proper, and if it contains a hyperplane it equals it. So (s\) marks cannot block all the spans once the count exceeds (s\). Conversely, prescribe every primitive normal line of height at most ((d-1)!H^{d-1}\). These (O_d(H^{d(d-1)})\) marks kill every permissible bank of height (H\), by the cofactor calculation. Realize them as actual leading polar vectors using distinct rational simple poles: prescribe the coefficient vector function `sum_a a/(T-t_a)`. Extra poles can pad the cardinality to (s\). This proves both bounds. Equivalently, (H\) exposes exactly as many independent choices as the number of spans, since each span has its own rational polar direction that can block it.

As a small check, canonical cofactor normals give 25, 349 and 3,217 spans in degree three at heights 1, 2 and 3, and 680 spans in degree four at height 1. To reproduce, enumerate primitive box vectors with first nonzero entry positive, enumerate their unordered ((d-1)\)-subsets, and keep nonzero cofactor vectors up to sign and gcd.

The denominator is recovered by the lcm of the reduced traces because each maximal polar vector survives somewhere. This argument does not recover spurious factors in a numerator gcd, give intermediate-rank height laws, or identify a global descent object.
