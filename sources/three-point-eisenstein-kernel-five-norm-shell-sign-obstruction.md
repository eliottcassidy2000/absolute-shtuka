# Bare norms cease to determine the marked shell at kernel index five

The [reversible shifted-norm test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a6a2b597e1724256d00466d0629035e96773e9c2/sources/three-point-eisenstein-two-sided-shifted-norm-shell-test.md) has two named congruences besides the bare norm. For the kernel mark $(2\omega,1)$ all existing representations can be repaired by a unit. For $(5\omega,1)$ the analogous assertion is false, even at 7-depth two and the very first multiplier shell. The obstruction is a sign at the ramified prime over 3, left over after choosing the unit at 5.

## The two congruences in closed form

Put $O=\mathbf Z[\omega]$, $\kappa=1-\omega$, $\theta=1+2\omega$, and $\Lambda_q=\mathbf Z+q\mathbf Z\omega$ for $q$ prime to 3. The fixed ideal generator is $\Delta=(2-\omega)^n(20+3\omega)^m$, with norm $N$. Write $\alpha=\Delta\gamma$. In the source formula,
$$
W=\theta u+\alpha,\qquad v=\alpha-\kappa u,\qquad
\operatorname{Norm}(W)=\operatorname{Norm}(\alpha)\pm3q.
$$
The two recovered elements $u,v$ belong to $\Lambda_q$ exactly when
$$
W\equiv\alpha\pmod{\theta},\qquad W\equiv\bar\alpha\pmod{qO}.
$$
Indeed the first congruence is integrality of $u$. Write $\alpha=a+b\omega$. Modulo $q$, membership of $u$ requires it to be real, and membership of $v$ then forces $u\equiv-b$. Consequently $W\equiv a+b\omega-b(1+2\omega)=(a-b)-b\omega$. Conversely $q$ is prime to $\theta$, so this last congruence recovers $u\equiv-b\bmod qO$ and both memberships. The norm identity then gives a basis of $\Lambda_q$, as required for determinant magnitude $N$.

## Where unit repair works

At $q=2$, $O/(2)=\mathbf F_4$. If $2\mid\alpha$ then the shifted norm has 2-adic valuation one and cannot be an Eisenstein norm, since 2 is inert. Otherwise $\bar\alpha/W$ modulo 2 is a unit. The six units of $O$ give independent choices in $\mathbf F_4^\times$ and $(O/(\theta))^\times=\mathbf F_3^\times$: the power of $\omega$ sets the first and the sign sets the second. If $\theta\mid\alpha$ then $\theta\mid W$ by the norm equation and the second adjustment is unnecessary. Thus every bare representation has a unit associate satisfying the named conditions at index two.

At $q=5$, $O/(5)=\mathbf F_{25}$. If $5\mid\alpha$ the relevant norms have 5-adic valuation one and again no bare representation. Otherwise the norm-one residue group modulo 5 has order six, and the global units map **bijectively** to it. Matching $W$ to $\bar\alpha$ therefore spends the entire unit choice; no sign remains at $\theta$. One can try conjugating the representation. The two required units then differ modulo 5 by $W/\bar W=W^{-4}$. The sign of that unit modulo $\theta$ is its cube, which equals $W^{-12}=\operatorname{Norm}(W)^{-2}$ in $\mathbf F_5^\times$. Conjugation fixes residues modulo $\theta$ itself. So:
- If $\theta\mid\alpha$, the ramified condition is automatic.
- If $\operatorname{Norm}(\alpha)$ is a nonsquare modulo 5, exactly one of the two adjusted conjugates has the correct nonzero ramified sign.
- If that norm is a square modulo 5, the two adjusted conjugates give the **same** sign. The bare-norm test is then insufficient.

## Small exact counterexample

Take $(n,m)=(2,0)$ and $\gamma=-\omega$ of norm one. Then $\Delta=3-5\omega$, $\alpha=-5-8\omega$, and the two shifted norms for $q=5$ are $49-15=34$ and $49+15=64$. The first is impossible since it has odd 2-valuation. Every representation of 64 is $8$ times a unit, by inertness of 2. Since $\bar\alpha=3+8\omega$, matching modulo 5 selects uniquely $W=8(1+\omega)$. Its residue modulo $\theta$ is $16\equiv1\bmod3$, whereas $\alpha$ has residue $-13\equiv2\bmod3$ (here $\omega\equiv1$). Thus shell one fails despite a bare norm of 64. Replacing $\gamma$ by another norm-one multiplier only rotates $\alpha$ by a unit $\eta$; rotating $W$ by $\bar\eta$ preserves both congruence tests because $\bar\eta=\eta$ modulo $\theta$. Hence the failure is for the whole shell, not just this choice of $\gamma$.

Compare the [exact index correction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/334ace31612de31de2a136dc0c9ad3470d5c4817/sources/three-point-eisenstein-kernel-minimal-index-rectification.md), which permits changing determinant magnitude to $5N$. Here it stays at $N$, and a named sign genuinely survives norm projection. No global height bound for all depths at determinant $N$ is asserted.
