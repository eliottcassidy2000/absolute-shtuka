# The full marked ambiguity spectrum from doubled block minors

A [mixed-precision dual row test](https://github.com/eliottcassidy2000/math/blob/5a762c556c5fe3a21677764e7dbe4c73f31f02e2/research/project11-marked-equalizer-evaluation-loss-spectrum.md) records the group of false evaluations. The [check-count frontier](https://github.com/eliottcassidy2000/absolute-shtuka/blob/97187148eb9aac89dfc5a4a73890823996dd24d1/sources/marked-equalizer-guard-digit-check-frontier.md) prices that group. Here the entire finite-depth spectrum is computed by ordinary maximal-minor gcds in a doubled block, without constructing a genuine-kernel basis or a basis of rows annihilating it. The calculation permits unequal equation and output precision.

Let A:X→Y and B:X→V be fixed integral matrices on free modules, and work at p. Pick diagonal P on Y with entries p^a for the supplied equation depths and diagonal Q on V with entries p^b for target depths. Let h=max b, S={x: Ax∈P Y_p}, and K=ker A over Z_p. Define
```
H = (B(S)+B(K)+Q V_p)/(B(K)+Q V_p).
```
Here one must use the actual B(K), not its saturation. Let t be the largest exponent among nonzero Smith factors of A (zero if A=0). Choose g≥t+h. It is enough to use g=h+v_p(d), where d is the gcd of the nonzero rank-size minors (with d=1 in rank zero). Even any one such nonzero minor gives a valid bound. Define the doubled matrix
```
         X       X       Y     Y       V
M_j = [  A       0       P     0       0 ]
      [  0       A       0   p^g I     0 ]
      [ p^j B    B       0     0       Q ],   j=0,…,h.
```
Write d_j for the gcd of its full-row-rank minors, taken positive. The diagonal columns make the matrix full row rank and d_j a power of p. Then
```
|p^j H| = d_h/d_j,
# cyclic factors of H of exponent ≥ j = v_p(d_j/d_(j−1)),  1≤j≤h.
```
In particular d_1/d_0 is p raised to the minimum number of extra target-depth checks when the scalar checks are read modulo p^h. This follows from the [check-count theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/97187148eb9aac89dfc5a4a73890823996dd24d1/sources/marked-equalizer-guard-digit-check-frontier.md), whose character-extension proof works unchanged for arbitrary Q with all exponents at most h.

**Proof.** Let S_g={x:Ax∈p^g Y_p}. In Smith coordinates, every constrained coordinate of S_g is divisible by p^h. Thus S_g⊂K+p^h X_p and B(S_g)+Q V_p=B(K)+Q V_p. This uses only a guard in an independent copy of the system; it makes no assumption about the precision already supplied by P.

Project the image lattice of M_j to its first two coordinate blocks. Its image is (A X_p+P Y_p) × (A X_p+p^g Y_p), independent of j. Its intersection with the last block is
```
L_j = p^j B(S) + B(S_g) + Q V_p.
```
Indeed, the first two coordinates can be set to zero separately by the independent equation slack columns, while the last slack block imposes exactly Q. The index of the image lattice is the product of the projection index and [V_p:L_j], by the short exact sequence of the projected quotient and its vertical kernel. Over Z_p this index is p^{v_p(d_j)} by the determinantal divisor formula. Now L_h=B(K)+Q V_p, so L_j/L_h=p^jH. Taking successive differences of lengths gives the stated tail counts, retaining the entire Smith spectrum. No assertion is made that two systems with the same spectrum have the same marked ambiguity subgroup.

**Small separation.** With A=diag(p³,p), B=I, and P=Q=p³I, the ambiguity group is Z/p³ ⊕ Z/p. With A=diag(p²,p²) it is Z/p² ⊕ Z/p² under the same read. Both have order p⁴ and need two extra checks at their target depth, but their tail count vectors are (2,1,1) and (2,2,0). One common gcd ratio at scale zero misses the difference. In the one-output example A=(p⁴,p⁶), B(x,y)=x, the deep block retains p²Z_p as genuine outputs; the zero-guard quotient has orders p²,p,1 at uniform target depths 4,5,6. Saturating the deep output instead would give the wrong first two answers.

Finite direct residue replay: 264 layer cases from 96 banks at 2 and 3. Matrices include full rank, two primitive rank-one rows, and nonprimitive rank-one rows, with two independently varied equation depths and two independently varied target depths. The replay checked the deep block against separately generated genuine kernel outputs, then checked the nested vertical indices.

**Archimedean boundary.** This is a certificate for the [marked lattice](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/marked-integral-lattice) side of the comparison, not the height of a witness. In particular all d_j/d_0 can be 1 while the [Fibonacci witness](https://github.com/eliottcassidy2000/math/blob/517954b340d115cce806a0ff2b8db38e530cb4a8/research/project11-projected-kernel-sharp-witness-height.md) has exponential height. In the currently extracted first-stage scalar read, H is cyclic; the intermediate factors become useful for testing multiple retained coefficients or coupled outputs, not for asserting that those extra slots are consumed by the released proof. The original source still needs a common presentation and a controlled archimedean height in it.
