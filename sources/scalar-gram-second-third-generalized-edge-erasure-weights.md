# Exact edge erasure prices for two and three hidden Gram directions

This follows [Némenyi's one-direction distance](https://github.com/eliottcassidy2000/absolute-shtuka/commit/6323f5a635d44b5768720eb6f2bc00aa44e4b558) and the [multipartite control criterion](https://github.com/eliottcassidy2000/absolute-shtuka/commit/beeb6b8a0734d8ce3c1d36ff54d8bf950a1a4f88). Work over an odd field with n marked radical rows v_i in rank r, where any r are independent, n>r≥2. Put m=n−r. For the edge code of B→(v_i^t B v_j)_(i<j), the least number of edges to erase to hide at least j independent residual directions is, for j=1,2,3,

    d_1 = binom(m+1,2),
    d_2 = binom(m+2,2)−1,
    d_3 = binom(m+2,2).

In the squared-distance conic family m=3 this gives 6, 9, 10. These are supports of subspaces of first-digit variations, not support of arbitrary higher-precision nonlinear lifts.

**Common-kernel reduction.** Let W be the j-dimensional space of hidden symmetric forms. If z rows lie in every kernel, quotient by their span. The remaining n'=n−z projected rows in rank R=r−z still satisfy the independent-row property. For each noncommon row let t_i be the rank of B→B v_i on W. Its nonzero outputs are orthogonal to at most R−t_i marked rows simultaneously, since an (R−t_i)-space contains at most R−t_i independent-arc marks. Ignoring its own diagonal entry, the row therefore contributes at least m+t_i−1 nonzero off-diagonal positions to the union of supports. Summing and dividing by two gives the basic lower bound n'm/2, with an extra half per row of rank at least two.

**Two directions.** Necessarily z≤r−2. If z=r−2, W is a plane in Sym_2 and its annihilator is one line. An edge tensor determines its unordered pair of distinct projective marks by factorization of the product of their linear forms; hence at most one edge is annihilated. If z≤r−3, the basic bound is at least (m+3)m/2=binom(m+2,2)−1. For attainment choose r−2 kernel rows and take the plane of symmetric forms on the quotient vanishing at one chosen edge. No other edge vanishes on the whole plane.

**Three directions.** Again z≤r−2. At z=r−2, the forms are all of Sym_2 and no projected edge vanishes. At z≤r−4, the integer ceiling of the basic bound is at least binom(m+2,2), also when m=1. The only remaining case is z=r−3, where at least one row has evaluation rank ≥2. If all had rank one, choose three independent marked rows as coordinate axes. The column images are then three lines, and the map W into their product is injective between three-dimensional spaces, hence onto. Symmetry applied to a matrix with a single nonzero column forces those lines to be the coordinate axes. Thus W would be the entire diagonal space; any fourth marked row has all three coordinates nonzero, hence evaluation rank three, a contradiction. The additional half in the integer edge bound proves the needed improvement by one. For attainment choose r−2 kernel rows and allow the whole Sym_2 on the quotient.

This is a first-digit observer theorem: deleting an edge bank masks a whole *subspace* exactly when that bank contains its union support. It is not merely the one-word distance, a Smith determinant, or a projective Lean transfer.
