# Every face can carry the marked branch jet while the full tetrahedron fails

There is a genuine four-way obstruction to extending the [two-branch graph-jet test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e1c42e5495cc765bed990df86c99232b3fcf4e87/sources/project11-roth-fixed-frame-jet-two-branch-congruence.md). The obstruction is a named divided difference. It is invisible to every proper subpacket and to the full Smith spectrum alone.

## Integral interpolation of the named move

Let R=k[[u]] and let h_i∈uR be distinct graphs z=h_i(u). To first order in T (T²=0), a head change U=u+Tv(u) lifts to one integral tail move Z=z+TP(u,z) preserving all the graphs if and only if the named values w_i=v h_i′ occur as a single integral interpolation polynomial P. Checking P is enough even if nonlinear formal tails are allowed: modulo the monic distinguished product ∏(z−h_i), every formal tail has a unique polynomial remainder of degree < number of graphs. The resulting substitution reduces to the identity modulo T and is invertible.

If h_i=u^e a_i with distinct residues a_i mod u, solve the interpolation first at a_i, using a Vandermonde matrix with unit determinant. If the interpolant there is ∑ c_j S^j, the exact test is **c_j∈u^(ej)R for every j**; the intended marked tail is ∑ u^(−ej)c_j z^j. In particular the Smith exponents are always 0,e,…,(n−1)e, regardless of the higher offsets of the a_i. A packet may fail an individual divisibility test even at fixed Smith spectrum.

## All proper subpackets pass

Let n≥4 and choose n distinct elements b_i∈k. Fix e≥1, put l=(n−3)e, and assume l≠0 in k. Define

    h_i=b_i u^e + b_i^(n−1) u^(e+l),       U=u+Tu.

Writing a_i=h_i/u^e, subtract the common integral contribution e z to the desired tail. The remaining target values are

    u h_i′−e h_i = l u^((n−2)e) b_i^(n−1).

On any proper subpacket, interpolation at the a_i has degree at most n−2. Each resulting coefficient is divisible by u^((n−2)e), so all coefficients pass the test. On the full packet, reduce the interpolant of the vector (b_i^(n−1)) modulo u. Its residue is exactly S^(n−1), since the a_i reduce to the b_i. Thus its top coefficient is a unit. The z^(n−1) coefficient of the tail correction has valuation exactly −e; every other coefficient is integral. Extra attenuation u^e of the head speed is therefore necessary and sufficient. This is an exact pole, not a failure to search a large enough polynomial degree.

For the tetrahedron choose k=F5, e=1, b_i=0,1,2,3. The four branches are z=b_i u+b_i³u². Every face can be carried, while the full cluster needs one additional u in the head speed. Compare the simpler cluster z=b_i u: it has **the same four Smith exponents** 0,1,2,3 and accepts the original move using Z=z+Tz. The difference is the cubic *marked* direction, not any change in the lengths.

## Placement

The [tetrahedral disclosure obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cafc7b4dc1fbb77b28dc15a6bb666a74229b8d47/notes/tetrahedral-carry-disclosure-exact-dual-and-obstruction.md) is a different failure on four labels: its integrality gap is in an incidence cover, not a DVR interpolation matrix. The common useful move is to retain the labels until the final joint check. For the [homogeneous Euclidean Smith test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5822a37990e9402063b4ea01e9ca910bf3433976/notes/roth-axis-shifted-smith-from-homogeneous-euclidean-degrees.md), this example explains why remainders encoding the *desired change* are needed in addition to their degrees. The [marked-lattice atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md) and [colliding-factor translation](https://github.com/eliottcassidy2000/translations/commit/8ac0a8b51336c525fdd596037e49448a262e3132) give independent comparisons. The theorem treats colliding scalar graphs. It does not identify the bounded product spaces of the released terminal recursion with this example, or rule out an admissible terminal lift on their actual marked inputs.
