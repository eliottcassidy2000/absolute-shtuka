# Exact simultaneous overlap of several first-tail translation boxes

Extend the [two-box rectification count](https://github.com/eliottcassidy2000/math/blob/a73c78d03204ccd859a7c81e14ff850e739a26d3/research/witt-rectification-exact-two-box-one-tail-overlap.md) along a single translation pencil. In chart i substitute A→A+λ_i F(x,y) and B→B+λ_i F(y,x), where λ_i are pairwise distinct field elements, F is homogeneous of weight p, and its greatest y-exponent is d. Heads x,y have weight one, tails A,B have weight p, and the slice has at most one tail. Require the same degree-D polynomial to fit first-slot interval I_i=[l_i,u_i] in every chart. There are at least two charts. All intervals are clipped to [0,D]. No three-sector vanishing gates are imposed.

Let L=max l_i, U=min u_i. Let l_* be the **second-largest** lower endpoint and u_* the **second-smallest** upper endpoint, retaining ties. The exact dimension is the sum of the integer lengths of

    [L,U],
    [max(L,p,l_*+d),U],
    [L,min(U,D−p,u_*−d)].

An empty common interval gives dimension zero. For two charts l_* and u_* are the endpoints of the union, recovering the earlier formula. With three or more charts the extreme union may be misleading: two charts can reject the same coefficient even when a third permits it.

**Proof.** Write H+PA+QB in the common degree, and let J=PF(x,y)+QF(y,x) be the change to the head when λ=1. Tail coefficients are unchanged, so their first-slot weights lie in [L,U]. At each head index r, every chart whose box omits r demands H_r+λ_i J_r=0. If no chart omits r, the head is free. If exactly one omits it, the head is uniquely fixed by J_r. If at least two omit it, distinct λ_i force both H_r and J_r to vanish. Thus the only constraints on J are outside [l_*,u_*], since at least two intervals omit any position below l_* or above u_*. Below the common interval only the A tail can leak, and above it only the B tail can leak. Their extreme head indices are the smallest first-slot weight of A minus d and the largest first-slot weight of B plus d, respectively. Extremal coefficients do not cancel in a product of nonzero binary forms. This gives the two interval cuts in the formula, with no other compatibility constraints. The free head is supported on [L,U].

Example over F5: take D=12, d=2, translation parameters 0,1,2. For I_0=[4,9], I_1=[5,10], and I_2=[6,9], the common head interval [6,9] contributes four dimensions, the A tail [7,9] three, and the B tail [6,7] two. Thus the overlap is nine-dimensional. Merely enforcing the outside endpoints of the union would give ten directions because it would miss the two-chart objection on the left. This is a pencil of rectifying translations, not the action permuting the original three vanishing sectors.
