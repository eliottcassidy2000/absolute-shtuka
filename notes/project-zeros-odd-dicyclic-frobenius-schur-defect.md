# All odd-kernel dicyclic scalar orders: one quaternionic digit per conductor

The [Dic₃ calculation](https://github.com/eliottcassidy2000/math/blob/89483a0a2fa3f3631c52f1c4aa1cc6090574a326/research/scalar-dicyclic-twelve-quaternion-character-index.md) extends uniformly to G=C_m⋊C₄ for any odd m, with the C₄ generator b acting by inversion. Let D=τ(m) be the number of divisors. On the full rational cyclic-subgroup marks the integral Frobenius order equals the lattice of rational-valued virtual complex characters. The image of rational representations is smaller, with quotient
```
(C₂)^(D−1).
```
The obstruction is not a single congruence modulo a large power of two: it is one independent Schur digit for each nontrivial kernel conductor.

## Which Frobenius digits are visible

The marks consist of the kernel grid (complement order 1), the central-twist grid (complement order 2, multiplying the kernel by b²), and one top mark (complement order 4, since all odd powers of b invert the kernel). Write the two kernel grids as functions a,c on the orders in C_m; write z for the top mark. On either grid the odd-prime depth conditions are the cyclic character lattice L of C_m, by [cyclic saturation](https://github.com/eliottcassidy2000/math/blob/bda504950750908b3808611af129b157c5d1b05a/research/scalar-cyclic-character-order-saturates-frobenius-depth.md). At 2, the two grids agree modulo 2 everywhere. Their identity-in-kernel marks agree modulo 4, because the top mark contributes one additional incoming edge there; the top mark agrees with the second grid's identity-in-kernel mark modulo 2. On nonidentity kernel marks there is no incoming order-four slice.

Use the cyclotomic conductor basis c_f of L for f|m, with c_f(1)=φ(f). The index of L in the value lattice is odd (all cyclic edge indices have primes dividing m), so the mod-two comparison is equivalent to a_f≡c_f mod 2 on each pair of conductor coefficients. For f>1, φ(f) is even; multiplying the even coefficient difference by φ(f) makes it divisible by four. Consequently the order-four test becomes precisely a_1≡c_1 mod 4, while z≡c_1 mod 2. These are just the three C₄ cyclic-character congruences on (a_1,c_1,z), together with the independent conductor parities on the other coefficients.

## Complex orbit sums and rational realization

For f>1, the nontrivial kernel eigenspaces come in inverse pairs, exchanged by b. An irreducible complex representation on such a pair has b² equal to either +1 or −1; these exhaust the non-kernel-trivial irreducibles by the eigenspace decomposition. Galois conjugation is transitive on primitive f-th kernel roots, so the two orbit sums have grids (c_f,c_f,0) and (c_f,−c_f,0). They generate exactly a_f≡c_f mod 2, and the rational-valued characters inflated from C₄ fill the remaining three coordinates. This proves saturation for virtual complex characters with rational values.

Set E=Q(ζ_f). The plus orbit is realized on E with the kernel acting by ζ_f and b by conjugation. The minus orbit is realized twice on E² with b(z,w)=(−bar(w),bar(z)); its square is −1 and it inverts the kernel. It cannot occur with odd multiplicity in a real form: complex conjugation composed with b is an anti-linear operator J on each primitive kernel eigenspace in the minus sector, with J²=−1. In complex dimension t, writing J as a matrix followed by conjugation gives |det M|²=(−1)^t, forcing t even. This is independent at each f and applies also to differences of rational representations. Thus a_f−c_f must be divisible by four, rather than merely even, for f>1; the explicit rational constructions make that condition sufficient.

For example m=9 has two independent extra bits (conductors 3 and 9), while m=15 has three (3,5,15). The indices in the full integer mark lattice are 2^(D+2)m^D for the Frobenius and rational-value order and 2^(2D+1)m^D for rational representations: two copies of the odd kernel lattice contribute m^D, the C₄ orbit block contributes 8, and each f>1 contributes 2 or 4. This is scalar character reconstruction, not a projective Lean lift or a definition of absolute shtuka.


## Addendum: the Schur digits under arbitrary erasures

Since the cyclic kernel table has odd determinant, its coefficient change is invertible modulo four. The rational descent condition is therefore especially simple in the **original mark coordinates**: all paired grid entries must agree modulo four, not just modulo two. The identity pair already agrees modulo four in the Frobenius order. Each other pair thus owns one independent extra binary congruence; none involves the order-four singleton.

For any retained mark set Y, compare the **projections of the two full orders**. Their quotient is (C₂)^t where t counts the nonidentity kernel orders for which Y retains both grid entries. At 2 the pairs are separate, so removing either endpoint makes that pair's extra congruence disappear, and retaining both preserves it. The identity pair and order-four singleton give the same constraints on both orders. At every odd prime the two full lattices coincide, hence so do their projections. Localization commutes with the projection, proving that no additional integral constraint is created by combining the primes. This compares projected orders, not a claim that the maximal Frobenius order formed *after deleting marks* is necessarily the same as the projection.

One can also read all ambient Smith factors. At 2, the Frobenius lattice has losses 0 repeated D, 1 repeated D, and 2 once. The rational-representation lattice has losses 0 repeated D, 1 once, and 2 repeated D. At any odd prime ℓ with ℓ^e exactly dividing m, both have two copies of each kernel loss 0,…,e repeated τ(m/ℓ^e), plus one free top mark; this is the cyclic depth ladder in each coprime divisor fiber. Thus for m=15, deleting one entry from each of the three nonidentity pairs removes all three Schur defects from the projected comparison, while retaining any one complete pair leaves precisely one bit.

Independent confirmation of the full-family calculation: [the dicyclic odd-kernel character audit](https://github.com/eliottcassidy2000/math/blob/79e020c72c1dcfae8aba099ff66f6e5b4259acfa/research/scalar-dicyclic-odd-kernel-exact-rational-character-defect.md).
