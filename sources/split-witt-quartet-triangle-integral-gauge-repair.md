# The missing quartet bit measures the parity of the projective frame

The [integral quartet analysis](https://github.com/eliottcassidy2000/abstract-structures/blob/48c431cb289157f0dd1dac8862b2789df8eb3df7/abstract-concepts/split-witt-six-mark-integral-bases-and-gauge-bit.md) isolates an A/2A class missed by all quartet reports. For genuine bracket valuations this bit is geometric: a change of projective frame flips it precisely when its determinant has odd valuation. One triangle resolves it in a fixed frame, and the frame-normalized answer is canonical once an anchor triple is named.

Let K be a discretely valued field, and let x_i be distinct points with chosen nonzero homogeneous vectors v_i. Set w_ij=v(det(v_i,v_j)). Rescaling representatives adds the vertex gauge u_i+u_j for integral u_i. If a common G in GL₂(K) is applied, all w_ij additionally gain v(det G). The parity of this integer is intrinsic to the element of PGL₂(K) because multiplying G by a scalar changes it by an even integer.

For three fixed distinct names a,b,c define tau=w_ab+w_bc+w_ca mod 2. It is invariant under all integral vertex gauges; a projective frame change adds v(det G) mod 2. A hidden constant shift of the complete edge table adds exactly that constant mod 2. Thus the normalized quartet report plus tau gives precisely the full pair table modulo integer vertex gauge: if two pair tables agree on quartets their difference is a constant table plus a vertex gauge, and agreement of tau makes the constant even. Every triangle works, and modulo 2 its three edges constitute a literal XOR. Four-edge comparisons cannot recover this missing bit.

## The marked frame interpretation

Let G take the anchors (a,b,c) to (infinity,0,1). Their three primitive representatives there have bracket valuations zero, so

    v(det G) = tau mod 2.

This does not depend on the choice of scalar representative of G. Alternatively, write v_c=s v_a+t v_b with s,t nonzero. The projectivity induced by the matrix with columns s v_a,t v_b sends (infinity,0,1) to the anchors. The determinant valuation is v(wedge(a,c))+v(wedge(b,c))−v(wedge(a,b)), equal to tau modulo two. The two signs give the same parity for the inverse. Consequently tau is not a residue-invariant of the projective configuration alone: it specifies which determinant parity is needed to transport from the present chart to the marked one.

For an explicit dyadic family take a fixed residue-separated configuration over a large enough finite residue field and apply diag(pi,1) in a chart with all points integral. Every pair bracket valuation increases by one with the primitive affine representatives; all quartet readings stay unchanged and the triangle bit flips. The known rank tests therefore miss a real geometric move, not just an unrealizable abstract edge table.

This is the local determinant parity, equivalent to the bipartite color change of a projective frame acting on its lattice tree. It does not furnish global gluing or identify a cross-prime height norm.
