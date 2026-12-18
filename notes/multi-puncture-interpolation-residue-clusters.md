# Multiple punctures: exact residue-cluster criterion and a staircase of obstructions

Let \(R\) be a DVR, \(\pi\) a uniformizer, \(A\) a set of \(n\) distinct elements of \(R\), and \(1\le t\le n\). Write \(L_t\subseteq R^A\) for the lattice of report vectors that admit an integral polynomial on every \(t\)-site chart. The charts must use the *same* assigned values. Restrictions show that all smaller charts then pass. \(L_n\) is the lattice of global integral polynomial reports. This generalizes the [one-puncture cyclic result](https://github.com/eliottcassidy2000/math/blob/f701d4dec37bb266ae91f44b38ab2e7ac75c93b3/research/absolute-shtuka-all-punctures-one-hidden-integral-mark.md).

1. **Arbitrary addresses.** \(L_t/L_n=0\) exactly when every residue class modulo \(\pi\) contains at most \(t\) marked sites.
2. **Equidistant clusters.** Suppose each residue cluster \(C\) of size \(m>t\) is equidistant, with \(v_\pi(a-b)=s_C\) for all distinct \(a,b\in C\). Then
\[
 L_t/L_n\ \cong\ \bigoplus_{C:\,|C|>t}\ \bigoplus_{j=1}^{|C|-t} R/(\pi^{s_Cj}).
\]
In particular the cost of clearing every report is governed by the largest \(s_C(|C|-t)\), not by the sum of all the exponents. In a single equidistant cluster each independent obstruction is explicitly realized by a scaled Newton word.

## Residue clusters split identically at every chart size

For each residue cluster \(C\) let \(P_C(X)=\prod_{a\in C}(X-a)\). Cross-cluster differences are units. Two distinct cluster polynomials generate the unit ideal over \(R\): the multiplication matrix in the first quotient has determinant, up to sign, equal to the resultant, a product of cross differences and therefore a unit. CRT glues the interpolation polynomials of separate clusters integrally, including on any subset of marks where the same argument applies.

Consequently the \(t\)-local lattice is the product, over clusters, of the \(\min(t,|C|)\)-local lattices in each cluster. Necessity follows by extending any within-cluster subset of that size to a \(t\)-chart; sufficiency follows by CRT on each \(t\)-chart. This proves the vanishing direction of (1).

For the converse choose a cluster of size \(m>t\) and a site \(a_*\) in it. On this cluster report the values of \(F(X)=(X-a_*)^t/\pi\); elsewhere report zero. The values are integral on the cluster. On any \(k\)-site subset \(S\) of the cluster with \(k\le t\), the numerator reduces modulo \(\pi\) to a multiple of \(P_S\bmod\pi=(X-\bar a_*)^k\). Monic division shows that its remainder has all coefficients divisible by \(\pi\), so the local report has an integral polynomial. On the whole cluster \(F\) is the unique polynomial of degree less than \(m\) with those reports and has a nonintegral leading coefficient. Hence no global integral polynomial exists. The obstruction here has order \(\pi\).

## Inside one equidistant cluster

Write \(a_i=a_*+\pi^s y_i\), so the \(y_i\) have pairwise unit differences. For an ordering of the \(y_i\), write the unique normalized report interpolant \(G(Y)\) in the Newton basis \(N_j(Y)=\prod_{i<j}(Y-y_i)\), with coefficients \(c_j\), \(0\le j<m\). These coefficients are integral for every integral report because the \(y\)-Vandermonde determinant is a unit. Conversion back to the \(X\) variable multiplies the \(j\)-th normalized Newton basis function by \(\pi^{-sj}\). The unscaled Newton basis is monic and unitriangular, so the full integral-report condition is exactly \(c_j\in\pi^{sj}R\) for all \(j\).

The \(t\)-chart condition is exactly
\[
 c_j\in \pi^{s\min(j,t-1)}R,\qquad 0\le j<m.
\]
For necessity, local integral interpolation implies that every normalized divided difference of order \(k\le t-1\) is in \(\pi^{sk}R\): after undoing the coordinate scale, it is the leading coefficient of the integral remainder for that \(k+1\)-site subset. In particular this handles the first \(t\) Newton coefficients. For higher orders apply the divided-difference recursion to arbitrary site subsets, starting at order \(t-1\). Each step subtracts two lower divided differences and divides by a unit difference of \(y\) sites. Thus all divided differences of order at least \(t-1\) remain in \(\pi^{s(t-1)}R\).

Conversely, for any \(k\le t-1\) the divided difference of \(G\) of order \(k\) on any selected chart kills the Newton terms of degree below \(k\). For all other terms the coefficient belongs to \(\pi^{sk}R\), and the divided difference of an integral polynomial in the \(y\) sites is integral because the differences are units. Convert back to \(X\), for which the \(k\)-th divided difference has scaling factor \(\pi^{-sk}\). All Newton coefficients of the selected chart are therefore integral in the \(X\) basis, proving sufficiency.

The quotient is now coordinatewise \(\pi^{s\min(j,t-1)}R/\pi^{sj}R\), giving (2). The Newton coordinates determine independent directions; the sum-of-exponents index and maximum-exponent clearing cost differ as in the [truncated Smith model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f49f655e82ede8207b17a0e8bde533a086ebbb98/notes/truncated-gluing-matrix-exact-smith-fiber.md), but here no freely chosen matrix lift is needed.

## Example and scope

Over \(\mathbb Z_5\), set the five addresses to \(0,25,50,75,100\); all triple charts are observed. The global obstruction is \(\mathbb Z/25\oplus\mathbb Z/625\). The report vectors of \(X(X-25)(X-50)/25\) and \(X(X-25)(X-50)(X-75)/625\) generate these summands. These examples pass every observed triple. They live in the actual root interpolation lattice, not a synthetic matrix fiber.

This is a local finite-chart statement; it neither builds global shtuka descent nor turns the local Frobenius tests into comparison arrows. For a valuation tournament, the monochromatic clusters give an exact calculus. For non-equidistant clusters the zero-obstruction criterion remains exact; finding their full higher-puncture Smith type is the next problem.
