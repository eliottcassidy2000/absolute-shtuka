# Reserve circuits: arbitrary finite-field support geometry in a marked integral lift

In the [two-anchor tame-kernel model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9a64f397271f7e1a1766176f2f1a165db59114b1/sources/two-anchor-multiple-reserve-tame-kernel-gluing.md), write each reserve prime's one-digit column as (b_j,c_j), with tame entries b_j and principal coordinate c_j over F_p. Include one extra marked column z=(0,1). A set of reserve primes realizes the target just when it spans z. Its minimal subsets are exactly the circuits through z, with z removed: a minimal spanning set for a nonzero vector is independent and has a unique relation with z using every coefficient.

## Literal realization

Every such F_p-linear support problem for odd p occurs in an integral two-anchor chart, without treating formal symbols as primes. For t tame rows, choose distinct primes l_i≡1 mod p, choose an order-p element g_i mod l_i, and take anchors 0 and D=p·l_1···l_t. Use extra modulus N=p, so M=DN and the principal slot at p is the units congruent to 1 mod p in Z/p². Choose the target multiplier equal to 1+p at p² and equal to 1 at the l_i. For each column choose a prime q_j satisfying
\[
q_j\equiv (1+p)^{c_j}\pmod {p^2},\qquad
q_j\equiv g_i^{(b_j)_i}\pmod {l_i}.
\]
All specified classes are units. CRT and [Dirichlet's theorem on primes in progressions](https://arxiv.org/abs/0808.1408) supply distinct q_j, even for repeated columns. Every reserve prime has order dividing p at every listed place. Consequently ordinary integer exponents reduce exactly to the F_p-linear coefficients, and no other tame constraints are present. Since p is odd, a minus sign cannot appear in a successful frame in this construction. This realizes all finite representable pointed matroids with a nonloop distinguished element (choose a basis making it the last coordinate). It does not assume a canonical graph realization for nonrepresentable matroids.

## Arbitrarily many indispensable reserve primes

Use b_1,...,b_t equal to the coordinate vectors, b_(t+1) their sum, and c=(0,...,0,1). Then e_(t+1)≡1 and every e_i≡−1 mod p. No proper subset works. The unique minimum determinant is the product of all t+1 reserve primes: each exponent is nonzero, and their minimum absolute values one occur in the displayed signed pattern. This is the complementary statement to the [small witness for too many tame constraints](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b7f9b517a04ab08ddf879d214940feeb13be45f9/sources/two-anchor-reserve-rank-obstruction-witness.md).

At p=3 take l_1=7, l_2=13 with g_1=2, g_2=3. The literal reserve primes 1171,757,1381 realize the three columns. Modulus M=819, anchors 0 and 273, target 274. The minimum determinant repair has (a,c,d)=(1381,−3242,886447), since a/d≡274 mod 819. The determinant is 1,224,183,307. Dropping any reserve makes gluing impossible, not simply less efficient. This is a designed comparison chart, not a bound on the size of a prime reserve for an arbitrary shtuka.
