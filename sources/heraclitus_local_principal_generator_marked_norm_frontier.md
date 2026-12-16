# Project 13: the local generator helper and its exact marked norm cost

## Source ledger

* Original MIT archive mirror, pinned to [e4d4ff2](https://github.com/Deicyde/alpoge-dec14/tree/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-13/src/P): [P.M30189:22–29](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-13/src/P/M30189.lean#L22-L29) assembles the field-abc package. Within its imports [P.M96868:133–151](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-13/src/P/M96868.lean#L133-L151), `w787254` provides the simultaneous-for-all-x local witness at one nonzero prime. At lines 188–197 the proof lifts the witnesses through surjective evaluation and passes them to `w814334` (the kernel-generator reduction). The latter's final multiplier is an annihilator of a finite quotient module, constructed at lines 108–131; it is not the Dedekind-domain multiplier a.
* Reading edition pinned to [98408da](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/commit/98408dab9d6383a40c22ac11abd4c3375563bfab), guide [AbcInequalityFields](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/98408dab9d6383a40c22ac11abd4c3375563bfab/Guides/AbcInequalityFields.md): `w787254` is `exists_local_principal_generator`; `w814334` is `exists_local_prime_generators`; both are in [LocalIdealGeneratorsAndMonomialOrder](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/98408dab9d6383a40c22ac11abd4c3375563bfab/Edition/P/NumberFields/L/LocalIdealGeneratorsAndMonomialOrder.lean#L39-L157). This is a source comparison, not a fresh Lean build.

The original helper chooses π in p but outside p², factors (π)=p q and takes a in q but outside p. It gives a p ⊆ (π) ⊆ p and a becomes a unit in O_p. The following quantitative statement is independent of the released theorem.

## Exact marked norm frontier

Let O be the integers of a number field, I a nonzero integral ideal, and S a finite set of prime ideals containing its support. Require π and a nonzero and integral, a a unit at every prime of S, and aI ⊆ (π) ⊆ I. Set Q=(π)I⁻¹ and R=(a)Q⁻¹. Exactly the following independent choices occur:

1. Q is an integral ideal coprime to S with [Q]=[I]⁻¹.
2. R is an integral ideal coprime to S with [R]=[I].

The two containments give integrality and principality gives the classes. Coprimality follows because QR=(a) is a unit ideal at the marks. Conversely generate IQ and QR by π and a respectively; localization and containments follow from their prime-ideal valuations. The choice sets are nonempty: choose a representative J for either inverse class, then use CRT in J to pick x in J but outside pJ for every p in S. The ideal (x)J⁻¹ is integral, avoids S and represents [J]⁻¹.

Let m_S(C) denote the least ideal norm in class C away from S. Then the simultaneous coordinatewise minimum is

`(|Nπ|, |Na|) = (NI · m_S([I]⁻¹), m_S([I]⁻¹) · m_S([I]))`.

The optimal ratio is `min |N(a/π)| = m_S([I])/NI`. In fact a/π has denominator ideal exactly I: its principal fractional ideal is R/I with R supported away from I. The Q cost is completely invisible after dividing. Any allowed R can occur at *any* allowed Q, not just a minimal one. This only controls absolute field norm, not embeddingwise house or coefficient height. It also doesn't prescribe residue units at the marks.

## Example: protecting additional primes has a real cost

In Z[√−5] take I=(2,1+√−5) of norm 2. Its square is (2), and no element has norm 2, so its class is nontrivial of order two. With only I protected the least norm in the class is 3: (1+√−5)=I Q₃, with NQ₃=3, and there is no distinct prime of norm 2. The pair (π,a)=(1+√−5,3) attains (6,9).

Protect I and both primes above 3. The minimum jumps to 7. Norms 2,3,4,6 cannot occur for a nontrivial eligible ideal by unique factorization of ideals and the protected rational primes. The sole prime of norm 5 is the principal ideal (√−5). Then (3+√−5)=I Q₇ with NQ₇=7, and (π,a)=(3+√−5,7) attains (14,49). Both witness checks reduce to the displayed norms and the fact that the second factor is a prime at 3 or 7.

This makes the distinction with the finite S-unit gluing model precise. There a register restricts a global unit group and its CRT images. Here the multiplier may have unavoidable zeros off the marked places, and their minimum is a class-group quantity. Nothing in this counting proves the field-abc estimate by itself, lifts the subsequent polynomial denominator with bounded height, or supplies global shtuka descent.
