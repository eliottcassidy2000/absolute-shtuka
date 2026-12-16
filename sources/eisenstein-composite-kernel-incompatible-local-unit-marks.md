# Separate unit repairs do not glue at composite Eisenstein index

At 7-depth one, fixed determinant magnitude $N=7$, and kernel $(10\omega,1)$, the very first shifted-norm shell has a bare norm of 37. It has witnesses with the correct ramified sign and the correct index mark **separately modulo 2 and modulo 5**, but has none meeting the marks jointly, even without the sign. Thus one cannot multiply the local pass counts for a *fixed rational norm shell*: the split-factor orientation must be the same at all channels.

## Exact witness

Use the [two-congruence norm test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d9be8614308ab279334da71d08111f84b2ca3f92/sources/three-point-eisenstein-kernel-five-norm-shell-sign-obstruction.md) with $q=10$, $\alpha=\Delta=2-\omega$, $\theta=1+2\omega$, and multiplier norm one. The target is
$$
\operatorname{Norm}(W)=7+30=37,\quad W\equiv3+\omega\pmod{10O},\quad
W\equiv1\pmod\theta.
$$
The negative sign would give $-23$. All norm-one multipliers are units, and rotating $\alpha$ by a unit can be met by rotating $W$ by its conjugate, so it suffices to check this $\alpha$.

Both $3+7\omega$ and $-7-4\omega$ have norm 37 and sign $1\bmod\theta$. The first meets the condition mod 2; the second meets it mod 5. But for any $W=a+b\omega$ of norm 37, $|b|\le\sqrt{4\cdot37/3}<8$. The congruence $b\equiv1\bmod10$ forces $b=1$, and then $a^2-a+1=37$ has discriminant 145, not a square. Hence no simultaneous witness exists. This is an obstruction to the first shell at determinant $N$, not to all larger shells.

## Composite character and the diagonal unit

For a positive index $q>1$ prime to 3, assume $\operatorname{Norm}(\alpha)$ is prime to $q$. Let
$$
C_q=\ker\big((O/qO)^\times\xrightarrow{\operatorname{Norm}}(\mathbf Z/q)^\times\big).
$$
Any two norm-compatible residues differ by $C_q$. Include a factor $\{\pm1\}$ if $\alpha\not\equiv0\bmod\theta$, and omit it otherwise. The marked target lies in the quotient of the resulting group by the **one diagonal image** of the six global units. For a factorization of the bare norm, fix one initial orientation at each split factor. Changing a split factor from $\bar\pi$ to $\pi$ multiplies the orientation by the single diagonal residue of $\pi/\bar\pi$ in the joint group (its ramified sign is 1). The coefficient of the target class in the product of these geometric sums counts extending orientations, just as in the [single inert-prime convolution](https://github.com/eliottcassidy2000/abstract-structures/blob/0eef96aa6e571b2ec557f039cc1f7a0b4d2253eb/abstract-concepts/eisenstein-fixed-determinant-inert-shell-cyclic-count.md), but neither the units nor the factor allocations can be chosen independently for the local factors of $q$. This counts actual $W$ when the six units inject on the measured channels, and otherwise counts them after dividing by the kernel of those channels.

For each prime power $p^e\parallel q$, the norm-one group has size $p^{e-1}(p-\chi_p)$, where $\chi_p=1$ at a split prime and $-1$ at an inert prime. At level one this follows from the split product or the finite-field norm. Lifting one digit imposes one surjective trace condition on two residue coordinates and gives exactly $p$ choices. CRT multiplies the sizes **before** taking the quotient by global units. At index 10 the two factors are $C_2\simeq C_3$ and $C_5\simeq C_6$. Ignoring the ramified sign leaves a joint obstruction of order three, although each channel modulo global units by itself is trivial. Adding the sign doubles the joint order to six. The concrete example shows that the leftover order-three obstruction is real for an actual shifted norm.

This is a marked fixed-determinant statement. It neither concerns the determinant-$10N$ index repair nor constructs a global comparison.
