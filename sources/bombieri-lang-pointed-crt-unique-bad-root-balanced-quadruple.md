# Two roots suffice: the exact missing quadruples in the binary donor chart

Use the notation and classification in [the mixed pointed CRT theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fb363f171f40343da8416032cbad792160745fe2/sources/bombieri-lang-pointed-mixed-crt-gluing-obstructions.md): (z_j=B(z_i+\epsilon_{ij})), binary arc labels, (B) invertible modulo the modulus (M), on a full tournament. Suppose a fixed root (o) passes all its four-vertex charts but the whole board fails. Thus the shores (A,Z) have size at least two and (o\to A\to Z\to o). All marks on these three crossing families are (d); internal marks on (A,Z) respectively are (e_A,e_Z). At least one of (e_A,e_Z) differs from (d). These assertions, including scope for ramified factor 3, come from the cited theorem.

**Exact failures:** The four-vertex subsets that fail are precisely those with two vertices in each shore (and therefore no root). In particular there are exactly \(\binom{|A|}{2}\binom{|Z|}{2}\) failing charts, every vertex except (o) belongs to a failing chart, and any two distinct roots certify global solvability when all charts through both pass.

To prove the failure assertion, choose an order-three unit prime power in the modulus. Subtract the constant solution for the uniform digit (d) there. Then a balanced quadruple's cross equations have zero label. Because (B) is a unit, they force all its A scalars to one (x), all its Z scalars to (Bx). The internal equations require
[
(1-B)x=B(e_A-d),\qquad (1-B)Bx=B(e_Z-d).
]
Thus (e_Z-d=B(e_A-d)). Each difference is zero or the same sign unit, and (B\not\equiv1) even modulo the underlying prime. This relation forces both differences to vanish, a contradiction. It does not depend on the directions of the two internal comparisons because the cross equations already identify their endpoint scalars.

For a quadruple not through (o) that is wholly in one shore, simply use the uniform-digit solution at unit factors (and use a constant at the only possible ramified factor, since by the classification the internal digit there is zero). If it is split 3+1 or 1+3, set the three same-shore scalars to their uniform-digit solution in the unit lane and obtain the singleton from the common cross equation. At the optional factor 3, choose any constant on the large shore and transport once to the singleton by the common label. CRT for these values gives a solution at the full modulus. Charts through the root pass by assumption. This exhausts all cases.

## Repair and visibility

After a complete pass through (o), at most **one** extra chart is needed: if the actual board satisfies the two-shore carrier criterion, choose any named pair from each shore and test their induced (K_4). On such a board *every* balanced choice detects *every* false-pass labeling, even with the ramified factor attached. When an orientation-independent procedure is wanted, two distinct roots suffice without any carrier inspection.

This is a named-overlap version of the [directed two-path profile](https://github.com/eliottcassidy2000/math/commit/6d65d97821f7ddb5db7af8a7a290b295cbd0e5bd): the common links make the two local scalar prescriptions directly comparable. It also complements the [shared-edge chord rule](https://github.com/eliottcassidy2000/abstract-structures/blob/47bb6e32f20a7c071e23ad1d26df6599f54e95bd/concepts/cut-codes/one-lie-shared-edge-vertex-budget-and-hamilton-cycle-criterion.md), where marking the first suspect comparison selects a repair instead of reading all overlaps. This remains a finite affine-chart theorem, not a global absolute-shtuka estimate.
