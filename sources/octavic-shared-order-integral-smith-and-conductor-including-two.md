# The shared octavic order has an exact dyadic overlap and conductor

Combine Poincaré's [common integral order for the two companions](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0968ef3ce0839dda9548ea847d223c5ca333ce70/sources/octavic-one-marked-quartic-order-two-operators.md) with the [conductor away from two](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bee856376eb2fde113a542fade8069790f547f78/sources/octavic-companion-conductor-selects-colliding-sheets.md). On this order no inversion of 2 is needed. The extra factor at 2 occurs in exactly one marked direction.

Let R=Z[β], k=β−3, and use the common order A with basis 1,z,s,zs, satisfying
```
z²=2s−1,   s²=(2−β)s+k.
K=T−(β−4)=z(s+k),
```
where T is the sign-normalized height coordinate. B=R[K] is the height order inside it. Direct expansion gives
```
K²=(β−3)(β−6)+βs,
sK=−K+2kz.
```
Use the common basis (1,K,s,z), since K=zs+kz has coefficient one on zs. Subtract the first constant from K² and subtract [(β−3)(β−6)−β]K from K³. The new B basis is
```
1, K, βs, 2βk z.
```
Consequently the **complete overlap, including at 2**, is
```
A/B ≅ R/(β) ⊕ R/(2β(β−3)).
```
At an integer address β, over Z₂ and away from rational degeneracies β=0 or 3, the finite elementary lengths are v₂(β) and 1+v₂(β)+v₂(β−3). This is relative to the shared order A, not its normalization or the original signed monogenic order.

## Its conductor over the universal base

The exact conductor is
```
(B:A) = β(2k, s+k) A.
```
Indeed, the B test for an even element u+vs is v∈βR, and for an odd one z(u+vs) is u−kv∈2βkR. Tests by the parity-homogeneous basis 1,s,z,zs separate the even and odd parts without dividing by 2.

For an even conductor element, the tests by 1 and s force both coefficients into βR. Write it as β(u+vs). The z-test requires u−kv∈2kR. For the zs-test, after substituting u=kv, the obstruction vanishes mod 2k because (s+k) has norm −2k. Equivalently, the conditions say u+vs belongs to the ideal (2k,s+k) of the quadratic s-algebra.

For an odd conductor element z(u+vs), the tests by z and zs force both coefficients of (2s−1)(u+vs) to be multiples of β. The norm of 2s−1 is 9−2β, hence multiplication by it is injective modulo β over R: its determinant reduces to 9, a nonzero divisor in R/(β)=Z. This forces u and v to be divisible by β. The odd tests then reduce to the preceding condition. Over Z₂ at an integral address, 9−2β is always a unit, so the argument survives direct base change there; at odd bad specializations, one must check this step separately.

For even β, k is a 2-adic unit. The conductor then distinguishes just the sheet s≡1 mod 2 above the scalar factor β. In fact s²=(2−β)s+k reduces mod 2 to s²=1, so this is a **nonreduced quadratic sheet**, not an extra split sheet. The module formulation keeps the exact additional dyadic length even when its residual geometric points coincide. This is finite integral gluing in one family; it gives no comparison transport across different primes.

## Check against the dyadic maximal order

For nonzero even β, [Riemann's maximal-basis calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e77cf14ec191839d6c7d40791948bd40acd2df7e/sources/riemann-octavic-dyadic-maximal-basis-and-height-order-smith.md) puts the shared order one index-2 step below the maximal order O and gives two equal length-(v₂(β)+1) slots for O/B. Relative to the shared order the two slots above instead have lengths v₂(β), v₂(β)+1. Their total lengths differ by exactly one, as expected.

The full conductor into the maximal order in this even case is exactly **2^(v₂(β)+1) O**, not just an ideal bounded between two rational powers of 2. Here is a quick trace-dual check. The monogenic height order B, with separable polynomial P(T), has trace dual B^∨=P′(T)⁻¹B. Hence (B:O)=P′(T) O^∨: dualize xO⊂B, then use that O^∨ is an O-ideal and 1 belongs to B. The trace pairing also gives length(B^∨/O^∨)=length(O/B). Multiplying by P′(T) identifies B^∨/O^∨ with B/(B:O). Therefore the length of O/(B:O) is twice the length of O/B, or 4(v₂(β)+1). The even-address field is totally ramified of degree four with residue degree one, so this is exactly the valuation exponent of 2^(v₂(β)+1)O. This conclusion is about the finite conductor, not about extending the missing local Frobenius structure across primes.

## Odd-address dyadic normalization: the two branches have different conductors

For odd integral β≠3 use [Poincaré's maximal local decomposition](https://github.com/eliottcassidy2000/absolute-shtuka/blob/main/sources/octavic-odd-beta-dyadic-maximal-common-order.md): the odd-s branch is unramified quadratic and the even-s branch is ramified quadratic, of different exponent two in its normalized valuation. Put c=(β−3)(β−6). The height generator K satisfies
```
P_K(K)=(K²−c)²+β(β−2)(K²−c)−β²k=0,
P′_K(K)=2β K(2s+β−2).
```
The factors β, z and 2s+β−2 are all dyadic units. On the odd-s branch, K=z(s+k) is a unit, so the trace-dual conductor formula gives **2 O_unram**. On the even-s branch, the norm of s+k is −2k and the other branch is a unit, so v₂(s+k)=1+v₂(k). In normalized ramified valuation, P′ has valuation 2(2+v₂(k)); subtract the different exponent two to give **2^(1+v₂(β−3)) O_ram**. Thus the exact conductor in the maximal product is
```
2 O_unram × 2^(1+v₂(β−3)) O_ram.
```
This also explains why an equal-length aggregate at some addresses cannot replace the named unramified/ramified comparison.

The odd specialization also has a split height-order profile, not just a product conductor. Modulo two, P_K reduces to K²(K+1)². The two factors are relatively prime, so Hensel factorization gives the two corresponding idempotents in the height order itself. Each branch is a quadratic order over Z₂, necessarily of the form Z₂+2^j O_branch: quotienting by the copy of Z₂ makes an index lattice in a free rank-one module, and its conductor is 2^j O_branch. Thus for m=v₂(β−3) the height order in the maximal product is exactly
```
(Z₂+2 O_unram) × (Z₂+2^(m+1) O_ram).
```
In particular the two Smith lengths relative to the maximal order are 1 and m+1, with the first on the unramified branch. Compare [Riemann's quadratic conductor quotient for even addresses](https://github.com/eliottcassidy2000/absolute-shtuka/blob/967cc5b518ceb348fcaf1929b0abdeca84522d62/sources/riemann-octavic-dyadic-height-order-quadratic-conductor.md), where the two losses are instead equal and the maximal order is totally ramified.
