# Every boundary map can lift while no coherent choice exists

The [joint subgroup/quotient test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d0cc0f244cfc3e110ae7ecc8b47eca24c767943f/research/weil-witt-joint-subgroup-quotient-lift-obstruction.md) decides a single compatible pair of named maps and counts its lifts. Even keeping every lift fiber nonempty does not give a composition-preserving choice. For cyclic ambient p-groups the precise obstruction is a unit reduction.

## Classification

Let G=C_(p^(a+b)), H be its order-p^a subgroup, and Q=G/H, with a,b>=1. Write m=max(a,b) and n=a+b. A named pair of boundary scalars is compatible iff the scalars agree modulo p^min(a,b). Compatible pairs thus form U_m=(Z/p^m)^×, and lifting is exactly the quotient homomorphism U_n→U_m. Each individual fiber has p^(n-m) elements, as expected from Hom(Q,H).

A group-homomorphic section exists exactly in the following cases:
- p is odd and m=1;
- p=2 and m<=2.

When it does not split, a subgroup of compatible pairs admits coherent lifting iff it is contained in the prime-to-p torsion for odd p, or in {1,−1} for p=2. In either nonsplit case **every subgroup of U_n mapping onto U_m is U_n itself**: a smaller subgroup of ambient lifts cannot make up for the lack of a section.

## Order obstruction and proof

For odd p, if a unit is 1 modulo p and its difference from 1 has valuation r with 1<=r<m, its order is p^(m-r) modulo p^m. Every lift has the same valuation and order p^(n-r) modulo p^n. The order formula follows by raising 1+p^r u (u a unit) to p: the binomial expansion raises the valuation of the difference from 1 by exactly one. A nontrivial principal part in any subgroup supplies such an element by taking the (p−1)-st power. Prime-to-p torsion does lift coherently: the p−1 roots of x^(p−1)=1 lift uniquely one step at a time since the derivative is a unit. This also proves splitting at m=1.

For p=2, write a unit as a sign times a unit congruent to 1 mod 4, a unique choice at every depth >=2. If the second factor differs from 1 at valuation 2<=r<m, squaring raises that valuation by exactly one. Its order therefore increases from 2^(m-r) to 2^(n-r) in every lift. Multiplying by the sign does not change either order, since the sign has order at most 2 and lies in a different direct factor. Signs lift unchanged, giving the split cases.

For the surjective-subgroup claim at odd p and m>=2, any surjecting subgroup contains a lift of 1+p. Its order is p^(n−1), so the subgroup contains the entire principal factor. Surjectivity then supplies the whole prime-to-p quotient. For p=2 and m>=3 a lift of 5 is congruent to 1 mod 4 and has order 2^(n−2); this generates the entire principal factor, and surjectivity supplies the sign. Consequently, any auxiliary group that covers all compatible boundary maps by a homomorphism and admits a homomorphism into the ambient lift group must already map onto the whole ambient lift group. The kernel of its boundary projection has size at least p^(n−m).

## Small witnesses

- G=C_27, H of order 3: compatible scalar 4 modulo 9 has order 3, but all three lifts have order 9.
- G=C_16, H of order 2: compatible scalar 5 modulo 8 has order 2, but both lifts have order 4.
- In contrast G=C_8, H of order 2: scalar −1 modulo 4 lifts by −1 and retains order 2.

The atlas's [marked lattice](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md) distinguishes matching observations from retaining a common realization. Here the additional mark is not another pointwise height. It is the order relation in the group of compatible pairs, which survives multiplication but is lost when considering fibers separately. This is a finite local composition obstruction, not a global descent result or a claim about a released definition.
