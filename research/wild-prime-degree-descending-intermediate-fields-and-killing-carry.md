# The wild carry gives a sharp two-direction unramified descent threshold

Use the [Frobenius-fixed versus descended distinction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5fbc599a37d4b452872155f97d7a33e1c5937393/research/wild-prime-degree-frobenius-fixed-versus-descent-one-carry.md). Let F_h/F be unramified of degree h, and let L/F_h be a central Frobenius-fixed cyclic degree-p target. Write its normalized local reciprocity character in the form (λ∘N_(F_h/F), z), giving its unit restriction and its value on a common uniformizer. The original nonzero unit-character line λ may be fixed to remove scalar ambiguity. Suppose p|h and the carry z is nonzero. Then:

* Among the intermediate bases F_d with d|h, the target descends exactly when v_p(d)=v_p(h). In particular its unique smallest intermediate field of descent is F_(p^v_p(h)). Descent to every such base is unique.
* If we instead enlarge the target base to F_(hk), its base change descends all the way to F exactly when p|k. The first enlarging degree is p, independent of v_p(h), and then there are exactly p different original F-forms.
* For z=0 every intermediate base is allowed, with exactly gcd(p,h/d) forms, and every enlargement still descends to F. Thus extending the target upwards and allowing the original base to move down the intermediate tower measure **different powers of p**.

These are statements about actual fields, not just labels or the order of the tame quotient.

## Proof in one common norm chart

Write π for the base uniformizer, which stays a uniformizer throughout. The unit norm is surjective on unramified extensions and their towers. Thus any form over F_d must have the unique normalized unit character λ∘N_(F_d/F): its composition with the norm N_(F_h/F_d) is the prescribed unit restriction, and surjectivity also excludes other unit characters. Such a form is cyclic because the central fixed target has trivial conjugation action; equivalently, every complement giving a form in the central extension in the cited proof yields a cyclic form. Its uniformizer value w must satisfy
```
(h/d) w = z   in F_p.
```
Conversely every solution gives an actual form, by local reciprocity. Since the nonzero unit character is fixed, distinct w cannot become equal by rescaling normalized characters. The intermediate assertions follow.

Under further unramified extension from F_h to F_(hk), the unit norm composes and the uniformizer value becomes k z. The analogous equation over F is (hk)w=kz. For p|h and z≠0 this is soluble just when p|k, and then all p choices work. All base changes remain of degree p over their bases because total ramification is disjoint from unramified extensions. The ramified unit-character conductor also stays fixed by surjectivity of the norm on its principal layers.

## Example where the two minimal degrees differ

Over Q₇ take h=49 and a central fixed target at different exponent 12 with z=1. It does not descend to Q₇ or to its unramified degree-seven subfield; among intermediate bases its first field of descent is the degree-49 base itself. Yet after one additional unramified extension of relative degree seven (so the final degree is 343) its base change descends all the way to Q₇ with seven forms. Indeed it merges there with all six nonzero-carry siblings and the zero-carry target over the same unit line. This merged fiber is invisible to the tame Kummer label.

The [gluing atlas A05/A06](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) and the [Frobenius comparison under unramified base change](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a88164ec44a2c62e6caf4637be1c3600aa7e1c8c/research/wild-prime-degree-unramified-base-change-resolved-frobenius-mass.md) separate commuting transport from its descent cost. Here the same norm chart handles both directions, but changing the unknown base and changing the observed target multiply different sides of a scalar equation. There is no global shtuka construction asserted.
