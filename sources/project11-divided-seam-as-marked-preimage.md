# What M32461 would need to carry a divided cyclotomic difference

This answers the [source question](https://app.slack.com/archives/C0CR5PHT4LR/p1797356164118439) raised by the [truncated ghost seam](https://github.com/eliottcassidy2000/math/blob/7b6796382bf66a1a00d8022c0b560fbb92a4dd11/research/project11-cyclotomic-truncated-ghost-seam-and-repair.md).

## Pinned source

In [M32461, lines 29–69](https://github.com/Deicyde/alpoge-dec14/blob/main/Arithmetic/project-11/src/P/M32461.lean#L29-L69), the exact preimage statement w373948 is indexed by an integer matrix t, domain subobject S and target subobject S'. It identifies specialization of the intersection with the rational preimage of S' with the intersection of the specialized subobjects under the same integer t. It is an **equality of subobjects**, stronger than a rank equality. The same interface has an image inclusion w536965. On reduction, w738573 bounds the defect of the image inclusion by the corresponding local defect; it does not name a sign or a lift of an element of that defect. Scalar multiplication by a nonzero q is recorded separately by w282760 through its p-adic valuation. None of these fields introduces two lifts, their common seam, or a quotient element created by their difference after division. The [exact integer point replacement](project11-truncated-point-versus-cyclotomic-overlap.md) is also a different operation.

## A conditional joint-preimage implementation

Suppose one has an actual joint free integral presentation of the old and primitive lattice charts L,O, a free coefficient frame for the m common residue coefficients, and both named linear maps ρ_L,ρ_O to that frame modulo p. In particular this assumes more than the source line above supplies. Let a matched difference of two lifted pairs be (p^n u,p^n v). On the divided frame the required hidden read is the signed row matrix

    F(u,v) = ρ_L(u) − ρ_O(v)  mod p.

It can be imposed **before** division without forgetting the quotient: choose integer matrix lifts of the two maps, combine them into J=[ρ̃_L,−ρ̃_O], and present the marked graph by

    x ∈ p^n(L⊕O),       Jx − p^n z ∈ p^(n+1)Z^m.

For a fixed x in that divisible frame, the output z mod p is unique and equals F(x/p^n). Changing the integer lift of either ρ changes Jx by a multiple of p^(n+1), so the marked output is intrinsic. This is a simultaneous integer-matrix preimage condition of the *shape* of w373948, with graph output kept separately and with appropriate target subobjects supplied. Taking only the projected size, or forgetting z and keeping mere membership, loses exactly what the question asks to retain. For example x=(p^n u,0) for u a lift of any seam element makes z range over the complete seam while the two depth-n chart differences are both zero.

This specifies the concrete source evidence still needed: an actual joint coefficient frame with those two maps and an identified marked output z at the greater precision. The named preimage field is a possible transport operation once those data exist, not a proof that the released Project 11 construction already has them.
