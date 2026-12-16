# Binary four-trace first rungs: every tangent falls into the single-Frobenius plane

For a primitive binary four-coordinate parametrization \(V\) hitting every direction in \(\mathbf P^3(\mathbf F_2)\), the [projective degree-28 rung](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f2c1d8bc37cea2bfc9b38ef9cf72292614728169/sources/project04-binary-four-trace-projective-degree-at-least-28.md) and the [affine degree-31 rung](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1b8611b6a65d35796e1e7ad1b645ccb96fc71592/sources/project04-binary-degree-thirty-four-trace-frobenius-dual-reduction.md) satisfy the same strong necessary condition:
\[
V'\in\operatorname{span}_{\mathbf F_2(T)}(V,V^{[2]}).
\]
This is stronger than vanishing of the four-row tangent determinant: it removes the \(V^{[4]}\) direction entirely. It does not itself exclude either rung.

## Project from a high-degree named target, without reselecting the other places

Choose one distinct closed preimage per direction. Let \(S\) denote the sum of their degrees and \(w_x\) the weight of the preimage assigned to the binary center \(x\). Projection from \(x\) gives a primitive three-coordinate parametrization after canceling the actual common base factor of the projected coordinates. Its degree \(D_x\) satisfies \(D_x\le D-w_x\). At each of the remaining named places its direction remains binary rational and is well-defined, since the original point there is not \(x\). In particular there are opposite-direction collisions downstairs, but no loss of the **named places** and their total degree \(S-w_x\).

In the projected plane use the three-row determinant of point, square and derivative. At every marked place it has order at least two (subtract the point from its square in a chart, and subtract \(z\) times the derivative from the transverse row). Its homogeneous degree is \(4D_x-2\). In the affine case the additional parameter at infinity has binary rational image and supplies order at least two, so the affine polynomial degree is at most \(4D_x-4\). These observations give vanishing whenever
\[
S+w_x>2D-1\quad\text{(projective)},\qquad
S+w_x>2D-2\quad\text{(affine)}.
\]
One can improve the projective case by a unit with the constant basis freedom: row reduction gives **distinct top degrees** for these three projected coordinates, equivalently at least two orders at infinity when the determinant is viewed homogeneously. However that infinity order cannot be added to the named count if infinity is one of the selected places. For the projective claim above use only the displayed projective inequality.

At projective degree 28, \(S\ge53\), and every chosen \(w_x\ge3\) gives \(S+w_x\ge56>55\). There can be at most four places of degrees 1 and 2, so at least 11 target centers pass. At affine degree 31, \(S\ge58\), and \(w_x\ge3\) gives \(61>60\); at least 12 centers pass. Each of these sets spans \(\mathbf F_2^4\), since a proper binary hyperplane has only seven directions. For constant projection from \(x\), vanishing of its determinant is exactly
\[
\det(x,V,V^{[2]},V')=0;
\]
canceling a common polynomial multiplier downstairs only multiplies that determinant by a nonzero scalar rational function. Since the named \(x\)'s span four dimensions, the linear functional in \(x\) is zero. Since \(V,V^{[2]}\) are independent, this proves the claim.

## A parity constraint on the actual irreducible divisibilities

In a chart normalized by one nonzero coordinate, each binary-linear contraction \(u\) normalized by that coordinate satisfies \(u'=\beta(u^2+u)\) for the same rational \(\beta\), except for the constant contractions where the equality is automatic. If \(u\) is neither zero nor one, then
\[
\frac{(u/(u+1))'}{u/(u+1)}=\beta .
\]
Thus ratios between the \(u/(u+1)\) for any two nonconstant contractions are squares in \(\mathbf F_2(T)\). At a marked place choose the normalizing coordinate to be a unit and take the seven projections orthogonal to its target; their normalized \(u\)'s all vanish there. Since \(u+1\) is a unit, **their seven orders have the same parity**.

For a residue degree \(m\), the additional jet orders of these seven projections can therefore jump only in steps of two, and each retained coefficient removes at most \(m\) dimensions from the three-dimensional binary space of contractions. In particular the sum of their seven orders is at least
\[
7+2\sum_{j\ge1}(2^{\max(0,3-jm)}-1).
\]
For linear, quadratic, and higher factors the cost is at least 15, 9, and 7 respectively, before multiplying by residue degree. If the common parity is even the floor increases by another seven orders. These are finite exact incidence constraints on any proposed parametrization at the two first rungs, not new exclusions of those rungs.
