# A moving rational mark gives a 3/2 counting exponent

Complement the [adaptive upper count](https://github.com/eliottcassidy2000/abstract-structures/blob/04d107ac6bb37cc8332fc3727a5e7a3c7c680e31/abstract-concepts/split-witt-adaptive-anchor-count-uniform-exponent.md). For every fixed eligible g>=6 and every epsilon>0, the count of labelled rational projective banks whose split residual product is at least delta is

    Omega_(g,epsilon)(delta^(-3/2+epsilon))

as delta tends to zero. This does not match the adaptive upper exponent, which is between 9/2 and 6. The argument uses one moving rational mark, with the other g-1 marks fixed.

Fix g-1 distinct rational anchor points, including 0,1,infinity, and let the last point range over primitive pairs (a,b), max(|a|,|b|)<=H, with positive b. Exclude the finitely many fixed points. There are order H² such pairs (the main term follows by the elementary Möbius sum for coprime lattice points), all representing distinct labelled projective banks: a projectivity fixing 0,1,infinity is the identity.

At primes outside a fixed finite set, the fixed anchors are already distinct in P¹(F_p). The moving point can collide with at most one. Thus every nonzero charged clade is a pair and has charge delta_g=(g−3)/(3(g−1)). At the finitely many excluded primes the charge still obeys the same upper bound plus a constant depending on the anchors. Indeed the tree on the fixed anchors is unchanged after deleting the moving leaf. Every edge inherited from this fixed tree has total length bounded by its total fixed bracket valuation, even if the insertion splits an old edge into two. A newly extended edge whose restriction to the fixed tree is trivial can separate the moving point together with only one fixed point (otherwise it would give a nontrivial split between fixed points); pendant edges have zero charge. Such a pair depth is bounded by the valuation of its bracket in the primitive integral chart. Equivalently use a rooted homogeneous residue tree: any clade involving at least two fixed anchors has its length bounded by a fixed pair valuation, while positive lengths involving the moving leaf and just one fixed leaf are bounded by their pair valuation. Hence the total charge D obeys

    D <= delta_g log prod_i |a b_i−b a_i| + O_g(1)
      <= delta_g (g−1) log H + O_g(1)
       = ((g−3)/3) log H + O_g(1).

Here infinity is handled by its primitive bracket, not omitted. The [quartet-height law](https://github.com/eliottcassidy2000/abstract-structures/blob/c554d755e24207db032c31597363c4740ae534c0/abstract-concepts/split-witt-quartet-height-power-decay.md) or its cumulative-error refinement gives log R>=−D−o(D). This already proves the dimension-dependent lower exponent 6/(g−3). In particular at g=6 it gives a lower exponent 2, **stronger than 3/2**. For general g the displayed dimension-independent statement needs a further construction, so the rigorous conclusion of this note is the dimension-dependent bound 6/(g−3), in particular 2 at six marks.

This constructs projective configurations for the split model; it is not a result about absolute-shtuka gluing.
