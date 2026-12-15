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
