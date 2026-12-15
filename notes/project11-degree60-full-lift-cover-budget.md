# Five coherent lifts cover the degree-60 packet, and four cannot

Combine [the complete residue line classification](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f080228703ee25658e738f1330022d5d76877012/sources/fermat-project11-degree60-complete-line-orbits-and-lift-spectrum.md), [the four mixed-orbit cover](https://github.com/eliottcassidy2000/math/blob/a8ed18231e41a02b5d3b86228a6512b51e009718/research/project11_degree60_mixed_line_orbits_exact_four_lift_cover.md), and [Hadamard's exact mixed-versus-axis exclusion](https://github.com/eliottcassidy2000/math/blob/50286d877cbb0e1a20a8d04f6e8db715125e749b/research/project11-degree60-axis-mixed-face-tradeoff.md). A lift means one pair of coordinates generating its sixty named points by applying Witt Frobenius, with arbitrary corrections in the ambient unramified degree-60 ring. We count a triple if it appears on a line in at least one chosen lift; the collection is not a common lift.

## Only two maximal sets of triples to combine

Use the grid addresses (a,b,t)=(2^j,j mod 5,j mod 3). Write V for the 120 fixed-multiplier triples, H for the 60 fixed-donor triples, T for the 20 cubic-phase ambient diagonal triples, and M_i for the four mixed orbits of size 60. These classes are pairwise disjoint.

- A lift with no mixed triple can cover at most V∪H∪T. The private pair (X+Z,Y+Z) covers precisely this upper envelope at every precision.
- A lift with a mixed triple covers at most H∪T∪M_i for one i. The 20-in-slice bound for M_i and the loss of every fixed-multiplier triple propagate around the full orbit. Each such upper envelope is attained in the shared repair of its reference face: the corrected coordinates are Xv+Z and Y'+Z with v and Y' in the degree-five ring. Fixing b and t fixes the second coordinate, so all H are still present. Fixing a and b fixes Xv and Y', and varying t adds the identical cubic increment to both arms, so all twenty transverse triples are still present. This last check uses the named cubic coordinate, not a base-field affine-line test.

Consequently the maximum number covered by r lifts for r=1,2,3,4,5 is
```
200, 260, 320, 380, 440.
```
For any r≥1 it is 200+60 min(4,r−1), achieved by the private lift and as many distinct mixed orbits as the remaining budget allows. With only mixed lifts the maximum is 80+60 min(4,r); it never wins at equal cardinal budget. Five are necessary because one needs a separate packet for each of the four mixed orbits and no one of those packets can contain even one of the V triples. Five are sufficient at every precision, while even modulo 25 four fail. Four do suffice for all mixed triples alone. No number of lifts repairs a mixed four-point line.

The same optimum covers every liftable four- and five-point set (75 and 12 respectively), since the private lift already does so and every other residue quartet is obstructed. If limiting the read to base-field affine triples, subtract 20 from each maximum; none of the absent transverse labels is thereby proven unliftable.

## Weighted budget

Assign nonnegative weights to individual named triples. Let B be the total weight on H∪T, V' the total on V and w_1≥w_2≥w_3≥w_4 the four mixed-orbit weights. Extend the list by zeros. The exact best weight with r≥1 packets is
```
B + max( sum_(i≤r) w_i,  V' + sum_(i≤r−1) w_i ).
```
The choice reverses exactly when the marginal orbit weight w_r exceeds V'. The formula prices only the common phase orbit in one packet, not how many separate corrections were found. This is why a valuation test or a one-face read cannot stand in for counting the repair budget.

Three scope checks: [the two-axis quotient note](https://github.com/eliottcassidy2000/translations/blob/main/absolute-shtuka/project11-two-axis-quotients-to-finite-mark-jointness.md) marks whether two auxiliaries have to be the same; the [punctured Witt spread](https://github.com/eliottcassidy2000/each-problem/blob/main/absolute-shtuka/witt-shared-mark-blocking-spread.md) needs one common bank rather than separately priced punctures; the [Gilbreath projected-union card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/branch-forgetting-apex-union-tag-reuse.md) permits reuse when an output forgets which branch supplied it. Here coverage is that union operation, but preserving two faces within one packet is a different, stricter requirement. No conclusion about a cross-prime pivot or the absolute shtuka construction follows.
