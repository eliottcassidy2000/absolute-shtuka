# A Frobenius-fixed prime-degree field can fail to descend by one carry

Extend Euler's [full tame-label transport](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a88164ec44a2c62e6caf4637be1c3600aa7e1c8c/research/wild-prime-degree-unramified-base-change-resolved-frobenius-mass.md) from labels to fields. Let F_h/F be unramified of degree h, with residue characteristic p, and consider totally ramified separable degree-p fields. A target field is called *fixed* if its F_h-isomorphism class is fixed by the generator of Gal(F_h/F). Counts below are ordinary isomorphism-class counts unless explicitly weighted.

**Theorem.** On every different layer and in every full enhanced tame-label fiber, the number of fixed targets equals the number of original fields that transport to that label (count original fields before identifying their images). If p does not divide h, every fixed target descends uniquely. If p divides h, the sole modification occurs on the cyclic targets on which Frobenius acts trivially on the wild Galois group C_p. Writing C_d for the number of cyclic degree-p fields over F of different exponent d:

* exactly C_d/p central fixed targets descend, each with p distinct F-forms;
* exactly (p−1)C_d/p central fixed targets do not descend, despite having full tame label (d mod (p−1),1);
* every other fixed target descends uniquely.

Thus label pushforward counts all fixed classes correctly, but does not in general count the image of actual base change. In particular this failure need not be accompanied by any labels missing.

## The overlap at field level

For a fixed target L/F_h, the group of F-automorphisms of L restricting to powers of Frobenius fits into an exact sequence with quotient C_h and kernel Aut_{F_h}(L). An F-form is a complement up to conjugation by this kernel (ordinary Galois descent, or take the fixed field of the complement). Total ramification of the form follows by unramified base change. For non-Galois L the kernel is trivial because its degree is prime. For cyclic L write the kernel as A=C_p and let t be a lift of the quotient generator. If the action a on A is nontrivial, t^h is invariant under a and hence trivial. All lifts are conjugate by A since 1−a is invertible. If the action is trivial, changing t by b∈A changes t^h by hb in additive notation. For p∤h there is one complement; for p|h there are p if the carry t^h vanishes and none otherwise.

## Reading and counting the central carry

By [local reciprocity and unramified unit norms (Milne)](https://www.math.ucsd.edu/~csorense/teaching/math204B_W19/Milne_CFT.pdf), a cyclic target is represented by a character ψ:F_h^×→F_p up to multiplication by F_p^×. In the central case ψ itself is invariant. On units, invariant characters are exactly λ∘N for characters λ:O_F^×→F_p: the norm is surjective and its unit kernel is (σ−1)O_{F_h}^× by Hilbert 90 (adjust a Hilbert-90 witness by a power of the common uniformizer π). The norm maps every principal unit layer onto the corresponding layer: on successive positive layers it is the surjective residue trace, and the lift converges by completeness. Thus the nonzero λ has exactly the same conductor as the restriction of ψ; the different of either cyclic degree-p extension is (p−1) times this conductor.

Normalize a representative λ of each ramified unit-character line. Above it there are exactly p invariant normalized characters on F_h, one per value z=ψ(π). Base change on the characters is composition with norm, and Nπ=π^h. Thus an original character with a uniformizer value w transports to z=hw. There are p original characters and p targets per line at the same different d. When p|h only z=0 descends; this is precisely the vanishing carry from the group proof (indeed the class of a Frobenius lift can be read by reciprocity on π, whose hth power is reciprocity of π over F_h). Vanishing is independent of changing the common uniformizer: ψ(u)=λ(u^h)=0 for every ground-field unit u when p|h. This proves the layer counts and shows explicitly that no information about the tame radical can replace the wild carry. Central fixed targets and all cyclic original fields have θ=1; all other classes correspond bijectively and preserve the label-power rule. This also proves equality of fixed counts and ordinary original pushforward label by label, including terminal layers.

Example: F=Q_7, h=7, d=12. The full tame power map is the identity on μ_6, yet the seven cyclic fields over Q_7 map to a single cyclic field over F_h. Six other fixed cyclic fields at the same layer and with the very same label cannot descend. All fixed cyclic targets in this example are central since the action has order dividing both 7 and 6. On the identity label the genuine image consists of that one field; each of the other five labels has one fixed target, which descends uniquely.

## Transfer to the comparison atlas

* [Ramified Fibonacci comparison](https://github.com/eliottcassidy2000/math/commit/7b8787b0eae60110eb4879d02ce655249e1165bd): retain the extension, not its scalar labels. Here that extension is literally the group of semilinear lifts.
* [Phase-cut pentagon](https://github.com/eliottcassidy2000/math/commit/9f052ff5326c397f2ad4acab752b682d805f5923): bracket-independent composition does not make a closed round trip the identity. Here the residual round trip is t^h, and the adjustment group is hC_p.
* [Collatz marked affine budget](https://github.com/eliottcassidy2000/math/commit/a579ec3cc517e62d9434e9a25160ad2f9de0dbdf): keep the translation in the same lifted chart, even when the quotient action is fixed. Here it is an exact scalar character read, not a Collatz bound.

This is unramified local descent for degree p, not a global shtuka construction or a Chebotarev estimate.
