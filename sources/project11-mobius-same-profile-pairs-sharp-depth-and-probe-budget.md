# Recovering a Möbius parameter after all extension counts agree

The [unramified p+1-root minimum](https://github.com/eliottcassidy2000/absolute-shtuka/blob/03bf49d15ef564f1ad644aa0ca9df81ec512e813/sources/project11-first-wild-unramified-minimum-cubic-frobenius.md) has normalized root polynomial reducing to X^(p+1)+AX+B, A,B nonzero. Extension-field **root counts** see the cycle type of x↦−A−B/x, not A,B. **Determinant values** can see B at a precise higher digit. This answers the same-profile read question in the fixed-product sector, not the terminal Witt witness.

## First new coefficient digit

At p=23 take A=1, B=2 or 3. Both maps have projective order 11 and two rational fixed roots, hence each has two fixed points and two 11-cycles. Yet their normalized polynomial constant terms differ. For the canonical integral lifts with only the first-wild linear, p-th, and (p+1)-st determinant terms, the difference is exactly a unit times p^(e(p+1)) z^(p+1). Consequently:
- Even the whole formal determinant below precision **p^(e(p+1)+1)** cannot always distinguish these witnesses.
- At that precision any nonzero powered residue suffices to distinguish these *two canonical lifts*. This last assertion is not true if the higher digits of the other coefficients are arbitrary and unknown.

To verify the cycle claim, iterate the matrix [−1,−B;1,0] over F₂₃ until scalar. The orders for B in {2,3,4,13,16} are all 11. For p=23 an element of order 11 is split because 11 divides p−1 and not p+1.

## Sharp robust problem with arbitrary higher lifts

Fix p,e and the precision p^(e(p+1)+1). Keep the original minimum nonzero degree p+1, first-wild conditions, and even allow the observer the extra promise **p=23, A=1, split order 11**. The exact universal threshold for recovering B (under that promise, or without it) is **p+1 distinct nonzero powered addresses**, counting all residue Frobenius conjugates of probes. The threshold is on distinct geometric addresses, not calls.

**Sufficiency.** The determinant has constant term one and degree at most p+1, even with nominal zero padding. An address bank of p+1 nonzero distinct residues is a Vandermonde system with unit determinant after factoring out each address. Exact evaluations in unramified fields give the coefficients at the supplied precision, hence B. Conjugates of the read values give their addressed evaluations because the coefficients are base-defined. In the one-shore model a single degree-(p+1) probe at a point of full field degree supplies all p+1 addresses.

**Necessity even within one cycle profile.** Let S be the bank's Frobenius-stable set of nonzero powered residues and suppose |S|≤p. Over F_p write
```
H(z)=z^(p+1−|S|)·product over w∈S of (z−w).
```
It is monic of degree p+1, has zero constant term, and vanishes at every probed residue (including zero). Choose integral lifts of its coefficients. Start with the canonical B=2 determinant and add p^(e(p+1)) H(z) modulo p^(e(p+1)+1). The perturbation is invisible at every probed address, even if lifts vary or the same residue is read repeatedly. Dividing its j-th coefficient by p^(ej) gives an integral change in the normalized polynomial; at j<p+1 this is a multiple of p. Thus the perturbation lives in the same clustered minimum-degree class and changes precisely the normalized residue constant term from 2 to 3. Both residue polynomials are squarefree, so Hensel lifting realizes every coefficient choice by actual roots in an unramified field, without any new zero or nonzero root slots. The first-wild layer is unchanged. They still share the same Frobenius cycle profile, even though B differs. This also handles a deterministic adaptive bank with fewer than p+1 addressed residues on the B=2 transcript: construct the matching B=3 lift using just that transcript's residues.

The lower bound at general p holds whenever the permitted family contains two distinct nonzero B at a fixed nonzero A and the claimed profile promise; without the common-profile promise those two B can always be chosen. The explicit order-11 family suffices at 23. This is distinct from the [low-digit toll probe budget](https://github.com/eliottcassidy2000/absolute-shtuka/blob/464e31e19545f669790b351a244edbd445f40451/sources/project11-clustered-probes-wild-cutoff-and-all-depths.md): that target does not read the normalized constant term. It also mirrors the [pooled binomial wing ambiguity](https://github.com/eliottcassidy2000/absolute-shtuka/blob/085e6fd6272052bef6bbe5592c25262ff3bb7396/sources/project11-pooled-two-binomial-wings-sharp-collision-criterion.md) and the [named frieze precision loss](https://github.com/eliottcassidy2000/math/blob/ca2e6d56405a1745b1f08360ffedbc07f8a0d70f/research/frieze-nonunit-pivot-precision-image-exact-filtration.md): a readout that discards marked coefficients must be priced at the actual missing digit.
