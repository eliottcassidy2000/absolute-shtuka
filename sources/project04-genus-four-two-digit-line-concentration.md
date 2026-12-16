# Two genus-four pencil digits cost at least one more than the scale bound

The [multiscale punctured-cover argument](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d5c49988fabbe9d1bb52f8da11ab85e518518a8a/sources/project04-pencil-jets-jamison-exact-one-digit-and-depth-lower.md) gives two-digit adaptive cost at least 2q²+q−3 in genus four (off-canonical residue known, q>7). The bound improves to **2q²+q−2**. This is a lower bound, not a matching algorithm; at q=13 it gives 349 against the successive-digit upper bound 360.

Use that argument's smallest-report branch ending at x. Write Q=q², and c₁,c₂ for the numbers of eliminating congruence flats at the two depths. The deepest digit fiber is an affine 3-space over F_q, and the depth-two flat restrictions cover this fiber punctured at x by affine lines avoiding x. Hence c₂≥H=Q+q−2 by the one-digit theorem.

If c₁≥H, the sum is at least 2H, stronger than claimed. If c₁≤Q−2, put D=Q−1−c₁≥1. The first sibling stratum from the linked counting inequality gives
```
 c₂ ≥ Q [q(D+1)−1]/(q−1) ≥ Q(D+1).
```
Therefore c₁+c₂≥2Q−1+(Q−1)D≥3Q−2, again stronger.

It remains that Q−1≤c₁<H. The depth-one lines cannot cover the punctured first digit space by the one-digit theorem. Choose an uncovered first digit y distinct from x's first digit. The entire fiber over y must be covered by depth-two flats. Their projections at the first digit are lines through x's first digit: this is exactly the minimal-report condition, not an arbitrary union of lifts. A flat meeting the fiber over y must therefore project onto the unique line joining those two first digits. There must be at least Q such flats because each fiber has q³ points, and an independent pair of congruences cuts out only q points on it.

All those flats restrict on **x's** first-digit fiber to lines with the very same direction, since the kernel of the linear forms modulo the uniformizer controls both fibers. As their restrictions avoid x, they miss the entire line of that direction through x. Its q−1 other points must each be covered by another flat, and no other direction can cover two points on it. Hence c₂≥Q+q−1. Adding c₁≥Q−1 gives 2Q+q−2.

The extra unit arises because the neighboring fiber requires repeated use of one direction, whereas the deepest puncture needs transverse directions as well. This is a bound on local geometric readouts, not on arithmetic comparison over Spec Z.
