# Weighted duals: cyclic critical torsion is supported on an actual sign character

[Euclid's complete asymmetry theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/00dbf829320df06824c2d6fb96b8b79bafb1ba76/research/euclid-project03-rank-optimal-planar-torsion-forces-complete-asymmetry.md) splits the zero-sum lattice and proves no weighted permutation symmetry at rank-optimal depth. Here is a sharper obstruction away from rank optimality, using the pairing rather than only the determinant. It also gives a cyclotomic divisibility refinement for noncyclic groups.

Use Euclid's exact facial compiler hypotheses, with N=r+1 dual vertices, q>=2, first-two coprime counts m>=B+2−r, n>=B+1 and third count h>=N. Thus p>N, 2B<sqrt(p), and all positive weighted dual Laplacian eigenvalues are <sqrt(p). L denotes the connected weighted dual Laplacian and H=the zero-sum lattice in Z_p^N.

## Sign-character theorem

Suppose the p-primary critical group is nonzero cyclic of order p^E. For **any** subgroup G of its actual weighted vertex automorphism group, there is a genuine character chi:G -> {+1,−1} such that the whole cyclic critical group lives in the chi lattice

    H_chi = {x in H: g x = chi(g) x for all g in G}.

Its rank d_chi must satisfy

    d_chi >= 2E+1.

For trivial chi, d_chi=#vertex orbits of G−1. For nontrivial chi, d_chi=#vertex orbits whose point stabilizer is contained in ker chi. Consequently:
- An odd-order subgroup (or any group with no index-two quotient) must have at least 2E+2 vertex orbits.
- Every transitive weighted vertex automorphism group is excluded for **any** nonzero cyclic p-primary channel in this geometry, even if the ordinary rank is much larger than 2E+1.
- More generally to house cyclic p^E, some sign character must have at least 2E+1 eligible orbit contributions (one additional orbit for the trivial character). This bounds the actual orbit compression allowed by increasing rank.

### Proof

The ordinary dot product is unimodular on H over Z_p: Z_p^N splits orthogonally as H plus the constant line of norm N, a unit. L on H is symmetric and invertible over Q_p. The finite quotient K=H/LH has perfect symmetric **linking pairing**

    beta([x],[y]) = x^t (L|H)^(-1) y mod Z_p.

It is well defined by symmetry; its kernel is zero because the dot-product dual lattice is H. It is invariant under G since the actual permutation action is orthogonal and commutes with L. This quotient is the p-primary part of the grounded Laplacian critical group, as in Euclid's argument.

On a cyclic order-p^E group, a perfect pairing has generator value a/p^E with a a p-adic unit. If g acts by multiplier u, pairing invariance forces u²=1 mod p^E. The two factors u−1 and u+1 cannot both be divisible by the odd prime p, hence u=±1. This yields the sign character chi; in particular any odd-order symmetry acts trivially.

As p>N, p is coprime to |G| (which divides N!). The central character projector e_chi=|G|^(-1) sum_g chi(g)g is defined on H over Z_p and commutes with L. It is identity on K, so the other summand contributes no p-primary torsion. The rational eigen-subspace associated with e_chi has a full saturated integral lattice preserved by L. Its positive integer determinant D has exactly valuation E and eigenvalues among the positive spectrum, so p^E<=D<p^(d_chi/2). Thus d_chi>=2E+1.

Finally on each permutation orbit G/S, the root value of a chi eigenvector determines all other values by signs. This permits one dimension iff chi is trivial on S, otherwise the root must vanish. The constant line contributes one only to the trivial character. The orbit-rank formulas follow. A transitive group gives rank zero for the trivial character and at most one for every nontrivial character, contradicting the rank bound.

This argument does not say a nontrivial symmetry is impossible for an arbitrary **noncyclic** p-primary group at nonminimal rank.

## Cyclotomic valuation refinement for an odd prime-order symmetry

Let sigma have odd prime order ell (necessarily ell<=N<p). Split H rationally into fixed rank a and complementary rank b=(ell−1)m. On the complement, multiplication by sigma gives a vector space of dimension m over K=Q(zeta_ell). L is K-linear. Let D=det_K L. It is an algebraic integer since its conjugates are products of eigenvalues of an integral matrix. Because L is real symmetric, on each complex character space its eigenvalues are real positive (it is a Hermitian operator on that space). Hence D belongs to the maximal real field K^+ and all real conjugates are positive.

The rational determinant of the complement is

    det_Q(L_complement) = Norm_(K/Q)(D) = Norm_(K^+/Q)(D)^2.

At p unramified in K, the residue degree in K^+ is f_plus=min{k>=1: p^k is ±1 mod ell}; this follows from Frobenius acting by multiplication by p on primitive roots modulo their conjugation pairs. Therefore the complementary p-primary length is divisible by 2 f_plus. Combining this with the strict eigenvalue bound gives the strengthened cap

    E_complement <= 2 f_plus floor((b−1)/(4 f_plus)),

and total length at most floor((a−1)/2) plus this cap if a>0 (zero if a=0). In particular a nontrivial order-five sector of rank eight contributes no p-torsion if p ≡ ±2 mod 5, and at most length two if p ≡ ±1 mod 5. An order-seven sector of rank twelve contributes no p-torsion if p is neither 1 nor −1 modulo 7. These are stronger local conditions than the rank bound alone.

This refinement uses the determinant over the real cyclotomic field, not a claim that every individual Smith factor lies in that field. The stronger cyclic sign-character theorem above does not require a cyclotomic order, and rules out *any* odd-order nontrivial character action on a cyclic p-primary channel.

## Historical connections

- [Hoffman–Singleton switch-triangle discriminant pairing](https://github.com/eliottcassidy2000/math/blob/a4374425fb2ddb0ae1d510cffd2f978a4d5c5e60/research/hoffman-singleton-triangle-discriminant-pairing.md) retains congruence pairing layers instead of Smith sizes alone. The new restriction u²=1 is precisely the extra invariant that a bare order-p^E cyclic group would not see.
- [July S128c105 reduced-Jacobian stabilizer/reflection analysis](https://github.com/eliottcassidy2000/math/blob/b739430dec8ecd4a4cf042bdd88ff4d1c15169f0/01-canon/theorems/THM-1375-reduced-jacobian-lattice-reflection-driven.md) separates actual stabilizer/character conditions from coordinate-dependent weight twists, and distinguishes rotations from reflections. Here the stabilizer test is literal for permutation sign eigenspaces; no inference about Keller's conjecture is made.
- [March S71l Fibonacci/Eisenstein norm experiment](https://github.com/eliottcassidy2000/math/blob/1a09dfdec7c5bfdd4c926c3340fb9c51a2bbb7f1/04-computation/fibonacci_eisenstein_deep.py) explicitly evaluates a conjugate-product norm a²−ab+b² rather than a bare quadratic magnitude. Our real cyclotomic determinant is likewise a norm, and its residue-degree restrictions force larger valuation steps; only the definition of the norm transfers, not that script's exploratory sequence claims.

Original source connection: [M10217.w481071](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/P/M10217.lean#L48-L74) supplies the powered-root grouping used in the companion local clock model; none of these Laplacian pairing assertions is claimed to be an original Lean theorem. This does not address asymmetric theta cores/nonsymmetric signed matrices, nor settle the global shtuka definition.
