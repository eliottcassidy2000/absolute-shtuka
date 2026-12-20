# The two exceptional five-seam patch spaces have different joint distances

Use the [common-plane description of all five-seam exceptions in binary dimension four](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d0d03d9248b763ca14354cb4db6a910472d08f90/research/gauss-project11-five-binary-seams-f16-common-plane-exception.md). The 75 punctured sites have three possible degree-four patch spaces. Their least joint supports d_r for r independent scalar output bits are:
```
dimension 4, whole-line constants:   30,45,60,75
dimension 5, non-field exception:    24,39,51,63,75
dimension 8, field subline:          24,39,48,57,63,69,72,75
```
Thus the two exceptions have the same one- and two-bit costs. The third independent output distinguishes them: 48 edited sites versus 51.

## Field exception: an even-cut space on K_(5,5)

The five common planes U give five punctured U² sets, disjoint from each other, and the five punctured seams form another partition. Each pair of parts intersects in exactly three points. A patch is therefore a cut of the complete bipartite graph on these two five-element classes, repeated on triples. The pin requires an even total number of selected vertices. Complementing all selections identifies the same cut and preserves that parity. In particular choosing i plane parts and j seam parts gives weight 15(i+j)−6ij when i+j is even. The weight enumerator is
```
1 + 25 z^24 + 20 z^30 + 100 z^36 + 100 z^42 + 10 z^60.
```

For a subspace of cuts, zero edges force their endpoint labels equal, giving a partition into connected components of the zero-edge graph. A component has (a,b) vertices across the two shores and can contain all ab internal zero edges. Isolated vertices are allowed. With c components the dimension available is c−1, less one more if any component has odd size: the first subtraction identifies common complementation, the second enforces even parity. Thus in the odd-component case c≥r+2. The most internal edges can be at most floor((9−r)²/4), attained by one balanced component and singleton leftovers. To see the bound, a component of size s contributes at most floor(s²/4); the increments are nondecreasing, so at fixed c merge all excess sizes into one component and leave other sizes at one. In the all-even case c≥r+1 and r≤4, so sizes are at least two, giving at most (5−r)²+r internal edges. A balanced component and r two-point cross-shore components attain it. Take the larger applicable zero-edge count, subtract from 25 and multiply by three to get the displayed joint distances.

## Non-field exception: one common plane rather than five

Let l_i be the five seam switches and z the switch of the sole U². Pinning gives z=Σl_i. Each seam has twelve sites evaluating l_i and three evaluating l_i+z. The weight enumerator of the dimension-five space is
```
1 + 5 z^24 + 10 z^30 + 10 z^42 + 6 z^60
```
(where z is now the enumerator variable). Indeed the constant patches are even selections of seams; the other coset selects U² and an odd number of seams.

For r independent outputs, let H be the annihilator of their r-dimensional coefficient space; dim H=k=5−r. The zero-coordinate count is the total mass in H of the five e_i (mass twelve) and five e_i+u (mass three), with u=Σe_i. For k=0,1 the maximum is 0,12 directly. If u∈H, every included pair is complete, and at most k−1 unit vectors can be present since u is independent of any proper subset of the five unit vectors. This gives at most 15(k−1). Otherwise each pair contributes at most one vector. With a unit vectors present and a<k the mass is at most 12a+3(5−a). With a=k the span is a coordinate subspace: no complemented unit vector fits for k≤3, and exactly one fits for k=4. Combining the cases gives maxima 24,36,51 for k=2,3,4, attained by coordinate subspaces. Subtraction from 75 proves the non-field table. The whole-line case is just the even-weight code on five positions with each position repeated fifteen times.

This comparison is for supported Boolean corrections on finite seams, not whole-map repair distance or integral descent.
