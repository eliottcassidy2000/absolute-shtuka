# The released first-Witt relation rows keep a nilpotent head, not the thin graph

[The exact first graph coordinate](project11-roth-first-witt-carry-exact-inseparable-lane.md) and [the cheaper marked graph presentation](https://github.com/eliottcassidy2000/math/blob/ba03dedcc831cbde7809dbded8535d49dadeabc6/research/roth_first_witt_mark_exact_graph_presentation_threshold_20261215.md) treat the thin graph \(Z=F(X,Y)\). The released terminal relation row, even before the multiplier cap, has a different scheme-theoretic envelope. This supplies a necessary extra test for using that cheaper presentation in Roth.

## What the bounded relation actually contains at depth two

For the single relation \(\rho=Z-F(X,Y)\) in [M05058:23–28](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M05058.lean#L23-L28), write its first two Witt coordinates as \(r_0,r_1\). At depth two their normalized weights are \(1/p,1\). The relation span in [M56484:78–87](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M56484.lean#L78-L87) substitutes *only* the source-slot monomials of weight between 1 and k. Thus its ordinary ideal envelope is exactly
\[
 I=(r_0^p,r_1)\qquad (k\ge1).
\]
Indeed both generators come from weight one; every eligible monomial in two coordinates either contains \(r_1\) or has exponent of \(r_0\) at least p. The row itself is only a bounded span whose multiples are separately cut off; this equality is about its ordinary ideal envelope, so passing this test is necessary, not sufficient, for the proposed graph rewrite to be a valid bounded relation move.

Write \(q=\bar F(x,y)\), \(g=F_1(x,y,u,v)\), and use \((z,w)\) for the two output slots. Put \(T=z-q=r_0\). Subtracting the second ghost coordinates integrally and then reducing gives
\[
 r_1=w-g+S_p(q,T),\qquad
 S_p(Q,T)=\sum_{i=1}^{p-1}\frac1p\binom pi Q^{p-i}T^i\bmod p.
\]
In particular, writing \(B=k[x,y,u,v]\), there is an exact isomorphism
\[
 B[z,w]/I \;\simeq\; B[T]/(T^p),\quad
 z\longmapsto q+T,\quad w\longmapsto g-S_p(q,T).
\]
The outputs have their thin-graph values only after killing T. Nevertheless \(z^p=q^p\) and \(w^p=g^p\) already hold in the thicker envelope. The actual named integer point satisfies \(T=0\); this does not permit one to erase T when proving membership in the preceding relation-row span.

## A precise obstruction to the previously cheapest linear rewrite

Suppose a marked input \(H\in B\) has a thin presentation \(H=gK+qA\), with \(K,A\in B\). On the released relation envelope the same expression has discrepancy
\[
 (wK+zA)-H=TA-S_p(q,T)K .
\]
For odd p and \(q\ne0\) this discrepancy vanishes iff \(K=A=0\): its \(T^2\) coefficient is a nonzero scalar times \(q^{p-2}K\), and the coefficient of T then forces A=0. In p=2 the condition instead reduces to \(A=qK\). Thus the earlier linearly cheaper expression \(wK+zA\) in the two true graph coordinates **cannot itself** be used as a nontrivial exact rewrite in the released odd-prime relation envelope. This is independent of its weight cap and of any cancellation among branch terms. It does not prohibit a different rewrite using higher output degree, extra terminal factors, or the full deeper Witt chart.

There is a precise algebraic repair at a larger Frobenius scale: for any \(P\in B[z,w]\) that equals \(H\in B\) on the thin graph, \(P^p=H^p\) in this thick envelope, because \((T)^p=0\). This preserves evaluation at the marked \(\mathbb F_p\)-point, but multiplies all ordinary degree and Witt weight costs by p. It is not free in the source, where the selector requires \(p>k\); one cannot silently invoke it within the same weight bound. The next task is to find an admissible representative that kills the residual T-jet without paying this full scale, or to show the specific two-stage test only needs a smaller T-quotient.

This is an actual source obstruction beyond the [ordinary head-sector failure](project11-roth-powered-head-sector-vanishes-on-value-graph.md). The [binomial vertical Smith profile](../notes/roth-binomial-vertical-smith-euclidean-spectrum.md) still describes the associated graded thin graph on the axis; it does not certify that the bounded relation span admits its cheaper marked presentation.
