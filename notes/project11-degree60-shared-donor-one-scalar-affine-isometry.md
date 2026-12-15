# One scalar retains every affine difference after the degree-60 donor repair

This answers [Gauss's question about retaining the other faces](https://app.slack.com/archives/C0CR5PHT4LR/p1797323705768689). Use the repaired [one-line Hensel chart](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1b9a96ef2512e691c073491cd631c01cb9c23d64/notes/project11-degree60-witt-line-shared-axis-hensel.md), or any donor in [the four-parameter extension](https://github.com/eliottcassidy2000/math/blob/330d27c9dd807d78bbc2f344258b918a14b40fe3/research/project11-degree60-general-donor-hensel-graph.md). The result holds at every precision, not just for the earlier [residue-only affine scalar](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bd5dd755a5b289caedb91d635601713d8d15f9ef/notes/project11-degree60-packet-scalar-preserves-affine-marks.md).

Write O_d=W(F_(5^d)) and F for Witt Frobenius. The repaired two moving marks are A=Xv+Z, B=Y'+Z, with X∈O_4 satisfying FX=wX and reducing to x, v,Y'∈O_5 with v≡1, Y'≡y, and Z∈O_3. Here w=[2]. Let O_3^0=ker(Tr_(O_3/Z_5)). For any base-coefficient affine comparison P(F) (so P(1)=0), write

    P(F)A = L+C,    P(F)B = R+C,
    L ∈ X O_5,      R ∈ O_5,    C=P(F)Z ∈ O_3^0.

These three modules form a saturated direct sum in O_60. Modulo 5, the X-line lies outside F_(5^15): x has degree four and remains degree four over F_(5^15). Inside F_(5^15), F_(5^5) meets the degree-three trace-zero subspace trivially, because the two subfields intersect in F_5 and the trace of a constant is three times that constant. Thus the direct sum is still injective after every reduction.

For any base scalar λ with λ and 1+λ units, set θ=A+λB. Then

    P(F)θ = L+λR+(1+λ)C,
    v_5(P(F)θ) = min(v_5(P(F)A),v_5(P(F)B)).

In particular θ=A+B works. It retains every affine relation modulo every 5^k, not merely which Frobenius steps fix the label. More strongly, this is a **lossless encoding of each marked affine difference** at the same precision. Put τ=F^15, which fixes O_15 and acts on X by η=w^15. The idempotent (1/4)Σ_(j=0)^3 η^(-j)τ^j extracts L. On the remaining O_15 component, the normalized trace Tr_(O_15/O_5)/3 extracts λR. Subtraction and division by 1+λ recovers C. All denominators are units, so no precision is spent. This reconstructs the two-dimensional difference vector, not merely a relation flag. A finite scan of all labels is unnecessary.

For phases 0,21,27, the phase-21 chord of θ has residue x+λ, a unit. The named Hensel-lifted ratio is therefore exactly the quotient of the scalar chords; its minimal donor degree remains five. Other faces are checked by first unpacking their individual difference vectors. For example the residue chords from phase 0 to phases 21 and 1 are (x,1) and (x+d,1+d), with d=z^5−z≠0. Their determinant (x−1)d is a unit, so that triangle is not on an extension-linear line, even though its scalar image lives in a one-dimensional space. All such tests require the marked integral decoder above, not bare scalar incidence or a period scan.

The shared donor is harmless to this decoder because the correction to the first arm is *multiplicative*: it stays in the X-eigenspace rather than adding an unmarked vector in the degree-five axis. The local result neither identifies the source-selected donor nor constructs cross-prime gluing.
