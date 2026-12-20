# Two exact off-dyadic steps beside each sufficiently short circular nerve

The [dyadic cap theorem](https://github.com/eliottcassidy2000/math/blob/7f2be06ee7b1ee7cebfb5b00db96bfc2cf9f689f/research/project11-hyperbola-dyadic-dual-caps-circular-nerves.md) identifies the dual at missing-mask threshold B=2^(k+1) with the circular nerve N(n,k). For k≥1 and n≥2k+3, the first two extra face orbits as the dual threshold rises are completely controlled. They give an excursion in invariant cohomology, followed by an equivariant collapse to the original nerve.

Use dual threshold M: admit a mask when its minimum rotated binary value is strictly below M. The primal shortened degree cap is T=2(L−M), L=2^n−1. Let H be the odd residual clock and d its number of vertex orbits. Then:

| Dual threshold M | Added faces relative to N(n,k) | Change in invariant reduced cohomology dimension |
| --- | --- | --- |
| B or B+1 | none | 0 |
| B+2 or B+3 | all edges {i,i+k+1} | +d, in degree 1 |
| B+4 or B+5 | those edges and all triangles {i,i+1,i+k+1} | 0 |

The corresponding complement rank, relative to the dyadic primal rank, is unchanged in the first row and **lower by d** in both subsequent rows. In increasing primal degree, the first nearby jump adds no read, and the second adds d.

## Why these are the only new masks

A nonempty minimum rotated binary mask is odd: if its low bit were zero, shifting every occupied position downward without wrap would make it smaller. Between B and B+4 the only odd candidates are B+1 and B+3, the two displayed shapes. They are indeed their orbit minima: the longest empty circular gap is unique, from the occupied position k+1 back to position zero. It has step length n−k−1>k+1, while all other gaps have step length at most k+1. Minimizing width puts the lowest occupied position at zero after that unique gap. The shifts of each shape are all distinct (the same unique gap pins the shift), so each adds d clock orbits. At B+5 strict inequality still excludes the next possible odd mask.

## Why the extra topology is temporary

The nerve already contains the distance-one circle and is connected. Adding a collection of new edges between existing vertices adds one independent H¹ class per edge; upon taking odd-clock invariants this adds d classes, by exactness of invariants. Reduced cohomology in every other degree is unchanged. In the next stage every new triangle has a unique long edge of distance k+1, and that edge belongs to no other new triangle. There are no larger faces containing it. The other two edges have distances 1 and k, so they were already in the nerve. Collapse each new triangle along its long edge; the pairs are disjoint as cells and permuted by the clock. This is an equivariant collapse onto the nerve.

Passing from the dual to the primal via equivariant Alexander duality preserves the total reduced Betti dimension. Adding d dual face orbits deletes d primal face orbits. Thus in the edge-only slice the primal chain dimension is down by d and the Betti dimension is up by d: its rank is **lower by d**. In the triangle slice the primal chain dimension is down by 2d and the Betti dimension is unchanged: its rank is also **lower by d**. In increasing primal degree, moving from the triangle slice to the edge-only slice does not increase rank; moving from the edge-only slice to the dyadic slice increases rank by d.

For example n=9, k=3 and the full odd clock give B=16 and d=1. The shortened caps 982, 986, 990 correspond to M=20,18,16 respectively. Relative to the rank at 990, their ranks are −1, −1, 0. This identifies two exact off-dyadic steps, without extrapolating to every intermediate cap or to integral descent.
