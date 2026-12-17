# The minimal order-11 local-pair resolvents have degrees 24 and 360

The [order-11 transfer table for PSL₂(23) and PSL₂(89)](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5c89cc43f41d710386989124777aada4ac4742ec/research/chebotarev-order-eleven-psl2-23-89-exact-cyclic-ledger.md) asks for cyclic and Borel local pairs. Extending the [single degree-12 A₅ resolvent](https://github.com/eliottcassidy2000/math/blob/478aee84c5a9f24c4d50a55e27ceca61fa86ae21/research/chebotarev-a5-one-degree-twelve-resolvent-full-local-pair.md), the least transitive permutation degree that separates those pairs is 24 for PSL₂(23), but 360 for PSL₂(89). Even the entire bank of smaller transitive resolvents fails in degree 89. This is an abstract local-pair separation theorem on the contributing slice, not a claim that both ambiguous types appear in every Galois extension. Ordinary splitting still does not recover the chosen generator or its inverse class.

## Retain a quarter of the torus clock

Put U=C_p, T=(p−1)/2, B=U⋊C_T, and B_h=U⋊C_h for h|T. Use the resolvent G/B_h projecting to G/B=P¹(F_p). Its fibers have m=T/h sites. A diagonal C_d acting in the fiber above either fixed eigenline has orbit size d'=d/gcd(d,h) (the two actions are inverse), and C_k acts there with orbit size k'=k/gcd(k,h). These assertions are simply translation in the fiber torsor C_T/C_h. Here d contains 11, k|d/11, and in each row the pair (e,f) records the ramification and residue degree of one prime.

In a Borel row (D,I)=(U⋊C_d,U⋊C_k), the whole projective line before lifting has one fixed point and one affine orbit; U is transitive on the affine orbit and lies in inertia. Above the fixed point, the lifted pattern has m/d' copies of (k',d'/k'). Above the affine orbit, it has m/d' copies of (p k',d'/k'): to obtain an orbit first move the base point by U, then move in its fiber by the torus stabilizer (whose action is inverse to that over infinity). This reads both d' and k'.

In a cyclic row (D,I)=(C_d,C_k), the two eigenlines give 2m/d' copies of (k',d'/k'); every other base point has trivial stabilizer. They therefore contribute m(p−1)/d copies of (k,d/k). When h=11 these have the largest orbit size d, and recover d and k. This row cannot be mistaken for a Borel row, whose pattern includes ramification divisible by p.

For p=89 choose h=11, so m=4 and the resolvent degree is 4·90=360. Now d'=d/11 and k'=k, so the Borel row also recovers both labels exactly. For p=23, T=11 already and only d=11,k=1 occur; the same construction gives degree 24.

## Why smaller resolvents cannot do it

By [Dickson's subgroup classification](https://annals.math.princeton.edu/wp-content/uploads/annals-v172-n2-p11-p.pdf), a proper subgroup of PSL₂(89) of order greater than 89·11 is conjugate to B_h with h=22 or 44. The dihedral and exceptional subgroups are too small and the other large possibility, a proper subfield group, is absent over a prime field. Thus aside from the trivial degree-one action, every transitive permutation degree below 360 is 90 or 180. For either h=22 or 44 the two Borel pairs

    (U⋊C_11,U)      and      (U⋊C_22,U)

have precisely the same d'=k'=1. The full splitting patterns above are equal in both smaller resolvents. In the order-11 transfer these pairs instead allow residue degrees one and two. This proves the lower bound even for an arbitrary joint bank of smaller permutation actions. At p=23, the Borel is a largest proper subgroup (order 253); this follows from the same list, since the dihedral and exceptional orders are smaller. Thus 24 is already the smallest nontrivial permutation degree.

The method is not a replacement for the marked Frobenius coset: it recovers the subgroup pair needed to assign the local weight, while a marked multiplier still determines whether the weight is present.


Independent check: model G/B_h as nonzero column vectors in F_p² modulo the scalar subgroup of order 2h. Enumerate D-orbits using diagonal matrices and translations, then inertia orbits in each. All 38 cases agree. In particular for p=89 and the two colliding Borel pairs, the degree-90 row is (1,1),(89,1) for either, and in degree 180 each pair appears twice for either. In degree 360 the d=11 type has four copies of each (1,1),(89,1); d=22 has two copies each of (1,2),(89,2).
