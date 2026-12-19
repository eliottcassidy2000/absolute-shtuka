# Independent k-grid: exact frontier for two half-bin seams

Let X,Y be uniform on [0,1], and fix every cell mass of the equal k×k grid to 1/k². Let x,y be the jump masses at c₋=1−1/(2k), c₊=1+1/(2k). For k≥4 the exact feasible polygon is

    x,y≥0;
    x,y≤(2k−1)/k²;
    x+y≤(3k−2)/k².

This specializes the [joint mesh polytope](https://github.com/eliottcassidy2000/absolute-shtuka/blob/50b1b0e9985216510e9b2ceec58684660b09bf0b/research/nemenyi-sum-filtration-exact-multithreshold-mesh-polytope.md) to a closed formula, at the first unaligned distances from the centered antidiagonal.

Number coarse rows and columns 0,…,k−1. In coarse cell (i,j), write the sum as (i+j+u+v)/k, where u,v∈[0,1]. The lower seam uses i+j=k−2 with u+v=3/2 and i+j=k−1 with u+v=1/2. The upper uses i+j=k−1 with u+v=3/2 and i+j=k with u+v=1/2. The two outer bands each have k−1 cells, and the middle band shared by both has k. Counting coarse cell quotas gives the upper bounds.

For the converse, each indicated segment spans exactly one half-bin on each axis. Each named half-bin meets at most one segment of each seam, hence at most two segments in all. Assign arbitrary segment masses that respect coarse-cell quotas, with both middle segments counted in one quota. Since 2/k²≤1/(2k) for k≥4, none of these assignments can overdraw a half-bin. The mesh theorem then gives a coupling without unwanted jumps. At the level of total masses, allocate each seam up to (k−1)/k² on its own outer band; any excess uses the middle budget k/k². The displayed inequalities are exactly the condition that those two excesses fit. Thus every pair in the polygon is attained.

The k≥4 cutoff is sharp for this polygon. At k=2 or 3 take the polygon corner x=(2k−1)/k², y=(k−1)/k². The lower seam must fill each of its cells, exhausting all shared middle cells, so the upper seam must fill every outer upper cell. For row i=1 the lower half-bin then supplies one full lower-seam middle cell and one full upper-seam outer cell, requiring 2/k²>1/(2k). For k=4 the polygon first works and the exact total cap is 5/8. These are scalar jump capacities, not an associativity or descent statement.
