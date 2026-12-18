# Exact scalar height rigidity is not closed under uniform errors in the seam tests

Use the [two marked Frobenius clocks](https://github.com/eliottcassidy2000/math/blob/26bcbcdc79b29f6e39d384fedad210b69c0292e4/research/absolute-shtuka-two-clock-scalar-height-rigidity.md) with irrational ratio \(a/b\): the torus \(X=\mathbb R/(ma)\times\mathbb R/(nb)\), diagonal translation \(F_t\), vertical \(p\)-seams at \(x=ia\), and horizontal \(q\)-seams at \(y=jb\). Desired real return charges are \(h_i\) at time \(a\) and \(k_j\) at time \(b\), respectively, independent of the transverse position.

Require the \(p\)-charges **exactly**. Write \(d=\sum_i h_i/(ma)\), \(\bar k=\sum_j k_j/n\). The infimum of the uniform \(q\)-seam error over continuous real cocycles is
\[
 \big|db-\bar k\big|.
\]
This infimum is attained iff both charge lists are constant. In particular with equal mean rates, arbitrary charge lists can be approximated arbitrarily well with an exact first clock, even though any nonconstant list prevents a joint exact scalar. This concerns the norm of the two observed return restrictions, not uniform convergence of the cocycles on the whole torus.

## Lower bound and equality

The exact first seam gives the existing representation \(C(t,z)=dt+B(F_tz)-B(z)\) with continuous \(B\) taking a fixed primitive \(u_i\) on each vertical seam. Here \(u_{i+1}-u_i=h_i-da\). On the horizontal seam union \(S_q\), the return \(T=F_b\) preserves the probability measure uniform on its \(n\) circles. The integral of \(C(b,\cdot)-k_j\) is \(db-\bar k\), since the coboundary integrates to zero. That gives the lower bound.

If the modulus of the error is everywhere at most the absolute value of its mean, continuity and full support force it to be the constant equal to that mean. Then the same cocycle realizes the adjusted second list \(k_j+db-\bar k\) exactly. Exact scalar rigidity makes both the original first list and the adjusted second list constant, hence also the original second list. Conversely the scalar \(dt\) attains the bound for constant lists.

## Upper bound by separated finite return towers

Let \(v_{j+1}-v_j=k_j-\bar k\) on the horizontal seam marks. To arrange \(B|S_q=v_j+\psi\) and \(B|S_p=u_i\), prescribe
\[
 \psi(ia,jb)=u_i-v_j
\]
at each grid intersection. We need \(\|\psi\circ T-\psi\|_\infty<\epsilon\), not exact invariance.

The finite set of prescribed points lies in pairwise disjoint \(T\)-orbits: if a nonzero iterate of a grid point hits the grid, then an integer multiple of \(b\) is an integer multiple of \(a\), impossible. Choose \(L\) so \(\max_{i,j}|u_i-v_j|/(L+1)<\epsilon\). For each grid point \(z\), choose a tiny neighborhood \(U_z\) in \(S_q\) so all its translates \(T^sU_z\), \(|s|\le L+1\), are disjoint, including across different \(z\). This is possible because the corresponding finitely many centers are distinct, and \(T\) is an isometry. Choose a continuous bump \(\beta_z\) supported in \(U_z\), with value 1 at \(z\) and \(0\le\beta_z\le1\).

Give each translated bump on \(T^sU_z\) the coefficient
\[
  (u_i-v_j)\max(1-|s|/(L+1),0).
\]
Sum the bumps. Only one tower bump can contribute at a time, and consecutive coefficients differ in modulus by at most \(|u_i-v_j|/(L+1)\). Comparing \(\psi\circ T\) and \(\psi\) uses only the same tower or zero at its end. Thus the prescribed grid values are exact and the desired uniform bound holds.

The functions \(v_j+\psi\) and \(u_i\) now agree on the intersections of the two closed seam unions, defining a continuous function on their union. Extend it to \(X\), for example by continuous rectangle interpolation of the boundary values on each marked rectangle. Then \(C(t,z)=dt+\Delta_t B(z)\) gives the exact \(p\)-charges and \(q\)-error
\[
 db-\bar k+\psi(Tz)-\psi(z).
\]
Its supremum lies within \(\epsilon\) of the lower bound.

## What still distinguishes exact from approximate

If no exact minimizer exists, the potentials in the grid-normalized frame cannot converge to an equicontinuous family as the errors approach the infimum. They are bounded on the seams: the tower construction can keep every bump below the size of the grid discrepancies and then use a bounded extension. A uniformly bounded equicontinuous sequence would have a uniformly convergent subsequence, attaining the forbidden exact error on the compact seam union. More generally equicontinuity alone gives boundedness after fixing the value at the grid when restricted to the finitely many connected seam circles. Therefore a regularity bound, not a bound just on amplitudes, would make the scalar obstruction stable.

This separates two issues for the Frobenius-clock reconstruction: the exact return condition is a genuine obstruction to one uncorrected scalar, but small seam residuals in numerical or finite models cannot detect it without additional regularity. No global height inequality or absolute shtuka is constructed here.
