# A distinct-prime shift has an exact mixed-donor chart

The [common full-donor Witt graph](roth-full-donor-witt-graph-common-integral-carrier-and-height.md) takes the released relation \(Z=F(X,Y)\) into one standard big-Witt ring with commuting Frobenius lifts. Here is an explicit coordinate test of its overlap: shift a p-typical marked chart by another prime q, rather than identify two independently chosen lists of terminal coordinates.

## Exact integral change of frame

Fix distinct p,q and depth n. For one slot let \(x_i=X_{p^i}\), \(m_i=X_{q p^i}\) for \(0\le i<n\), and \(y_i=\Phi_q(X_{p^i})\) where \(\Phi_q\) shifts the universal ghosts by q. Then
\[
 y_i=x_i^q+q U_i,\qquad
 U_i=m_i+P_i(x_0,\ldots,x_i,m_0,\ldots,m_{i-1}),
\]
with \(P_i\) an integral polynomial in the named variables. In the identity \(G_{p^i}(y)=G_{q p^i}(X)\), the new \(X_{q p^i}\) has coefficient \(qp^i\), so after solving the triangular ghost equation its contribution to \(y_i\) is exactly \(qm_i\). Everything else uses only proper divisors of \(qp^i\); the congruence \(y_i\equiv x_i^q\bmod q\) from the Frobenius lift proves integrality of the remaining divided difference. Thus \((x_i,U_i)\) is an integral triangular reparametrization of \((x_i,m_i)\), **without** inverting q. Recovering U from the two unmarked heads alone requires dividing by q. Locally at q the visible shifted chart is purely the q-power head; the normalized mixed donor retains all of the missing directions.

With the original ghost weights \(\mathrm{wt}(X_j)=j\), the displayed equation is homogeneous of weight \(qp^i\). For separate source slot weights \(\tau\), shift and scale the ambient weight bound by q; the normalized p-chart weights are unchanged. After inverting q, the coordinates \(x_i,y_i\) are again independent polynomial generators of the extended chart (solve for the U's, then m's). Over \(\mathbb F_p\) this means the p-typical chart and its q-shifted copy give isomorphic **named** polynomial spaces with the same normalized caps. The relation vector and powered stage factors in the shifted chart are the *images* of the original ones: apply \(\Phi_q\) to the common big-Witt graph and then take p-typical coordinates. In particular sums, products and intersections in the fixed-p terminal recursion are carried isomorphically to the shifted copy when one uses its own generators and caps. This is not an assertion that the subspaces on the unshifted and shifted coordinates coincide inside the ambient ring.

The original marked integer point is fixed by this shift as a big-Witt point: the ring integer has all its ghosts equal to that integer, so shifting them does nothing over the torsion-free integer ring, and the identity survives reduction. That gives the same evaluation tests at one fixed \(p\). It does **not** identify the p-terminal witness with a q-terminal witness or make their selector layouts agree.

## A bounded mixed mark in the same height frame

Use a weighted coefficient norm with \(\|X_d\|\le M^d/(4d)\) on the named input slots. The shifted ghosts satisfy \(\|G_{qj}^X\|\le M^{qj}/3\): the contribution of each divisor, for quotient e, is bounded by \(M^{qj}4^{-e}\), and the distinct e sum to at most 1/3. Inverting their ghost equations and dividing norm at j by \(M^{qj}\) therefore gives the scalar majorant \(j a_j \le 1/3+3^{-j}+\sum_{1<d<j,d\mid j}d a_d^{j/d}\), with \(a_1\le1/3\). For prime j the bound is already \(1/j\); for other j this is dominated by the [all-index carry majorant](https://github.com/eliottcassidy2000/math/blob/e639b2dae9e555dd9a822beac512e9a3f372b0bd/research/roth-carry-all-indices-ghost-height.md), hence \(a_j\le3/j\). Consequently
\[
 \|U_i\|\le \frac{4M^{q p^i}}{q p^i}.
\]
The subtraction uses only the old named p-head \(x_i\); its qth power costs at most \(M^{q p^i}/p^i\) in this norm. Thus the overlap correction stays in the same normalized coefficient-height frame, before specializing either prime. It requires the actual mixed coordinate, not just a scalar determinant of the overlap.

This is a distinct-prime comparison for the form graph and fixed-p row presentation. Repeated-prime shift is not a second independent donor chart of this kind; it moves down the same p-typical tower. For three shifts the underlying \(\Phi\)'s commute, while the divided coordinates retain their integral correction law rather than themselves forming commuting derivations. No common higher-coordinate terminal lattice or global witness height is claimed.
