# Eleven integer rows are sharp for rank four and four erasures

Following the [three-erasure cube optimum](https://github.com/eliottcassidy2000/absolute-shtuka/blob/60be50a03b4988f33f33b17468dc46bfedfc1a1c/research/riemann-primewise-row-combinations-three-erasure-binary-cutoff.md), rank four needs **exactly eleven** synthesized rows to tolerate four deletions when the prime set includes 2. A single integer 0/1 generator works over every field and its survivors span integrally.

## Binary lower bound

Reduction of a successful bank modulo two is a binary code of dimension four and distance at least five. Here is the needed short-code bound directly. In a binary dimension-k code choose a minimum-weight word of weight w and puncture its support. The kernel is its line: any other nonzero word supported there would need weight ≥w, hence would equal it. For a word outside that line, adding the chosen word complements its values on the punctured support. One of the two has at most floor(w/2) ones there, so its weight outside is at least ceil(w/2). Iterate this step down to dimension one. The initial length is at least w+ceil(w/2)+ceil(w/4)+ceil(w/8), hence at least 5+3+2+1=11.

## An eleven-row bank valid in every characteristic

Start with the 15 nonzero Boolean row vectors of length four, and remove e₁, e₂, e₁+e₂, and any other nonzero Boolean row distinct from them (for example e₃). For any nonzero linear form over any field, its values on the full Boolean cube have at least eight nonzeros: partition by flipping a coordinate with nonzero coefficient, and each pair contributes at least one. The zero vertex contributes none, so the same bound holds on the 15 nonzero rows.

If there are at least nine nonzero values, four deletions still leave at least five. If there are exactly eight, at least one of the first three removed rows evaluates to zero:

* In characteristic two, equality forces the Boolean parameters to take only two values, 0 and a fixed nonzero scalar c. All nonzero coefficients are that same c, so the form takes only 0 and c. On e₁, e₂, e₁+e₂, linearity makes at least one value zero.
* In odd characteristic (also characteristic zero), choose an active coefficient c. For each assignment of the other Boolean coordinates their partial sum must be in {0,−c}, or the corresponding pair has two nonzero values. Each other nonzero coefficient must then equal −c, and there can be at most one, since two would give −2c outside the allowed set. The form is a coordinate or a nonzero multiple of a difference of two coordinates. Such a form vanishes on at least one of the three removed rows: the coordinate claim is immediate; for a difference involving coordinates 1 and 2 the sum row has their values equal, and a difference involving an outside coordinate vanishes on at least one of e₁,e₂.

Therefore after puncturing, every nonzero form still has weight ≥5. Erasing any four of the eleven retained rows preserves rank four over every field. The retained rows are integers, and a subgroup of Z⁴ with full spanning reduction at every prime has index one, so the seven survivors span over Z. For local row lattices without a single chosen integral basis, synthesize the same coefficient pattern in a local basis via the [CRT construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cda4edad0330ad01da9fcfd8623ed4a18443b01c/research/riemann-primewise-row-combinations-two-erasure-cutoff.md).

The same puncturing proof works in rank d≥3 using the 2^d−1 nonzero Boolean rows, giving length 2^d−5 and distance at least 2^(d−1)−3 over every field. Only rank four is asserted sharp for the four-erasure question. This is ordinary row-bank synthesis, not a Frobenius gluing claim.
