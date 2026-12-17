# Exact cyclic loss for the A5 involution class over Q

Continue the [odd-order A5 descent calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/834265f4df47c39826a3f297ad980b60afc91b16/research/chebotarev-a5-odd-classes-exact-cyclic-local-loss.md). Let L/Q be A5-Galois, σ a double transposition, H=<σ>, and E=L^H. At every cutoff x the number of prime ideals of E unramified in L/E, of norm ≤x and relative Frobenius σ, is exactly
$
2\pi_{[\sigma]}(x)+2R_2(x).
$
Here π counts unramified rational primes in the involution class, and R₂ counts rational p≤x of exactly the following local types (write D for the rational decomposition group and I for inertia):
```
D              I             tame constraint
V4             C2            none beyond p odd
S3             C3            p ≡ −1 mod 3
dihedral D10   C5            p ≡ −1 mod 5
```
In the first column D10 has order 10. A wild prime can only be the residue characteristic dividing the specified |I|; the table is a criterion on actual (D,I), not an assertion of global existence for every local row. **All** counted E primes have absolute degree one. After dividing the cyclic count by two, each qualifying ramified rational prime contributes exactly one, with no other secondary loss.

## Local classification and exact multiplicity

Fix a prime of L over a counted E prime. H≤D and H∩I=1, while D/I is cyclic and contains the image of H. The absolute residue degree of the E prime is [D:IH]. In the unramified case D is cyclic containing H, so D=H because A5 has no element of order 4, 6 or 10.

In the ramified case D is proper by the [local inertia filtration](https://www.imo.universite-paris-saclay.fr/~fontaine/galoisrep.pdf#page=195). The proper even orders dividing 60 are 2,4,6,10,12,20,30; 30 would give a normal index-two subgroup, and 20 forces a normal Sylow-5 subgroup and hence containment in its order-10 normalizer. Order 4 gives V4; orders 6,10 give the indicated dihedral groups by the element orders of A5. A subgroup of order 12 fixes a letter: an action with no fixed point has orbit sizes 2 and 3, whose stabilizer in A5 has order 6. So order 12 gives A4, whose only nontrivial proper normal subgroup is V4 and whose corresponding quotient has odd order. This leaves the three rows, whose inertia subgroups are forced by normality, even cyclic quotient, and H∩I=1. In each row D=IH. If tame, Frobenius conjugates a chosen inertia generator to its p-th power, giving the restrictions in the odd cyclic cases.

For a single rational prime, its primes in L are labeled by G/D. An admissible conjugate has σ in the nontrivial quotient coset D\I, whose elements all have order 2 in each of the three rows. Each such element is conjugate to σ, and exactly |C_G(σ)|=4 conjugating elements map σ to it. The number of eligible L primes is consequently 4(|D|/2)/|D|=2. In the unramified row D=H there is also exactly one relevant element of D, giving 4/2=2. Each eligible E prime has a unique L prime above it because its relative decomposition group is the whole H. This proves the count without conflating a named Frobenius lift with an order-only observation.

## Tradeoff in the witness certificate

One can subtract the exact flagged rational-prime count R₂ rather than the full residue-degree/discriminant surcharge. If only a discriminant is available, the discriminant of the quintic fixed field of a point stabilizer already sees all flags: every flag has nontrivial inertia acting on five letters, so its discriminant exponent is at least the tame orbit codimension (wild terms are nonnegative). This charges at least 2 log p in the first two rows and at least 4 log p in the last. It is a narrower ledger, not a new unconditional abelian input or a Lean replay.
