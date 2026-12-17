# Read A5 involution loss from the quintic fingerprint, except at 5

Use the [exact cyclic count for A5 involutions](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c33283d728c0d62d3cca82637cb78313ad817e23/research/ramanujan-chebotarev-a5-involution-exact-cyclic-local-loss.md). Let K be the quintic fixed field of a point stabilizer, and record the **actual local (e,f) pairs** in K, not just polynomial factorization in an arbitrary integral basis.

A rational prime contributes one extra to the half-cyclic count precisely in these cases:

| Quintic local (e,f) multiset | Exact additional test |
|---|---|
| (2,2),(1,1) | None |
| (3,1),(1,2) | None |
| (5,1) at p≠5 | p≡−1 mod 5 |
| (5,1) at p=5 | Its local Galois closure contains an unramified quadratic field |

Every other multiset rejects. In particular, dropping the normality read at 5 gives a two-sided enclosure of the unramified class count with **width at most one**, regardless of the cutoff and global discriminant. If the prime 5 is above the cutoff or the quintic is not totally ramified there, the width is zero.

## Reading the local type

The decomposition orbits on the five letters are the factors of the quintic; the inertia orbits within one of them have size e, and their number is f. In the first row D is a transitive four-letter subgroup of A4, as it fixes the fifth letter, so D=V4 or A4. The pair (2,2) forces inertia orbits of size two, which no normal subgroup of A4 has. Thus D=V4 and I=C2. Conversely its two inertia orbits are interchanged. In the second row, the two orbits have sizes three and two, so D lies in the even part of S3×S2; transitivity on both forces order six. Inertia is then precisely C3, and the two-letter orbit is unramified.

A totally ramified quintic forces 5 to divide both |D| and |I|. A proper subgroup of A5 containing a 5-cycle has order 5 or 10: order 15 or 20 would force a normal Sylow 5-subgroup and containment in its order-10 normalizer; order 30 is impossible by simplicity. The local group is proper by its solvable inertia filtration. At p=5 the dihedral case can have either I=C5 or I=D10 for purposes of the group-theoretic test; the Frobenius flag selects the former exactly when the closure contains the unramified quadratic field. At p≠5 inertia is C5, since D10 has no normal nontrivial 2-subgroup and the other residue characteristics cannot give a nontrivial wild subgroup. The Frobenius action on C5 is multiplication by p, yielding the stated tame test.

## The wild ambiguity is real locally

Even adding the discriminant exponent to (5,1) does not decide the p=5 flag. One local model is a totally ramified cyclic quintic of conductor 2 over Q5. The other is the reflection-fixed quintic in a D10 extension with inertia C5. To construct it, let F/Q5 be unramified quadratic and use an anti-invariant order-five character on U1(F)/U2(F) ≅ (F25,+), extended trivially on 5, Teichmüller units and U2. Frobenius inverts it, so [local class field theory](https://www.math.ucsd.edu/~csorense/teaching/math204B_W19/Milne_CFT.pdf#page=18) gives a stable C5 extension of F with Frobenius acting by inversion; the full group is D10. Both cyclic layers have conductor 2, so by conductor–discriminant their relative different exponents are 8. In the second tower the local dihedral closure over its quintic subfield is unramified quadratic, hence the quintic different exponent is also 8. Both quintics have (e,f)=(5,1), but the first gives no extra ideal and the second gives the flagged pair. This is a local ambiguity example, not a claim about simultaneous global realizations.

Archive methods: [the shared-degree ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/joint-residue-degree-ramification-capacity.md) keeps the inertia and residue roles distinct; [the missed interaction card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) asks for precisely the missing read; [marked modular comparison](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/rectangular-gap-fence-unique-negative-slope.md) preserves the Frobenius direction rather than its order alone. The correction is local, under the same abelian hypothesis; not a Lean replay.
