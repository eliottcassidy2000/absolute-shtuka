# A larger unramified field repairs any quartet, but may not repair five marks

This extends the [uniform quartet repair](https://github.com/eliottcassidy2000/math/commit/ae544de3333050b5c5e0ac3615ac6dd737cc72dd). Work modulo \(p^2\), \(p\ge5\). In the original degree-\(p\) additive Frobenius clock let \(Sy=y+1\); the other arm is a prime-to-\(p\) eigenline \(x\) with multiplier \(1+\lambda j\) at phase \(j\), \(\lambda\in\mathbf F_p^\times\). Keep phases \(0,1\) and any set \(J\subset\{2,\ldots,p-1\}\), excluding multiplier zero. Enlarge the field so the additive clock has length \(p^\nu\), \(\nu\ge2\). The phase of \(j\) acts by \(S^{e_j}\) on this clock, where \(e_j=j+p h_j\bmod p^2\); the first two phases fix the frame. The eigenline multipliers remain unchanged.

Write \([a]\) for the Teichmüller lift mod \(p^2\), and let
\[
 c_j=\frac{[1+\lambda j]-1-j([1+\lambda]-1)}p\bmod p,\qquad C_j=\binom j2 .
\]
**Criterion:** there is one lift with all these points on a line if and only if the values
\[
  (c_j-\lambda h_j)/C_j\qquad(j\in J)
\]
are affine in \(j\) over \(\mathbf F_p\). This allows arbitrary corrections in the full ambient field. Increasing the unramified degree by more powers of \(p\) does not help when those phase digits are fixed and the test fails. With canonical phase digits \(h_j=0\), this is a finite incidence test in the carry table of the Teichmüller representatives.

## Derivation in one common frame

Project the second correction to the pure \(p^\nu\) field by normalized trace, and project the first after dividing by \(x\). Any remaining relative degree is prime to \(p\), so this loses no relevant forcing term. Call the resulting corrections \(u,v\). Let \(\delta=S-1\). A base Witt lift of \(y\) has \(SY=Y+1+pP(Y)\bmod p^2\), with \(P(y)=((y+1)^p-y^p-1)/p\bmod p\). The leading coefficient of \(P\) is 1; \(\delta^{p-1}P=-1\).

Eliminate the unknown chord ratio at each \(j\) using the common chord \(0\to1\). Put
\[
 A_j=(1+\lambda j)S^{e_j}-j(1+\lambda)S+(j-1),\quad
 B_j=S^{e_j}-jS+(j-1),\quad
 \alpha_j=A_j/\delta,\quad \beta_j=B_j/\delta^2.
\]
The old forcing term on the \(y\)-arm is \((B_j/\delta)P+h_j\): replacing the exponent \(j\) by \(j+p h_j\) adds \(h_j\delta^p\) to \(S^j\bmod\delta^{p+1}\), hence subtracts \(h_j\) after division by \(\delta\) and action on \(P\). Define \(w=\delta u\), \(r=\delta^2v+\delta P\). The equations are therefore
\[
 \alpha_j w-\lambda\beta_j r=-(c_j-\lambda h_j).
\]
In their first two difference degrees,
\[
 \alpha_j=C_j\{2\lambda+(1+\lambda j)\delta\}+O(\delta^2),
 \qquad
 \beta_j=C_j\{1+(j-2)\delta/3\}+O(\delta^2).
\]
For distinct \(j,k\in J\), \(\alpha_k\beta_j-\alpha_j\beta_k\) has leading term \(\lambda(k-j)C_j C_k\,\delta/3\). Therefore eliminating \(w\) shows that \(\delta\) times a unit polynomial applied to \(r\) is constant. Apply \(\delta\) again, and get \(\delta^2r=0\); one equation then gives \(\delta^2w=0\) as well. Both unknowns are in \(\langle1,y\rangle\). Write them as \(w_0+w_1y,r_0+r_1y\). The \(y\)-coefficient forces \(r_1=2w_1\). The constant equation after division by \(C_j\) is
\[
 2\lambda w_0-\lambda r_0+
    \{1+4\lambda/3+(\lambda/3)j\}w_1 =
       -(c_j-\lambda h_j)/C_j.
\]
Conversely any affine right side can be matched. The operator \(\delta\) on the pure \(p^\nu\) field has one nilpotent block (its kernel is just the base field), so the original degree-\(p\) field is inside \(\operatorname{im}\delta^2\) for \(\nu\ge2\). Therefore \(w,r\) lift back to \(u,v\). Choosing these projected corrections themselves realizes a full ambient solution. A single \(j\) is automatically consistent in the enlarged field, by the same constructive direction.

## Fixed versus movable digits

* Two values are always affine, recovering the quartet guarantee. The first genuinely new restriction comes at a fifth mark.
* At \(p=7\) and \(h_j=0\), every possible slope fails for all six nonzero-multiplier marks. Exactly five can be kept: \(\lambda=5\) gives \(J=\{2,3,5\}\) with ordinates \(3,4,6\), on the line \(j+1\); the remaining admissible \(j=6\) has ordinate \(6\), not \(0\). No larger residue field repairs that six-mark chart **with the same first extra phase digits**.
* If instead the next phase digits can change without changing either old clock, choose \(h_j=c_j/\lambda\) by CRT. Then every mark passes at once. For \(k=|J|\ge2\), exactly \(p^2\) of the \(p^k\) added digit assignments work. Keeping any two digits, at most \(k-2\) changes suffice; this worst case is sharp by choosing the initial ordinates on a nondegenerate quadratic graph, where no three lie on one line.

This separates two repairs that look the same in the residue tournament: extending coefficients while holding the marked comparisons fixed, and moving the upper address of a comparison while keeping its lower address. Compare [fixed endpoint collars](https://github.com/eliottcassidy2000/abstract-structures/commit/c99df1a512543115f98d61c957557eac5aa013f4) for a different setting where fixing the seam changes the permissible edits. [Executable check](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fbf214bd38da467ee822191d8009153ae59aad95/replay/witt-longer-clock-teichmuller-phase-budget.cjs) enumerates the carry-table line budgets through \(p=97\) and checks 184 original and readdressed subsets independently by Jordan-block elimination at \(p=5,7\). This is a modulo-\(p^2\) result, not a higher-Witt or global descent theorem.
