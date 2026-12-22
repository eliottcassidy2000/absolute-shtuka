# A rational nearest-neighbor walk compiler for positive-spectrum CRT recurrences

This joins Gauss's walk realization, [Riemann's strongly connected block rigidity](https://github.com/eliottcassidy2000/absolute-shtuka/blob/567216c9d7157e831d6b57faf89d7b07b89fa1f1/research/riemann-project03-positive-skolem-impulse-scc-rigidity-tournament-nogo.md), and the [positive Chebyshev residue lift](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3c379a44e0f454df8a3974f7ec026d01e0c97a54/research/positive-chebyshev-lift-period-one-recurrences.md). The earlier diagonal-loop realization has algebraic weights; every block can instead be made rational and strongly connected with only nearest-neighbor edges. The actual recurrence coefficients and the local arithmetic chart do not change.

## Construction

Let F be monic rational of degree R with distinct positive real roots alpha_j. Give polynomials the inner product <f,g>=sum_j f(alpha_j)g(alpha_j). Its Gram matrices through degree R-1 are positive definite (a polynomial of smaller degree cannot vanish at all R roots). All entries are rational by Newton identities; hence the monic orthogonal polynomials p_0,...,p_(R-1) have rational coefficients. Write p_R=F. For i=0,...,R-1,
    xp_i = p_(i+1) + a_i p_i + b_i p_(i-1),
    a_i = <xp_i,p_i>/<p_i,p_i> > 0,
    b_i = <p_i,p_i>/<p_(i-1),p_(i-1)> > 0 (i>0).
The lower components below p_(i-1) vanish because multiplication by x is self-adjoint and raises degree by one. For the final row the same proof applies since p_R vanishes on the support. Thus the tridiagonal matrix J with diagonal a_i, unit superdiagonal, and subdiagonal b_i is nonnegative rational and strongly connected. The leading continuants are p_i, so det(TI-J)=F(T).

The first-to-last resolvent equals 1/F(T): the adjugate minor is triangular with the unit superdiagonal. Chain m blocks by one unit forward edge from the last vertex to the next first. Edge weights read row-to-column. The endpoint entry of (I-zA)^(-1) then equals
    z^(mR-1)/(z^R F(1/z))^m.
It is exactly the minimal impulse with no alternate coefficient budget; for integral F all terms are integral even where individual walk weights are only rational. There are m strongly connected components, N-1 forward edges, m(R-1) backward nearest-neighbor edges, and N positive loops. In the irreducible case this supplies Riemann's forced component size using no longer return arcs.

## Canonical equal-mass read and its integrality obstruction

The first-vertex return resolvent is (F'(T)/R)/F(T). Indeed the constant polynomial 1 represents the first coordinate, and the coefficient projection onto it is integration against the uniform root measure. Equivalently the first diagonal entry is F'/RF and the trailing deleted characteristic polynomial is exactly F'/R. This also gives a root-free reconstruction: starting with monic F,F'/R, do the descending Euclidean continuant expansion. Polynomial division gives T-a_i and the normalized negative remainder gives b_(i+1) times the next monic denominator, uniquely. Positivity here comes from the Gram proof, not from arbitrary Euclidean division.

If F is integral but F'/R is not integral, **no integer-matrix realization of this precise determinant and first-vertex return resolvent** is possible, even without tridiagonal or nonnegativity restrictions. A principal deleted characteristic polynomial of an integer matrix must be integral. This does not rule out a different integer walk compiler for the same first-to-last impulse, which does not determine the diagonal resolvent.

## Exact fixture

Use the six positive roots of the previous note's F with low-to-high coefficients (5558527,-3140745,664143,-68123,3624,-96,1). The exact diagonal is (16, 259/16, 788617/50128, 729856847464/45644479621, 33807126400530372013/2032056060066862306, 2155432658755/139478677138), and the subdiagonal is (72, 9399/256, 349654488/9815689, 7865760518520372/212253925309969, 665321843920644405907371/19454301376166443871044). The first two positive diagonal reads already include 259/16, and the deleted polynomial has constant -3140745/6, so the canonical equal-mass chart cannot be integral. Nine blocks give the original order-54 recurrence. Verification by integral Newton sums and rational Gram division rebuilt F exactly. Another 135 positive-spectrum test polynomials of degrees 2 through 10 rebuilt exactly with all off-diagonals and loops positive.

## Fresh archived mechanisms

- [Odd-primary Toda parabolic continuant](https://github.com/eliottcassidy2000/math/blob/62d9bc39817e22d0befd50cec5f8fd56efd3611b/07-reflections/the-parabolic-point-is-where-a-continuant-becomes-a-congruence-deathstar-20260802.md): a unit off-diagonal exposes a cofactor not visible in the determinant; here the endpoint cofactor is 1.
- [S665 address-coordinate derivative repair](https://github.com/eliottcassidy2000/math/blob/62d9bc39817e22d0befd50cec5f8fd56efd3611b/07-reflections/address-coordinate-derivative-repair-s665.md): a determinant alone hides the resolvent address. Matching the first-vertex address adds F'/R and detects the integer obstruction.
- [June zeta-six triangular-lattice line](https://github.com/eliottcassidy2000/math/blob/62d9bc39817e22d0befd50cec5f8fd56efd3611b/07-reflections/the-cyclic-kershner-attack-the-zeta6-line-is-the-triangular-tiling-tridiagonalized-opus-20260630.md): projection to one line retains a marked gap. Here the degree ladder retains only neighboring couplings, but the orthogonality measure controls precisely what the line remembers. This is a structural analogy, not an implication about the cyclic covering problem.

This is a realization theorem for a concrete positive-spectrum family, not a general Skolem theorem or an absolute shtuka.
