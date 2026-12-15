# Complete multipartite control of Gram Smith digits: the K3,3 boundary

This refines the [minimum edge bank criterion](https://github.com/eliottcassidy2000/absolute-shtuka/commit/69d6380cd9bbb1f10111999cecf51d944f3a0db1). Let K be the radical of an odd-residue-characteristic symmetric chart, and allow only edges crossing a vertex partition P_1,…,P_t to change at the common precision. Then all residual Smith coordinates are controllable exactly when **no nonzero vector of K is supported within one part**, or equivalently the radical rows outside each part span K*. Any full bank contains a basis of r(r+1)/2 control edges, where r=dim K, and the integral lift is digitwise bijective on that chosen bank.

In fact, write V for the matrix with independent columns a basis of K. The annihilator of the cross-part edge tensors consists of symmetric B with V B V^t block diagonal along the partition. If this matrix is nonzero, a nonzero column is a vector of K supported in one part. Conversely any such vector yields a rank-one symmetric matrix supported on that part, hence an annihilator. Injectivity of B↦V B V^t follows from the full column rank of V. This sees the actual locations of hidden coordinates, not just r.

For two parts, if their respective row spans are U and W, the number of independently controllable first-digit directions is

    dim(U) dim(W) − binom(dim(U∩W),2).

Symmetrize U⊗W; its kernel contains precisely the antisymmetric tensors in (U∩W)⊗(U∩W). Full control needs and is implied by U=W=K*, so both halves must contain at least r ports.

## Conic family and the exact part threshold

Take n distinct t_i over F_p, n≥4, and the hollow transverse form s_ij=(t_i−t_j)^2. Its rank is three as in the [five-point example](https://github.com/eliottcassidy2000/absolute-shtuka/commit/69d6380cd9bbb1f10111999cecf51d944f3a0db1), so r=n−3. If a radical vector is supported on at most three vertices, the three moment equations against 1,t,t² and the Vandermonde determinant force it to be zero. Every four vertices support a nonzero radical vector because those three equations on four variables have a kernel. Thus, regardless of where the named vertices lie, a partition controls the entire block **iff each part has at most three vertices**. The fewest parts is ceil(n/3). Among complete multipartite banks the fewest available edges is obtained by filling as many parts of size three as possible, with one residual part.

- At n=6, K3,3 is exactly the last two-part full-control bank; six of its nine edges can be chosen as independent controls. The residual block is 3-by-3.
- At n=7, no bipartite bank can control the full 4-by-4 residual block. K_(3,3,1) can. If bipartiteness is dropped, a K5 on any five named vertices supplies the ten independent edges: any four rows form a basis (the complementary three separate the radical), and the fifth row has no zero basis coefficient, by the same basis property. The basis clique plus its common spokes is K5.

These are exact scalar graph thresholds and do not assert that K5 and K3,3 classify general tangent gluing or lift the Lean endpoint.
