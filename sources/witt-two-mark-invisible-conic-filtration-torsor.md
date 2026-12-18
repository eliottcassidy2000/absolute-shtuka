# Two conic marks leave exactly one movable filtration parameter

The [two-mark exception](https://github.com/eliottcassidy2000/math/blob/1d5caba9b2f9734381406689ed6044f04e4a9136/research/marked-conic-intrinsic-filtration-and-nonlifting-normal-scalars.md) leaves a conic invisible in the original bidegraded ring. Here is the complete family of invisible smooth conics on the fixed head space, and the exact action on them.

Write the marked points as [1:0:0] and [0:0:1], with tangents z=0 and x=0, respectively. The common ring is K[x,y,z][y t,xz t,xz t²]. Every smooth conic with these marked points and tangents is uniquely represented by

    q_c = xz−c y²,    c∈K×.

Indeed a homogeneous quadratic through both points has zero x²,z² coefficients. The two tangent conditions eliminate xy and yz and force a nonzero xz coefficient. The remaining y² coefficient is nonzero exactly when the conic is smooth. Conversely every q_c gives the same weighted filters at the two marked points: in the x≠0 chart the local head coordinates y/x,z/x have weights 1,2, and in z≠0 the roles of x,z swap. Those charts depend on the marked point and tangent, not c.

The conic-order filtrations are pairwise distinct on this fixed ring, since the order≥1 line in untagged degree two is precisely K q_c. Under a diagonal head map x→αx, y→βy, z→γz, the parameter transforms by

    c → c β²/(αγ).

Swapping x,z fixes c; rescaling the tag does not act on c. In particular the bidegraded automorphism group acts transitively on this family, and the stabilizer of any chosen filtration is the same subgroup αγ=β², together with the swap and tag rescaling. Over F_q the original group's action has exactly q−1 distinct filtration choices and the stabilizer has index q−1. Thus the forgotten parameter is real on a *fixed* set of head coordinates, but all choices give isomorphic filtered models once head rescaling is allowed. The automorphism group does not recover the choice: its stabilizer is identical for every nonzero c.

The degeneration can be made simultaneous without choosing coordinates anew: its degree-two conic symbol is the initial form of whichever line K q_c was chosen. The data needed to lift an automorphism therefore separate into fixing or transporting this line and matching its induced scale, rather than recovering a cross ratio from only two points. This is a statement about the marked conic model, not the full Witt carrier.
