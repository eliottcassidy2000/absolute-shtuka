# Project 04: optimal cylinder order is a prefix-tree tour

Use [Hardy's sharp prescribed-order schedule](https://github.com/eliottcassidy2000/absolute-shtuka/commit/3f42aae6ed38395cb297ab696f8258b3ab40d6fc) for pairwise disjoint cylinders. Take the finite residue prefix tree from the root (depth zero) to the cylinder leaves; include unary edges, or retain their lengths after contraction. For two leaves their lowest common ancestor has depth equal to their common prefix length. Let d_j be the depth of the j-th leaf in a proposed order and let delta(i,j)=d_i+d_j−2 ell_ij be their tree distance.

## Closed formula for every order

The recurrence k_j=max(d_j,max_(i<j)(k_i+d_j−ell_ij)) becomes, after subtracting d_j/2, the longest-path recurrence
`h_j=max(d_j/2, max_(i<j)(h_i+delta(i,j)/2))`.
By the triangle inequality, inserting every skipped point cannot decrease a path length, including points skipped before the starting leaf (using the root as the fixed starting vertex). Thus
`k_j=(d_1 + sum_(i<j) delta(i,i+1) + d_j)/2`.
Equivalently, k_j is half the length of the closed walk from the root through the first j leaves and back to the root. This applies to any order, not just a distance minimizer.

## Exact reorderable cost and all minimizers

Each edge of the full prefix tree appears at least twice in that closed walk, once in each direction. A depth-first visit uses every edge exactly twice, so the minimum of max_j k_j is exactly the number of prefix-tree edges, counting their lengths. To characterize equality, an edge to a subtree is traversed twice the number of contiguous runs of that subtree's leaves in the linear visit order. Its cost is minimal precisely when those leaves are consecutive. Hence the optimal orders are exactly the depth-first leaf orders obtained by independently permuting the children at every branch. For labeled leaves the number of such orders is the product of b! over branch vertices of outdegree b. For any order the excess precision is the sum over edges of (number of visits to that subtree minus one), weighted by edge length.

In any minimizing order, each prefix schedule k_j counts the edges in the tree spanned by the first j leaves and the root: the same contiguity property holds under restriction. If adjoining one new cylinder preserves disjointness, the new optimum increases only by the length of its fresh branch past the deepest shared prefix. These bounds price rank-two local comparison schedules. They do not change the Lean source or a global section estimate.

Euler's comb, with leaf depths 2 through L and longest common prefixes min(i,j)-1, has L−1 internal chain edges and L−1 leaf edges, giving 2L−2. A full q-ary depth-h comb-free tree gives q(q^h−1)/(q−1) as the precision cost; the count of required leaves is q^h and must not be confused with the precision.
