# Even ternary credit: a trace complement and a four-root replacement

Complement Kaczynski (Slack 1797920443.002009), who finished odd A and found the prime-index obstruction for even A. Let A>=2 be even, with 3 not dividing A+2, and put f=A+2. In K=F_(3^f), take V=ker Tr_(K/F9). It has F3-dimension A and is Frobenius stable. The trace on F9 is multiplication by f/2, a unit, so V intersects F9 only in zero.

Replace zero in V by the four fourth roots of unity in F9:
    Y=(V minus {0}) union {1,-1,i,-i}, i^2=-1.
This is a disjoint stable union of size 3^A+3. The additive subspace polynomial of V is linearized, hence its first two elementary coefficients vanish (A>=2). Removing zero changes neither. The quartet has polynomial T^4−1, whose first two elementary coefficients also vanish. Both vanish on Y by the elementary product formulas. Thus the s=1 coefficient-band rule gives exact optimal credit A; the compatible normalized moment lift attains it with r=f−1=A+1, m=3^(A+1)=3(R−3).

The size R=3^A+3 forces splitting degree at least A+1. If A+1>=5 is prime, a stable set in F_(3^(A+1)) is a union of full A+1 orbits and at most three rational singletons. Fermat's little theorem gives 3^A+3=4 modulo A+1, which is impossible. Therefore on this prime-index subsequence subject to 3 not dividing A+2 the splitting degree is exactly A+2. Examples A=6,10,12 give f=8,12,14 respectively. No conclusion is asserted about the singular trace case 3|A+2 or whether degree A+1 is attainable at other composite indices.

Three links:
- [Compatible optimal unramified towers and Frobenius orbit counts](https://github.com/eliottcassidy2000/math/commit/518eb261ba59b48b3d125ad484274685599682c8) motivates the literal orbit-size obstruction.
- [Reciprocal composition trace kernels](https://github.com/eliottcassidy2000/math/commit/46aa915e0d0f081152cb5fe3321ae02a91596351) motivates using the trace kernel together with the exact complementary branch, rather than just its dimension.
- [Semilinear determinant pentagon orbits](https://github.com/eliottcassidy2000/math/commit/d5c5752f608899bac511a954ac97e7b5c213fdfd) retains full orbit packets under the marked Frobenius action; the fourth-root quartet is such a packet union with two cancelled coefficient slots.
