# The normal-subfield lattice is distributive exactly when there is only one live marked digit

In the [mixed-level closure calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e4fcb2aa4b61c2af1895ed9e043826eb279ec48f/research/wild-tower-galois-closure-mixed-level-meet-join.md), keep the entire ambient split group G=A⋊C_h, with A=Z/p^r, p odd, and action α≡1 mod p. Put a=v_p(h), s=min(r,v_p(α−1)). The full lattice of subfields Galois over the ground field is distributive **if and only if** a=0 or r=0. If both are positive there is a concrete diamond already in the first p digits, irrespective of whether the action becomes nontrivial at higher levels.

This includes the purely central case α=1: having a trivial action removes conjugation ambiguity but does not make joining fields distributive once two independent cyclic p directions coexist.

## Normal subgroup chart at every level

A subgroup H fixing a Galois subfield has intersection p^k A with inertia, projection ⟨T^b⟩ for some b|h, and a lift u T^b of its generator with u mod p^k. These parameters make sense also for b=h by taking the trivial projected subgroup. It is normal precisely when
```
α^b=1 mod p^k,      (α−1)u=0 mod p^k,      (h/b)u=0 mod p^k.
```
Indeed, conjugating uT^b by A or T gives the first or second test. After those pass the h/b powers of the generator have kernel sum (h/b)u modulo p^k (since α^b=1 there); this is the third test, ensuring the stated intersection with inertia. Conversely these three tests make the generated subgroup normal with exactly the prescribed intersection and projection. Distinct choices of u mod p^k are distinct embedded normal fields. The number of admissible u at fixed (k,b), if the first test passes, is p^min(k,s,v_p(h/b)). The associated field has ramification index p^k and residue degree b. Compare the [observation atlas B07](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md): the two indices are not a complete description of the fiber.

## Distributivity and its minimal obstruction

If r=0 the lattice is just that of subgroups of C_h. If a=0 then α=1 (its order is a power of p dividing h), so the ambient group is cyclic as well. In either case the lattice of divisors is distributive by componentwise minima and maxima on prime exponents.

If a,r≥1, reduction of inertia mod p together with the exponent of T mod p is a quotient onto C_p×C_p: the action is trivial mod p, and the two coordinates are independently surjective. Its degree-p² fixed quotient field contains p+1 distinct Galois degree-p subfields. Any two intersect in F and generate that same degree-p² field. In particular choose three A₁,A₂,A₃; then A₁∩(A₂A₃)=A₁ but (A₁∩A₂)(A₁∩A₃)=F. This places the nondistributive diamond exactly at the joint first digits. One line is unramified; the other p are totally ramified. Thus for Q₇ the seven small totally ramified forms and the unramified line are literally the eight projective directions of this common degree-49 layer.

The [two-form overlap calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e21230dbd4c7c7e97b308e0b9d5366575ac83952/research/wild-tower-two-descended-forms-intersection-and-compositum.md) identifies two such lines by their common address prefix. The full normal chart identifies the remaining residue lift as well. This is a local lattice statement, not a global shtuka or descent result.
