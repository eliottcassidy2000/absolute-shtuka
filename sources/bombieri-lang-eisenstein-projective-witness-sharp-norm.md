# Exact projective norm budget for the marked Eisenstein packet

In [the integer chart](https://github.com/eliottcassidy2000/absolute-shtuka/blob/dddd21359b3d6161554d87d17db2627084d41355/sources/bombieri-lang-eisenstein-marked-height-subspace-bound.md), fix the branches \(\pi_7=2-\omega,\ \pi_{349}=20+3\omega\), where \(\omega^2+\omega+1=0\). Put \(\Delta=\pi_7^N\pi_{349}^M,\ Q=7^N349^M\), with both depths positive. For a projective rational coordinate \(C/D\) with coprime integers, use the *same* marked conditions
\[
\Delta\mid 3C+D-D\omega.
\]
This does not change the integer donor gate; it compares its selected affine chart \(D=1\) to the projective realization of the same congruence.

**Sharp budget.** The smallest positive value of \(9C^2+9CD+3D^2\) for a projective witness is \(3Q\), attained by exactly six ordered integer pairs (three up to simultaneous sign). Each attaining pair has \(D\ne0\) and \(\gcd(D,Q)=1\). Thus the projective max-coordinate height is of order \(\sqrt Q\), whereas the integral \(D=1\) result eventually exceeds every fixed power \(Q^{1-\epsilon}\).

Indeed the map \((C,D)\mapsto 3C+D(1-\omega)\) identifies \(\mathbb Z^2\) with the ideal \((1-\omega)\). For \(X+Y\omega\) this is the condition \(X+Y=0\bmod3\), and the two generator matrices have index three. Since \(\Delta\) is prime to \(1-\omega\), the lattice cut out by both constraints is the principal ideal \((1-\omega)\Delta\). Its smallest nonzero norm is the norm \(3Q\) of this generator times the smallest nonzero Eisenstein norm, 1. Norm 1 occurs for exactly the six units. No such element can be divisible by a rational prime: at 3 its ramified valuation is exactly one, and over 7 or 349 only the marked factor is present. So the six integer pairs are primitive. If \(D\) vanished modulo a prime dividing \(Q\), the marked congruence would force \(C\) to vanish too, which is impossible. Finally \(3Q\) is not a rational integer square, so \(D=0\) is impossible at equality. The positive definite quadratic form also bounds the max-coordinate height above and below by absolute constants times \(\sqrt Q\).

**Named coordinates.** Write \(\Delta=A+B\omega\). Up to sign the three pairs are
\[
 (B,A-2B),\quad (A-B,B-2A),\quad (-A,A+B).
\]
They come from multiplying \((1-\omega)\Delta\) by \(1,\omega,\omega^2\). The exact Euclidean lattice shape never changes: higher precision rotates and scales the same hexagonal lattice. The distinguished horizontal slice \(D=1\) is what makes the rational witness budget and the integer donor budget differ. This is a sharp local height calculation, not an effective global height estimate.
