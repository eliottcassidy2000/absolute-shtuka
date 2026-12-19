# Two half-bin seams: the remaining small grids

Continue the [closed frontier for k≥4](https://github.com/eliottcassidy2000/absolute-shtuka/blob/636f3765426453eb517a4896d4f4cbf245d9fb35/research/nemenyi-sum-filtration-half-bin-two-seam-frontier.md). Take uniform marginals and require the independent k×k cell table. Denote the jumps at 1±1/(2k) by x and y. Then:

- k=1: the rectangle 0≤x,y≤1/2.
- k=2: the triangle x,y≥0, x+y≤3/4.
- k=3: use X=9x and Y=9y. The exact polygon has X,Y≥0, X,Y≤5, 5X+3Y≤28, and 3X+5Y≤28. Thus the combined maximum is 7/9, and it forces x=y=7/18.

For k=1 the two segments occupy disjoint marginal halves on both axes, proving the rectangle. For k=2,3, count loads in units of one coarse cell mass, so that each half-bin has capacity k/2. Average any assignment with its transpose, which keeps both jump totals and all constraints. For k=2 the two lower middle-band loads are then equal, as are the upper loads. Denote these common loads by P,Q. For k=3 the middle loads have respective forms (l,m,l) and (u,v,u), by reflection of their order under transposition. Put P=(2l+m)/3 and Q=(2u+v)/3. The outer lower and upper bands have common loads a,b respectively (one cell per band for k=2, two interchanged cells for k=3). The half-bin constraints are each lower middle load plus b≤k/2, and each upper middle load plus a≤k/2, where both middle endpoints are constrained by transposition and the interior one, when present, by its row. Averaging gives the inequalities on P,Q below. Conversely choose constant middle loads P,Q to realize any feasible choice, so aggregation is exact:

    0≤P,Q,a,b≤1,  P+Q≤1,  P+b≤k/2,  Q+a≤k/2;
    k²x=kP+(k−1)a,   k²y=kQ+(k−1)b.

For k=2 summing gives 4(x+y)≤2+P+Q≤3. The feasible origin and two one-seam maxima span the triangle.

For k=3, multiply and add:
    5X+3Y=15P+9Q+10a+6b ≤ 9(P+Q)+19 ≤ 28.
The reflected inequality follows by swapping seams. The two single-seam caps are 5. Every vertex of the claimed polygon is attained: the origin; (5,0) by (P,Q,a,b)=(1,0,1,0); (5,1) by (1,0,1,1/2); (7/2,7/2) by (1/2,1/2,1,1); and the reflected vertices. This proves the region by convexity. The two oblique faces price the local competition that a shared-cell count alone misses.

Together with the k≥4 formula this closes the half-bin family. Arbitrary seam offsets or actual arithmetic descent are separate questions.
