# Minimum-degree rigidity for transverse binary graph seams

The [four-field-line theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/af435db263d07de8288b71793685e4a737cf2f5e/research/erdos-project11-four-seam-low-degree-rigidity.md) does not actually require a field pencil. Let W=F₂^n, n≥4. Take the vertical and horizontal spaces and graphs t=A_i s of r−2 linear operators W→W. Assume every nonempty binary sum of the A_i is invertible and r−2≤floor(n/2). A pinned scalar patch supported on these r seams and of degree ≤n is exactly a sum of their indicators with coefficients of total XOR zero. Every nonzero such patch has degree n. The scalar dimension is r−1.

In particular **any four pairwise transverse n-dimensional F₂-subspaces in dimension 2n** satisfy the theorem: normalize two as the axes and the other two as graphs A and B. Their transversality says precisely that A, B and A+B are invertible. No commutativity or ambient field multiplication is needed.

## The graph-cover rigidity bound

Let M be the binary span of the A_i, with R≤2^floor(n/2) elements, all nonzero members invertible. If an affine T(s)=L(s)+v satisfies T(s)=B(s) for some B∈M at each s≠0, then T is one of the maps in M.

For each B, the nonempty solution set is an affine space directed by ker(L−B); the directions for distinct B have trivial intersection. If one set has dimension n then T=B globally. Otherwise write d for the maximum dimension. If d>n/2, the total cardinality is at most
     
    2^d + (R−1)2^(n−d) < 2^n−1.

For the strict bound, replace R by 2^floor(n/2); the expression is convex in d, so it suffices to substitute d=floor(n/2)+1 and d=n−1. Both endpoints are below 2^n−1 for n≥4. If d≤floor(n/2) and n is odd, the total is at most 2^(n−1). If n is even, covering 2^n−1 points with at most 2^(n/2) spaces of at most 2^(n/2) each forces every space to attain maximum size: dropping a dimension loses at least two points. If v=0, each contains zero; counting only nonzero points is already too small. If v≠0, the spaces are disjoint (an intersection forces s=0 by invertibility of the map difference), and none contains zero, so the full 2^n points do not fit. This proves the claim.

## Extracting the graph cover from polynomial degree

For nonzero s, only t=0 and t=A_i s can contribute. Let f_i(s) be the patch value on the i-th graph. The full t coefficient is constant p. The n coefficients missing one t bit, each shifted by p, together give an affine map T whose value for nonzero s is Σ_i f_i(s)A_i s. The graph-cover lemma makes T a fixed operator B∈M. Because differences in M are invertible, evaluation at any nonzero s is injective on M. Thus every f_i(s) is constant, and the full t coefficient makes the horizontal value constant as well.

Subtract the sum of the corresponding nonvertical indicators. What remains is supported on the vertical seam. A function supported there has the exact form δ(s)·V(t) with disjoint variables; thus its degree is n+deg(V) when nonzero. At degree ≤n it is constant along that seam too. The pin gives the single XOR relation, and each nonzero pinned patch has a nonzero constant on some punctured seam, showing exact degree n by restriction. This extends the field-line result but imposes an invertible-span condition for more than four seams.
