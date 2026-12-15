# The binomial Roth boundary has a Euclidean Smith spectrum

[Gauss's first discounted graph](https://github.com/eliottcassidy2000/math/blob/605c974487b1d9083f288b23bc402831c6ab1dd9/research/roth_first_higher_witt_graph_exact_vertical_torsion_20261215.md) identifies the sharp last vertical layer and the total length. The [projective slope profile](roth-carry-projective-chart-full-local-smith-and-conductor.md) treats a different localization, where one axis is already inverted. Here compute **all** vertical Smith exponents in the binomial graph on that axis, which keeps the torsion the chart with y inverted would discard.

Let the form be \(X^d-cY^d\) at a prime \(p>d\), \(d\ge2\), \(p\nmid c\). Use the discounted leading graph equations \(F=G=0\) with Witt tails \(U,V\). Denote \(m=p(d-1)\), let \(s\) be the positive residue of \(-p\bmod d\), and complete along y with coefficient field \(K=\mathbb F_p(U,V)\). In \(R=K[[y]][x]/(x^d-cy^d)\), the carry part of G restricts to a scalar multiple of \(y^{pd}\): every term of the binomial carry has x-exponent a multiple of d, so reduce it using the same relation. The derivative term in x is a nonzero scalar times \(U\, y^{m-s}x^s\), since \(p(d-1)\equiv s\bmod d\). The derivative term in y is a nonzero scalar times \(V y^m\). Hence multiplication by G is a unit multiple of
\[
 y^{m-s}\text{ times multiplication by }x^s-\beta(y)y^s,
\]
where \(\beta(0)\) is a nonzero scalar times \(V/U\). Thus its residual normalized polynomials \(t^d-c,\ t^s-\beta(0)\) share no root over the algebraic closure of \(K\).

## Exact recursion

Over a DVR \(K[[y]]\) more generally let \(A(y),B(y)\) be units with \(t^D-A(0)\) and \(t^S-B(0)\) coprime, \(0<S<D\). Write \(\mathcal E(D,S)\) for the Smith exponents of multiplication by \(x^S-B(y)y^S\) on the rank-D algebra \(x^D-A(y)y^D=0\). Here is a coefficient-independent formula under this coprimality condition. Write \(D=qS+r\).
* If \(r=0\): \(D-S\) zeros and \(S\) copies of \(D\).
* If \(r>0\): \(D-S\) zeros, and add \(D-r\) to each exponent in \(\mathcal E(S,r)\).

Indeed the cokernel is the quotient by both monic relations. First use the degree-S relation as a basis relation. The degree-D relation reduces to \(y^{D-r}B(y)^q\big(x^r-A(y)B(y)^{-q}y^r\big)\). For r>0 this is the recursively smaller multiplication presentation on a rank-S algebra; add the valuation of the common factor \(y^{D-r}\). Reducing the normalized equations modulo y preserves the no-common-root test at each Euclidean substitution. At r=0 that test makes the terminal constant a unit after removing \(y^D\). Finally pad with \(D-S\) zero exponents to recover the original D-column presentation. All steps are cokernel identifications, not an assignment of a new lattice at each precision.

The vertical graph exponents are precisely \(m-s+\mathcal E(d,s)\). They depend on p mod d through the entire Euclidean remainder sequence. Their sum is \(dm\) (the recursion has sum \(DS\)); their greatest member is \(m+d-1\), because \(\gcd(p,d)=1\) and iterating the maximum in the recursion gives \(D+S-\gcd(D,S)\). For \(d=5\), the primes with \(s=1\) give \((m-1,m-1,m-1,m-1,m+4)\); those with \(s=2\) give \((m-2,m-2,m-2,m+2,m+4)\). Thus the same last layer and total length conceal different distributions. At \(d=3\), the two nonzero residue classes of p modulo 3 give \((m-2,m,m+2)\) and \((m-1,m-1,m+2)\).

This result is generic along the marked boundary (we take the independent tail variables in the coefficient field). Specializing \(V/U\) to a root-collision value breaks the coprimality test and can change the profile. No conclusion about a named annihilated class lifting through both original Roth row tests is implied. Compare the [Witt two-fiber criterion](https://github.com/eliottcassidy2000/math/blob/bffa35cedf6642089dc587391198da4392948a47/research/witt_fiber_affine_returns_exact_mixed_newton_code_criterion_20261215.md): an affine return can preserve complete layers on the unit chart while the boundary keeps its own asymmetric Euclidean precision costs.
