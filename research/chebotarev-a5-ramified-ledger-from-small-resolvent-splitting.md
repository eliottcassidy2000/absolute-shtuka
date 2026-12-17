# Recovering the ramified A5 Chebotarev corrections from low-degree splitting

This turns [the exact involution coset ledger](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c2122f8b8b3ba9fa6d72e31f775f5baa29cc4296/research/chebotarev-exact-ramified-frobenius-cosets-a5-involutions.md) and [the odd-class correction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/834265f4df47c39826a3f297ad980b60afc91b16/research/chebotarev-a5-odd-classes-exact-cyclic-local-loss.md) into tests on splitting types in fields of degree 5, 6, and 12. In particular, the relative cyclic degree-30 or degree-20 field is not needed to determine which rational primes enter the correction. This does not change the abelian estimate. The atlas perspective is [A04 versus B07](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md): an inertia mark can be recovered from a second named quotient, but not from arbitrary projection to a smaller degree.

Let L/Q be A5-Galois, D its decomposition group at a rational prime p, and I the inertia group. Use actual maximal-order splitting, not factorization of an arbitrary possibly nonmaximal defining polynomial modulo p. In an A5 coset action, D-orbits are primes of the fixed field; in each D-orbit the I-orbits all have size e and there are f of them. Write (e,f) for these pairs, with multiplicities.

## Involutions

* D/I of local type (V4,C2) is recognized by quintic splitting (2,2),(1,1). A 4+1 D-orbit partition forces D into A4, with transitive action on four letters, leaving V4 or A4. The two inertia orbits of size two force D=V4 and I=C2: A4 has no normal C2 and its normal V4 acts transitively.
* (S3,C3) is recognized by quintic splitting (3,1),(1,2). The D-orbits have sizes three and two; the corresponding even set stabilizer is S3, and to act transitively on both parts requires all of it. The inertia orbits imply I=C3.
* (D10,C5) has quintic splitting (5,1), but this alone does not fix the type. Local solvability and transitivity leave precisely D=C5 or D=D10, with I transitive. For p≠5 the inertia is cyclic C5 and the tame Frobenius action distinguishes the two cases: p≡−1 mod 5 gives D10, p≡1 gives C5. For a uniform test including the wild case, use the degree-12 fixed field of a C5 subgroup:
```
(D,I)       splitting in degree 12
(C5,C5)     (1,1) twice; (5,1) twice
(D10,C5)    (1,2); (5,2)
(D10,D10)   (2,1); (10,1)
```
The C5 inertia fixes two cosets: the normalizer of C5 has order 10. Its other two orbits have size five. A D10 containing it swaps the two fixed cosets (the normalizer acts regularly on them modulo C5); the other ten cosets form one D-orbit because their stabilizer intersects D trivially, being a different C5. This proves all rows.

The degree 12 is minimal among *transitive coset splitting sensors* to tell apart the last three rows without residue characteristic or any other ramification data. The only smaller nontrivial indices are 5, 6, 10 (subgroup orders 12, 10, 6 respectively). In index 5 both groups have the same one orbit, size five. In index 6 both have the same partition 1+5 since C5 fixes exactly its containing Sylow normalizer. In index 10, the action is on unordered pairs of quintic letters; modulo the cyclic pentagon both the edges and diagonals are length-five C5 orbits, and reflection preserves each. In every case D and I already have identical orbits when I=C5, so all three possible local pairs give the same degree data in each of those smaller fields. This minimality is about group-theoretic signatures, not existence of all types in one field.

## Order three

The only possible extra cyclic prime is the already identified p=2 with (D,I)=(A4,V4). The quintic splitting is (4,1),(1,1); transitive action on those four letters leaves (V4,V4), (A4,V4), (A4,A4). They are separated by the sextic fixed field of a D10:
```
(D,I)       splitting in degree 6
(V4,V4)     (2,1) three times
(A4,V4)     (2,3)
(A4,A4)     (6,1)
```
Indeed the A4 stabilizers intersect D10 in groups of size at most two, so every A4 orbit has size at least six and there is only one. The stabilizer has order two, contained in V4, hence the three inertia orbits of size two. The two singleton-free groupings should not be conflated: (2,3) is one sextic prime whereas (2,1) three times is three primes.

The order-five classes have no ramified correction in this transfer. Thus the added splitting information identifies all nonidentity A5 ramified corrections over Q, with no assumption that the abstract local patterns are each realized. This is a certificate for the correction only, not an arithmetic theorem about the frequency of the types or a Lean replay.
