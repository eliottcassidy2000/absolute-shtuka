# The three-row common pool has a 2/3 height exponent

Extends the
[two-row large-prime pool](https://github.com/eliottcassidy2000/math/blob/f46ce21afdbb506ddd7068fc09a0a4277e2deb0e/research/chowla_same_source_two_row_pool_large_prime_sharp_height_20261215.md)
and the [integral projection test](same-source-integral-witness-count-versus-pool-height.md).
This only asks for a generator at a specified finite prime bank, not
a global Bézout identity.

There are three named rank-one integral reads \(a_1y,a_2y,a_3y\).
At each of \(s\) selected primes, assume some coefficient is a unit.
A pool of height \(H\) uses \(v\in[-H,H]^3\cap\mathbb Z^3\) and
succeeds if \(a\cdot v\not\equiv0\) at every selected prime.

**Result.** When each selected prime exceeds \(6H^3\), the minimum
number of places that can defeat every candidate pool of height \(H\)
is \(\Theta(H^{3/2})\). Consequently the worst necessary pool height
is \(\Theta(s^{2/3})\) in the regime of sufficiently large marked primes.
The corresponding two-row power is \(s^{1/2}\). The constants here are
absolute, not sharp.

## From the finite-prime tests to rational planes

At one prime, all forbidden small vectors satisfy one nonzero linear
congruence. Three such vectors have determinant divisible by that prime.
Its absolute value is at most \(6H^3\), so it is zero. Thus the complete
set of forbidden small vectors at one prime lies in a rational plane
through the origin (including the lower-rank cases, by extension).
Conversely any specified list of rational planes with primitive integer
normals can be implemented at distinct specified primes, by choosing
the three \(a_i\) by CRT. A primitive normal cannot vanish completely
at any prime. It therefore suffices to cover the primitive directions
of the cube by rational planes; every nonzero integer vector has one
of these directions.

## The sharp order for covering the cube

**Upper bound.** For any \(v\) in the cube, among the dot products of
\(v\) with all coefficient triples in \(\{0,\ldots,K\}^3\) there are
only \(3HK+1\) possible integers. Choose \(K\) of order \(\sqrt H\)
large enough that \((K+1)^3>3HK+1\). A collision gives a nonzero normal
with max norm at most \(K\) perpendicular to \(v\). All primitive normals
of this size give \(O(H^{3/2})\) planes.

**Lower bound.** A plane with primitive normal \(n\) contains at most
\(O(1+H^2/\|n\|)\) primitive points of the cube. Its plane lattice has
covolume \(\|n\|\): a basis of the kernel of the primitive integral
linear form extends by a vector of value 1 to a full integer basis.
If the cube meets this lattice in only one line, there are at most two
primitive points. Otherwise apply Gauss reduction to its two shortest
independent scales. Both basis lengths are \(O(H)\), their angle has
sine bounded below, and counting lattice coordinates in the disk gives
\(O(H^2/\|n\|)\). For completeness: in a Gauss-reduced basis \(u,w\),
\(|u\cdot w|\le\|u\|^2/2\) and \(\|w\|\ge\|u\|\), so the perpendicular
projection gives \(O(H/\|w\|)\) possibilities for the second integer
coordinate, then \(O(H/\|u\|)\) for the first.

Choose one primitive normal up to sign for each of \(m\) distinct
planes. The \(i\)-th smallest length is at least \(c i^{1/3}\), since
only \(O(R^3)\) lattice vectors fit in a ball of radius \(R\).
Their total capacity is therefore \(O(m+H^2m^{2/3})\). The cube contains
\(\gg H^3\) primitive points: even just taking positive first two coordinates
coprime gives a positive density by the union bound over simultaneous
divisors, since \(\sum_{j\ge2}j^{-2}<1\).
It follows that \(m\gg H^{3/2}\).

This is a control on the price of replacing three named integer witnesses
by one pool while keeping all marked local comparisons. It needs the
large-prime regime; it supplies no Archimedean estimate for the released
paired-label gate or for the arithmetic S-unit shear.


## Addendum: all fixed ranks

The rational hyperplane covering number in rank \(r\ge2\) is
\(\Theta_r(H^{r/(r-1)})\), making the worst necessary coefficient height
\(\Theta_r(s^{(r-1)/r})\) when the marks are large enough. The
large-prime-to-rational-plane argument uses the determinant threshold
\(p>r^{r/2}H^r\). The upper bound now pigeonholes \((K+1)^r\) test
points against \(rHK+1\) possible dot products with \(K\asymp
H^{1/(r-1)}\). For the lower bound, the uniform capacity of one
hyperplane with primitive normal \(n\) is
\[
 O_r\left(H^{r-2}+\frac{H^{r-1}}{\|n\|}\right).
\]
If its short points span dimension at most \(r-2\), pack disjoint
balls of radius \(1/2\) in that lower-dimensional span, since distinct
integer points are unit separated. Otherwise choose \(r-1\) independent
short vectors. The sublattice they generate has a fundamental
parallelepiped of diameter \(O_r(H)\), so the *full* plane lattice has
covering radius \(O_r(H)\) as well. Equal-volume Voronoi cells around
short points then lie in an expanded ball of radius \(O_r(H)\);
their volume is \(\|n\|\), the plane covolume. This proves the inequality
without any assumption that the short vectors generate the entire lattice.

Ordering the distinct normals by length gives
\(\sum_{i\le m}\|n_i\|^{-1}=O_r(m^{1-1/r})\).
The total capacity is therefore
\(O_r(mH^{r-2}+H^{r-1}m^{1-1/r})\); to cover \(\gg H^r\) primitive
points one must have \(m\gg_r H^{r/(r-1)}\), as claimed. The two-row
totient count still gives the exact constant in that special case.
