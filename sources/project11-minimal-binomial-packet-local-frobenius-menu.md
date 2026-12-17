# One minimum-degree Witt product, different local Frobenius menus

Extend the [sharp primitive-support reconstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5e3f776b10d85b3dddab975671b164becff35013/sources/project11-primitive-cluster-minimal-support-galois-packet.md) from fully split local wings to selected non-split wings. This is a fresh monic product, not a general completion of prescribed factors.

Fix selected primes p not dividing t, require derivative content p^(a_p), and impose a single cluster of depth e_p≥1 with t e_p≥a_p. Set M=∏p^(a_p), H=∏p^(e_p). Choose a reserve prime ℓ outside the set. One integral form
```
G(U,V)=U^(M−t)(U^t−q H^t V^t)
```
simultaneously attains the least possible monic degree M, passes the two derivative conditions, and is a unit whenever U is a unit at a selected prime. Its nonzero-root wing is irreducible over Q if q≡ℓ mod ℓ². The nonzero roots at any selected prime lie in unramified extensions, and the Frobenius cycle lengths on the t normalized roots are **exactly the cycle lengths of x→p x+b on Z/t**, for any allowed b chosen independently at each selected prime. In fact every b is available up to relabeling, as follows.

Choose a generator θ of the (t(p−1))-st roots of unity in an algebraic closure of F_p, so g=θ^t generates F_p^× and ζ=θ^(p−1) generates μ_t. For q≡g^u mod p, use α=θ^u as one root. The roots αζ^x are sent by Frobenius to αζ^(p x+u). Taking u any integer realizes b=u mod t. The choice of representative for u modulo p−1 merely conjugates the permutation by a translation of x, as required. Hensel lifts all simple roots uniquely and preserves their cycles over each unramified extension. The factor H/p^e in the normalized local roots is rational and a unit, so it does not change the cycles. Choose the least positive q satisfying the chosen q mod p and q≡ℓ mod ℓ² by CRT. This retains the coefficient height bound log(qH^t)<t log H+log(ℓ²∏p). All computations refer to the same two coefficients, not separately glued local root labels.

Conversely, at a tight prime with (t−1)e_p<a_p, suppose a monic witness has center 0 and exactly t distinct nonzero normalized roots, each of multiplicity one, and assume p>t. Its first t−1 normalized power sums vanish mod p by the trace criterion. Newton's identities (with 1,…,t−1 units mod p) force the normalized residue polynomial of the wing to be a binomial Z^t−q_0. Thus the affine Frobenius restriction is necessary in this unit-multiplicity equality sector, not just a source of examples. Counting the central root, t+1 buckets are minimal by the Vandermonde argument over the algebraic closure even for nonsplit charts. Other multiplicities may carry other menus.

For t=3 and derivative depth 3 at p=5,7,13 with e_p=1, take H=455, M=455³ and q=1626. Since q≡2 mod 4, the cubic wing is irreducible over Q. At 5,7,13 there are respectively one, zero and three roots of Z³−q in the residue field; all are separable and the corresponding profiles are 1+2, 3 and 1+1+1. The one common form is
```
U^94196375 − 153163305750 U^94196372 V³.
```
In this example the minimal four geometric buckets are occupied simultaneously at all three primes, but a base-field count reads two, one and four buckets including the center. It is precisely the choice to retain geometric cycles rather than just the number of rational points that recovers the common support.

The honest scope remains the ordinary fixed-product overlap and its unit test, not the terminal weighted Witt null-space witness.
