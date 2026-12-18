# Even equal conic marks: three relations, four after degeneration

For 2h distinct rational marks on a split smooth conic (h≥1), the equal-tag algebra has six minimal generators and three minimal relations. Its conic-order associated graded has seven generators and four minimal relations. This complements the [odd case](https://github.com/eliottcassidy2000/abstract-structures/blob/a99a07dbd7426dc2a6b68d425cb47019bccbc981/abstract-concepts/witt-odd-equal-mark-minimal-relations-and-conic-degeneration.md).

Let X,Y,Z restrict to s²,st,t², put Δ=XZ−Y², and choose F of plane degree h restricting to the binary product of the marked roots. The six generators are X,Y,Z and A=Ft,U=Δt,V=Δt², with t marking the common order. The relations are

    ΔA−FU,  UA−FV,  U²−ΔV.

After filtering by conic order add q, the order-one, zero-tag symbol for Δ. The four relations are

    XZ−Y²,  qA−FU,  UA−FV,  U²−qV.

In the associated graded presentation F is read as its boundary class.

**Completeness after degeneration.** Fix order j and tag n. Use the two transfers to move tags from A to q or U until the conic symbols hold min(n,2j) tags. Use U²=qV to pack them into as many V's as possible and at most one U. The remaining boundary factor has the forced power A^max(n−2j,0); its only remaining relation is XZ−Y², the usual binary second Veronese relation. Indeed the restriction is a free copy of binary even-degree forms times the specified nonzero root product. This also gives generation.

**Completeness before degeneration.** Filter the presentation variables by conic order (X,Y,Z,A order zero; q,U,V order one), and include q as a temporary seventh generator mapping to Δ. The relation XZ−Y²−q has initial term XZ−Y²; the three other relations are the three displayed transfer and packing identities with Δ replaced by q. Given a homogeneous kernel element, its lowest-order part is a combination of the four graded relations. Subtract the corresponding combination of their lifts and repeat. For any fixed plane degree the process terminates because each positive-order variable has degree two. Eliminate q using its defining relation. The same finite filtration argument lifts generation.

**Minimality.** The six unfiltered and seven filtered generators are necessary by the conic restriction and conic order: boundary lines and the first marked boundary section are indecomposable; the first conic factors at tags one and two cannot be supplied by a product of lower-degree tagged elements. For h=1, the possible degree-two product A² has tag two but nonzero restriction, so it cannot supply V. In the graded algebra q cannot arise from degree-one factors, which have order zero. For the unfiltered relations, UA and U² are separate, while the tag-one relation has quadratic part −FU when h=1, and no quadratic part when h>1. For h>1 its minimality instead follows from tag one: the tag-one component of the ideal is generated solely by ΔA−FU, since the other two relations have tag two, and a positive-degree multiple cannot replace that first generator. The four filtered relations have independent quadratic parts (XZ−Y², qA with possible −FU, UA with possible −FV, and U²−qV), proving graded minimality as well.

This is the equal-tag conic model, not the full Witt carrier.
