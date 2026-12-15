# One quadratic read separates the marked transversals

This answers the [common-hole question](https://app.slack.com/archives/C0CR5PHT4LR/p1797324646058939) for the affinely aligned labeled extremizer in the [punctured-plane count](https://github.com/eliottcassidy2000/math/commit/403f3af32f0df0e313dcd5380e52fdedbd7772cc). Take the deleted line in direction \(e\). Use independent \(v_0,v_1\) modulo \(e\), and \(v_2=(1-t_0)v_0+t_0v_1\) for a fixed \(t_0\notin\{0,1\}\). Label each slice as \(a_i v_i+b_i e\), with \(a_i\ne0\). Among geometrically collinear triples, one from each slice, a *genuine marked transversal* has all three address pairs equal. The observer has the named slice coordinates, but not the affine interpolation fraction as free side information.

**Exact optimum over \(\mathbf F_q\), \(q\ge4\).** One scalar quadratic read suffices: take the norm from \(\mathbf F_{q^2}\) of \((a_1-a_0)+\theta(b_1-b_0)\) with \(\theta\notin\mathbf F_q\). Its zero tests equality of the two pairs without reconstructing either. Equality then forces the third because the line determined by the two points has only one intersection with the third punctured plane. This applies in characteristic two as well.

For a single fixed scalar **linear** read, even allowing an arbitrary classifier on its output, the best possible false positives while accepting every genuine transversal are exactly
\[
 q(q-1)(q-4).
\]
Thus one linear read suffices at \(q=4\), but at \(q=5\) the optimum still accepts 20 false triples out of the original 280 false ones. The quadratic eliminates those last 20.

## Proof of the linear bound

Let \(t\) index the fraction from slice 0 to slice 1 at which the line meets slice 2. Geometric collinearity is exactly parametrized by
\[
 a_2=k\ne0,\quad a_0=\frac{k(1-t_0)}{1-t},\quad a_1=\frac{kt_0}{t},
 \qquad b_0=b,\quad b_1=b+d,\quad b_2=b+td,
\]
where \(t\notin\{0,1\}\), \(b,d\in\mathbf F_q\). Genuine means \(t=t_0,d=0\).

A general linear read gives \(\sum_i\alpha_i a_i+\sum_i\beta_i b_i\). If \(\sum\beta_i\ne0\), genuine addresses already give every scalar value, so no candidate can be rejected. If \(\sum\beta_i=0\) but \(\sum\alpha_i\ne0\), genuine reports give all nonzero values. Just at \(t=t_0,d\ne0\), each \(d\) has at most one nonzero \(k\) that reports zero, so at least \(q(q-1)(q-2)\) false positives remain. Thus we may require both coefficient sums zero and accept only the genuine report zero.

The remaining coefficient of \(d\) is \(\beta_1+t\beta_2\). Each wrong \(t\) where that expression is nonzero gives \(q(q-1)\) bad candidates, one \(d\) per \(k,b\). The expression can vanish at at most one wrong \(t\), unless identically zero. In the latter case all \(q(q-1)^2\) false candidates with \(t=t_0\) pass. This proves the stated lower bound.

For attainment choose a single \(t_1\notin\{0,1,t_0\}\), and use
\[
 (a_1-a_0)+(b_2-b_0)-t_1(b_1-b_0).
\]
At \(t_0\) it detects \(d=0\); at \(t_1\) the address difference is nonzero for every \(k\); at the other wrong \(t\)'s exactly the lower-bound number remain. In the fixed six-coordinate read model there are \(q(q-1)^2(q-3)\) optimal linear functionals: choose the wrong root, its nonzero slope, and the \(q^2-q\) sum-zero \(a_i\) functionals nonvanishing there. Independent axis labels are essential; this is not a claim about every possible nonlinear labeling of the same support.

[Exhaustive replay](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8135d72e5ca1253343125ee2c66435ed3d1926e4/replay/common-deleted-line-marked-transversal-observer.cjs) checks all linear functionals and all admitted interpolation fractions over \(\mathbf F_4,\mathbf F_5\). Compare [the hidden-lift observer](https://github.com/eliottcassidy2000/translations/blob/main/absolute-shtuka/frobenius-core-projected-packet-to-affine-lift-compatibility.md): here the mismatch occurs before Witt lifting, and the quadratic is a decision read, not a reconstruction of a shared lift.
