# The first two carry layers of multilane radial Boolean reads

The [finite comparison by cyclic power blocks](https://github.com/eliottcassidy2000/absolute-shtuka/commit/0657c4c75bea8d4ea653f3cf9500cd575b484963) tracks prescribed slope directions on two lanes. For radial scalar reads on any number b of full field lanes, the start of the degree filtration has a closed count: it consists of lane-colored necklaces, then exactly two elementary configurations of cyclic carries. This is an ambient finite point result, not integral descent.

Put K=F_(2^n), n≥3. Consider functions K^b→F₂, pinned to zero at the origin, invariant under multiplying the input by any nonzero scalar in K and also under simultaneous squaring. Let h_D be the number of new binary dimensions at Boolean degree D. Let C2=binom(b,2), C3=binom(b,3). Then there are no dimensions below n, and

    h_n     = (1/n) Σ_{d|n} phi(d) b^(n/d)
    h_(n+1) = C3 b^(n−2)
    h_(n+2) = C3 C2 b^(n−3)
              + ((n−3)/2) C3² b^(n−4)
              + [n even] C3 b^(n/2−2)/2.

At n=3 omit the middle term in the last line. With two lanes there are no reads at n+1 or n+2, whereas already three lanes give (51,27,30) in the three successive layers over F₃₂.

## Binary degree and exact orbit count

Extend scalars temporarily to K. The functions X_i^(2^j), 0≤j<n, are a basis of the linear forms on each lane as a binary vector space (a nonzero linearized polynomial of degree below 2^n cannot vanish on all inputs). Distinct squarefree products of these new linear forms give the ordinary reduced K-point monomials. By dimension and the change of linear coordinates, the Boolean degree filtration is exactly their binary-mask-weight filtration.

Radiality retains precisely the monomials of total exponent divisible by 2^n−1, since scalar multiplication acts diagonally on the reduced basis. The pin removes the constant monomial. Squaring on the inputs rotates the n columns of lane masks. If a function is invariant for this rotation, being binary-valued is equivalent to having binary coefficients: pointwise squaring first squares its coefficients and then rotates its monomials, so pointwise equality enforces coefficientwise equality. There is consequently one binary dimension per rotation orbit of eligible colored column masks, even when the rotation order is even.

In column j let c_j count its selected lanes; total Boolean degree is the sum of c_j. A cyclic carry replaces two marks in one column by one in the next, preserving total exponent modulo 2^n−1. This decreases the mark count by one and never eliminates the last mark. Carry until every column has at most one mark: the only possible nonzero residue-zero state is then all ones. Thus weight n has exactly one color per column and ordinary necklace counting gives h_n. At weight n+1 there is one reverse carry: it replaces an adjacent 1,1 by 3,0. Its marked triple fixes the rotation position. At weight n+2 there are either two disjoint 3,0 pairs, or the adjacent pattern 3,2,0. To see exhaustiveness, after making the first reverse carry, the second cannot use the same start (its successor is now zero); the neighboring starts both give 3,2,0, and all other starts are disjoint. A contiguous pattern has trivial stabilizer. Two disjoint starts occur in n(n−3)/2 unordered placements, and a nonidentity rotation fixes such a pattern only for antipodal starts at even n. Its fixed colored patterns give exactly the last half-turn term. This also explains why the first extra dimensions require three lanes.

An independent reduced-monomial test enumerated column occupancies on each divisor-period and kept only residue-zero weights, then applied Burnside. It agreed at n=3,5,7,9 with b=2–5 for all three layers, and at n=4,6,8 with b=3–5 for the second-carry layer. For example n=4,b=3 gives 10 second-carry orbits rather than the nine obtained by ignoring the half-turn.

## Source boundary

The original [Project 11 point evaluator and Witt substitution, M36453 lines 62–89](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M36453.lean#L62-L89) supply the named depth-one point lane and its translation. The cyclic carries above belong to the separately imposed radial and Frobenius symmetries on point-polynomial exponents. They do not lift Witt digits or certify the missing geometric gluing. The [reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/f43740422600d2ee86e973ff98fc44bd437d142e) remained unchanged at the source check.