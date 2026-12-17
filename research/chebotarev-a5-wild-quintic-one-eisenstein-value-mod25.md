# One Eisenstein polynomial value reads the wild A5 involution flag

Extend the [quintic fingerprint and wild ambiguity](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7d426149e6d4b309ef2518b6684abcb4c06fcea1/research/chebotarev-a5-involution-quintic-fingerprint-wild-ambiguity.md). Suppose the quintic point-stabilizer field of an A5 extension is totally ramified at 5. Let P be the Eisenstein minimal polynomial of **any local uniformizer** pi, and let delta be the local discriminant exponent. The correction flag is now computable without constructing the Galois closure:
```
Contributes one extra to the half-cyclic involution count
    iff  delta = 8  and  -P(-1) != 1 mod 25.
```
The second test is one polynomial evaluation. It cannot be replaced by delta alone.

## Discriminants separate the two dihedral inertia types

Write E for the local quintic and L for its Galois closure. The possible (D,I) are (C5,C5), (D10,C5), (D10,D10); only the second contributes. For any such E, delta≤9: the derivative P'(pi) has term 5 pi^4 of valuation 9 in E, and each of the other possible terms has a different valuation residue modulo 5. So the least term does not cancel and the different exponent is at most 9.

If D=I=C5, all four nontrivial characters have the same conductor at least two. Their conductor–discriminant sum (residue degree one) is at least 8 and divisible by four; hence delta=8. If D=D10 and I=C5, write F for the unramified quadratic field. L/F is again totally ramified cyclic of degree five; L/E is unramified quadratic. The relative different exponents of L/F and E/Q5 agree by the different tower identity, so the same bound gives delta=8.

Finally, suppose D=I=D10. The quadratic subfield F of L is now tamely ramified. Let m+1 be the conductor of a nontrivial character defining L/F. Then the different of L/F has exponent 4(m+1), and the different of L/Q5 has exponent 4(m+1)+5. Over E the remaining extension L/E is tamely ramified quadratic, so 2 delta+1=4(m+1)+5, or delta=4+2m. Here m≥1 is odd: choose a uniformizer of F negated by its nontrivial conjugation (take a square root of a rational element of valuation 1). The action on U_m(F)/U_(m+1)(F) is multiplication by (−1)^m. The class-field character is nonzero on this quotient and is inverted under conjugation, because the latter inverts C5. Therefore m is odd. The delta≤9 bound forces m=1 and delta=6. These arguments use the [local reciprocity and different filtration](https://www.math.columbia.edu/~chaoli/docs/ClassFieldTheory.html) and say what happens conditional on a local type, not that any given global extension realizes it.

## With delta=8 one value separates cyclic from dihedral

For delta=8, the inverse different is pi^−8 O_E. Thus pi² O_E=25 D^−1, so its trace is in 25 Z5. Logarithm converges on 1+pi² O_E, maps it into pi² O_E, and log Norm equals trace log. The norm reduces to 1 modulo 5 and logarithm identifies 1+5 Z5 with 5 Z5, so
```
N(1+pi² O_E) ⊆ 1+25 Z5.
```
It follows that the norm on principal units modulo 25 is determined by the single generator 1+pi of (1+pi O_E)/(1+pi² O_E) ≅ F5.

For the cyclic quintic, reciprocity and conductor two make the norm on 1+5 Z5 trivial modulo 25 (its norm subgroup intersected with 1+5 Z5 is exactly 1+25 Z5). For the non-Galois dihedral quintic, the [norm limitation theorem](https://www.math.mcgill.ca/darmon/courses/18-19/cft/refs/milne.pdf#page=114) says that the norm group equals that of the maximal abelian subfield of E, which is just Q5. In particular some unit has norm 6; it must be principal since the residue of any unit norm is its fifth power in F5, hence its own residue. Therefore the generator 1+pi has nontrivial norm modulo 25. Finally N(1+pi)=−P(−1) by multiplying over the five conjugates. The generator argument shows independence of the uniformizer. For automatic verification, this uses two invariants of the quintic alone: its exact local different and one ordinary polynomial value.

## Archive comparisons
* [Confluent Hermite completion](https://github.com/eliottcassidy2000/math/blob/a10584d10969514c4865ca139b7bee9f5f553451/01-canon/theorems/THM-3797-confluent-quadratic-hermite-jet-completion-no-go.md): after identifying the collision, price the first extra read that can distinguish it. The trace annihilates pi² here, leaving one first-order unit read.
* [Conway–Jones closed-form controls](https://github.com/eliottcassidy2000/math/blob/a10584d10969514c4865ca139b7bee9f5f553451/07-reflections/pinning-C-lambda-and-the-conway-jones-roots-of-unity-governor-kps-S149.md): separate what an invariant rules out from what it merely fails to distinguish. The discriminant rules out total dihedral inertia but not the cyclic/unramified-dihedral collision.
* [Tournament odd-cycle parity](https://github.com/eliottcassidy2000/math/blob/a10584d10969514c4865ca139b7bee9f5f553451/04-computation/alpha1_parity_analysis.py): a small additive quotient can preserve only a selected bit. The last unit-character quotient detects the parity of the tame action on the wild layer, rather than classifying the entire extension.
