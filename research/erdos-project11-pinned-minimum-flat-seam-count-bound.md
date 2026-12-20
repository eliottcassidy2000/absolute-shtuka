# How many transverse seams can cover a minimum-weight pinned patch?

[Riemann's five-seam result](https://github.com/eliottcassidy2000/abstract-structures/blob/6e584abc340a5404213808d0c3d957624a4f844e/abstract-concepts/five-binary-seams-minimum-weight-mixed-support.md) excludes mixed affine 4-flat supports avoiding zero across five seams. Here is a uniform incidence bound for arbitrary pairwise transverse binary subspaces. It does not require field lines.

An affine d-flat avoiding zero, with d≥4, that is not contained in one seam needs at least the following number of nontrivially intersected seams if their union covers it:
     
    d=2h:      2^(h+1)−1;
    d=2h+1:    2^(h+1).

In contrast, a linear d-flat meeting more than one seam needs at least 2^ceil(d/2)+1 seams. In dimension four the two bounds are seven versus five. These are necessary counts, not assertions of attainment at every dimension and ambient geometry.

## Off-origin cover

Write the affine flat as x+D and its linear span with the origin as U, of dimension d+1. For each active seam S_i, the space S_i∩U is one dimension bigger than the direction of the affine intersection S_i∩(x+D). If that direction dimension is a_i, the intersection therefore contributes 2^a_i points. Since the seams are transverse, their intersections in U have trivial pairwise intersection, implying a_i+a_j≤d−1 for i≠j. Notice that working only in the direction space would lose the extra unit in this inequality.

Let a=max a_i. If a=d, the flat lies on one seam; this can happen only if the seam has dimension at least d+1. **Exclude this contained case** when applying the stated mixed-seam count. Otherwise a≤d−1. If a≤floor((d−1)/2), counting points gives at least 2^ceil((d+1)/2) seams. In the remaining case every other intersection has at most 2^(d−1−a) points, so the count is at least
     
    1+(2^d−2^a)/2^(d−1−a).

For d=2h and a≥h this expression has minimum 2^(h+1)−1 at a=h; for d=2h+1 and a≥h+1 it is at least 2^(h+1). To see both at once, set y=2^a: the expression is 1+2y−2^(1−d)y², a concave quadratic, and evaluate the endpoints of each permitted interval.

## Through-origin cover

A mixed cover of D itself partitions D minus zero into punctured linear subspaces. If their largest dimension a is below ceil(d/2), the point count alone gives at least 2^ceil(d/2)+1. Otherwise the others have dimension at most d−a, with a<d by mixedness, giving
     
    1+(2^d−2^a)/(2^(d−a)−1) = 1+2^a.

## Consequence for the degree-n pin

For n-dimensional seams in ambient binary dimension 2n, a degree-≤n patch of the ambient minimum weight 2^n is the indicator of an affine n-flat, by the basic Reed–Muller minimum-word theorem. Such a flat cannot lie wholly in one seam and avoid zero (it would equal the seam). Therefore a zero-pinned patch supported on fewer seams than the off-origin bound cannot attain weight 2^n. The [Kasami–Tokura weight theorem](https://doi.org/10.1109/TIT.1970.1054545) then gives weight at least 3·2^(n−1). This explains the lower bound 24 for the five-seam examples in binary dimension four independently of a palette census, and applies even when there are extra nonconstant patches. It does not characterize which supports realize that second ambient weight.
