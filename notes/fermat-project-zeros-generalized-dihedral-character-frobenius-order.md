# Generalized dihedral scalar character orders

The [abelian cyclicity criterion](https://github.com/eliottcassidy2000/math/commit/f127df9db3a94e31543c52ce0ed891558b833598) says that the rational character lattice equals the largest integral Frobenius order for its Adams maps precisely for cyclic abelian groups. That equivalence does not extend to nonabelian groups. For any finite abelian group A of odd order, let G=A semidirect C_2, with the involution acting by inversion. The exact index for G equals the index for A. In particular the dihedral group of order 2n for every odd n has a maximal rational character lattice, despite generally being nonabelian.

Here the rational character lattice means integer combinations of complex irreducible characters that are rational-valued. Let C(A) be that lattice on rational conjugacy marks, and O(A) the maximal integral Frobenius order for the rational Adams maps on the same marks. All elements in G minus A are involutions and conjugate: conjugating by a in A multiplies the A-component by a square, and squaring is bijective on A. Rational conjugacy marks in A are unchanged when considered inside G, since inversion already is a generator power. Thus there is one extra mark, written r.

## Character lattice: one parity edge

The two linear characters extending the trivial character of A restrict to 1 on A and to ±1 off A. All other complex irreducibles are inductions of pairs {chi,chi^(-1)} of nontrivial characters of A. Their restrictions are chi+chi^(-1), and their value at r is zero. This can also be seen directly by the action of inversion on the one-dimensional summands of the restriction to A. A rational orbit of nontrivial characters in A is a union of inverse pairs, so the sums of the corresponding induced irreducibles restrict to the integral rational-orbit sums, without a multiplicity penalty. The degree of every such orbit sum on A is even. Therefore
`C(G) = { (a,b) : a in C(A), b in Z, b = a(1) mod 2 }`.
Conversely once a is chosen, split the coefficient of the trivial A-character between the two extensions; any b of the indicated parity is attained. The construction uses only rational virtual characters and no choice of a projective adapter model.

## Maximal Frobenius order: the same parity edge

On rotations, every prime acts as its old power map. On the one involution mark, odd primes fix r and 2 sends r to 1. This is one incoming-free edge at 2, with one digit of required agreement. As 2 is invertible on the exponent of A, its power map there is trivial on the rational conjugacy marks, so no extra 2-edge on A joins it. The [depth-order theorem](https://github.com/eliottcassidy2000/absolute-shtuka/commit/eb182053261532784e83239247e9d287ce6e8177) therefore gives
`O(G) = { (a,b) : a in O(A), b in Z, b = a(1) mod 2 }`.
Projection onto the rotation coordinates is surjective in both orders and has kernel 2Z on the extra mark. Hence O(G)/C(G) is canonically O(A)/C(A) as an additive finite group, preserving not only the index but all hidden Smith factors. The reflection mark adds no extra hidden digit.

Example: A=C_3 gives S_3, whose scalar order is precisely the three-mark 2-and-3 star. For A=C_3², the additional reflection does not repair the known elementary abelian character congruence and adds no new independent one. This is a scalar rational-character comparison, not a new projective Lean lift or a construction of absolute shtuka.


## Prime-order power-action complement

The same argument works for G=A semidirect C_l with l prime, coprime to |A|, whenever a generator acts by one fixed-point-free power automorphism a -> a^u of order l. The rational marks on A stay unchanged because that automorphism is a uniform power. For each nonidentity complement element, conjugation by A sweeps its full coset (the map a -> a^(1−u^j) is bijective for 0<j<l), and all those complement elements form one rational mark. The dual nontrivial characters of A have free complementary orbits of length l, contained in their Galois orbits since the action is the uniform power u. Induced irreducibles grouped over a whole Galois orbit therefore restrict to its original orbit sum, have degree divisible by l, and vanish at the complement mark. The inflated rational characters of C_l provide exactly b = a(1) mod l. The maximal scalar order adds just the same one l-adic edge, so the additive quotient and all hidden Smith factors are again inherited from A. For example this covers the nonabelian group C_7 semidirect C_3 at the same scalar saturation index one. This statement requires the specified power action; a general nonabelian fixed-point-free action can fuse rational marks and is not covered.
