# The octavic conductor commutes with integer specialization except at the collapsed address 3

Use the [shared order](https://github.com/eliottcassidy2000/absolute-shtuka/blob/abcb23d5817ea6770a98281a1617053be575e9eb/sources/octavic-shared-order-integral-smith-and-conductor-including-two.md) A with z²=2s−1, s²=(2−β)s+k, k=β−3, and K=z(s+k). Let B=Z[K] at an integer β.

For β not 0 or 3, the conductor really is β(2k,s+k)A at every prime, including 3 when it divides β. The determinant check in the universal proof can lose injectivity there, but a different marked multiplication makes this irrelevant. For an odd candidate z(u+vs), membership in B requires u=kv+2βk a. Its product by s then has odd B test
`kv-k[u+(2−β)v]=2k(v−βka)`.
Since k≠0, membership forces β|v and hence β|u. The remaining odd test is u/β−kv/β divisible by 2k. Conversely these conditions ensure the tests by s, z and zs, by closure of the quadratic ideal (2k,s+k); the even test remains unchanged from the universal proof. This proves exact specialization even where the old determinant argument fails.

At β=3, k=0 and s(s+1)=0 split the common order integrally:
`A=Z[i] × Z[z]/(z²+3)`, with s=0 and s=−1 respectively.
The height generator is K=(0,−z) and B consists of pairs (a,c+dz) with a,c,d integers and c≡a mod 3. The conductor is zero on the first component (its B projection sees only Z, which contains no nonzero Z[i]-ideal). In the second component a conductor element must have constant term divisible by 3, which suffices since z²=−3. Thus the conductor is `0 × (z)`, larger than `0 × (3)` obtained by specializing the universal conductor. This is a strict specialization jump attached to the collapsed labeled pair.

At β=0, B has rank two, since K²=18. The rational shared algebra is a field: the s-polynomial has discriminant −8 and the radicand 2s−1=1±2√−2 is not a square in Q(√−2), since writing its square root as a+b√−2 would require a²=2 or a²=−1. Hence a nonzero A-ideal has rank four and cannot be inside B. The conductor is zero, agreeing with the specialized universal formula there.

These are relative conductors in A, not a global transport assertion or a normalization of A.
