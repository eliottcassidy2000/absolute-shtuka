# Distinct-prime charts share one ghost; repeated-prime charts share a tower

[The named mixed donor](roth-distinct-prime-shift-fixed-mixed-donor-and-weighted-bound.md) gives actual coordinate shifts in the integral Roth graph. [The multi-prime cube](https://github.com/eliottcassidy2000/math/blob/1318ba00fab3f9078c66abb53f2ab1a08e3427cd/research/roth-witt-cube-unique-reconstruction-with-marked-overlap.md) says different orders require one top donor, not six. A different question is what the **two shifted p-typical coordinate rings literally have in common**. This is important before claiming that transporting a fixed-p presentation identifies two terminal spaces.

Work first with one labelled universal input \(R=\mathbb Z[X_j:j\ge1]\), ghosts \(G_j\) and shift \(\Phi_a\). Write
\[
 C_{a,p,n}=\mathbb Z[\Phi_a X_1,\Phi_a X_p,\ldots,\Phi_a X_{p^{n-1}}].
\]
Multiple independent input slots give the same statement slotwise (or prove it using their disjoint indeterminates). Over \(\mathbb Q\) all G_j are algebraically independent coordinates by triangular inversion. The rational chart uses exactly \(G_{a p^i}\) for \(0\le i<n\).

## Distinct primes: one ordinary ghost, not one shared tail

For p≠q and n,m≥2 the exact integral intersection is
\[
 C_{q,p,n}\cap C_{p,q,m}=\mathbb Z[G_{pq}].
\]
If either depth is one it is just \(\mathbb Z\). Indeed the two rational index lists meet only at pq, when both have that index. The rational intersection is \(\mathbb Q[G_{pq}]\). Within the first integral chart, write \(v_i=\Phi_q X_{p^i}\); one has \(G_{pq}=v_0^p+p v_1\). A rational polynomial \(J(G_{pq})\) belonging to the integral chart must have integral coefficients: set \(v_1,v_2,\ldots=0\), obtaining \(J(v_0^p)\) in a polynomial ring over \(\mathbb Z\). The opposite inclusion is literal. This excludes a shared additional integral tail hidden by rationalization.

In characteristic \(\ell\notin\{p,q\}\) the same index argument works: the necessary triangular ghost coefficients \(p^i q\) and \(q^j p\) are units. At \(\ell=p\), the reduction is more informative. The chart \(\Phi_p X_{q^j}\) reduces to \(X_{q^j}^p\). For \(i\ge1\), the element \(\Phi_q X_{p^i}\) has top independent variable \(X_{qp^i}\) with unit coefficient q. Eliminating these from a proposed intersection forces the intersection into \(k[G_q]\), by uniqueness of polynomial dependence on the top mixed variables. If the q-chart has depth at least two, the intersection is exactly \(k[G_q^p]\): differentiation with respect to \(X_q\) shows an intersecting \(J(G_q)\) must satisfy \(J'=0\), while \(G_q^p=X_1^{pq}+qX_q^p\) is present. Here \(k=\mathbb F_p\). If that chart has depth one the intersection is constants, by independence of \(X_q\). In particular **a depth-one first chart can acquire a nonconstant overlap under reduction**, even though its integral intersection was trivial. The \(q\)-residue case is symmetric. These assertions are intersections of the *images after reduction*, not reduction of the intersection by formal exactness.

## Repeated prime: the common index interval survives integrally

For the same p compare \(C_{p^a,p,n}\) and \(C_{p^b,p,m}\) with \(a\le b\). Their integral overlap is exactly the prefix of the later chart with indices in the common interval
\[
 [a,a+n-1]\cap[b,b+m-1].
\]
More explicitly it is \(\mathbb Z[\Phi_{p^b}X_{p^j}:0\le j<\min(m,\max(0,a+n-b))]\). Inclusion follows because applying \(\Phi_p\) to a p-typical coordinate uses only p-typical variables through the next index. Conversely in the later chart the highest generator is triangular over its highest ghost. Rational independence of the absent ghosts forces any intersecting integral polynomial to omit the absent generators, leaving the indicated prefix. Modulo p, however, the chart reduces to \(\mathbb F_p[X_{p^i}^{p^a}:i<n]\), so the intersection of the reductions is \(\mathbb F_p[X_{p^i}^{p^b}:i<\min(n,m)]\). Even disjoint integral index intervals can therefore have overlapping reduced charts.

## What this separates in the released proof

In the common graph \(Z=F(X,Y)\), the same rational argument applies after using the graph to eliminate the Z ghosts. The literal common functions are functions of only the shared X,Y ghosts (and their fixed F-value), not independent higher jets. The higher p- and q-typical rows can live in the common **ambient** integral graph, but they are not identical subrings of one chosen coordinate chart. The [fixed-prime shifted terminal presentation](roth-distinct-prime-shift-fixed-mixed-donor-and-weighted-bound.md) therefore genuinely differs from a would-be equality of terminal witnesses at two primes. The overlap computation also does not rule out a witness whose support is on a common head but whose membership proof uses higher generators; the [ordinary head recursion obstruction](../sources/project11-roth-powered-head-sector-vanishes-on-value-graph.md) concerns that restricted recursion, not all such support patterns.

The source-based lesson is to record the mixed divisor slots when gluing two comparisons, and not silently infer integral overlap from a reduced common read. No new terminal admissibility across primes or height bound for a global witness follows here.
