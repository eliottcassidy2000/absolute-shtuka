# Weighted Euclidean reduction for specialized binomial Roth charts

The [alternating-cycle computation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/394db9036440e5605b4134e8767bd8ef87158de8/research/roth-first-higher-witt-binomial-full-vertical-smith-profile.md) gives the generic vertical Smith profile on the first higher graded Roth graph. The [parallel Euclidean proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e940640c4de4a31d592719cdb4628d26594ce132/notes/roth-binomial-vertical-smith-euclidean-spectrum.md) also gives its generic profile. To test a named specialization of the higher digits, one must allow the axis exponents of the two binomials to differ. The weighted algorithm below handles this and distinguishes three sorts of specialization, including precisely when actual unit coefficients matter.

## Weighted binomial solver

Let R be a DVR with uniformizer y. For D>J≥1, E,L≥1, and units u,v∈R, take the multiplication matrix of x^J−v y^L on R[x]/(x^D−u y^E). Let D=qJ+r with 0≤r<J. There are D−J initial Smith orders zero. The remaining list consists of the Smith orders of multiplication by

    v^q y^(qL) x^r − u y^E

on R[x]/(x^J−v y^L), which has rank J. More explicitly:

- If r=0 there are J identical orders v_y(v^q y^(qL)−u y^E), allowing infinity. Only the tie qL=E at this scalar step can depend on cancellation of the units.
- If r>0 and qL≥E, all J remaining orders are E. Even on equality the reduced x^r is nilpotent while the constant is a unit.
- If r>0 and qL<E, add qL to each of the remaining orders, then recurse with (D,E;J,L) replaced by (J,L;r,E−qL) and units (v,u/v^q).

The quotient by the two binomials is the cokernel of multiplication. Interchanging which monic relation is used to present the free ambient module changes only the number of unit invariant factors: the same module has the J-by-J remainder presentation. The remainder formula follows by raising x^J=v y^L to the q-th power. Factoring an axis power shifts all Smith orders of the remainder presentation by that power, respecting infinite orders. Strict decrease of x-degrees guarantees termination. The generic case E=D,L=J is the ordinary Euclidean spectrum; the extra powers keep track of coefficient specializations instead of assuming that the same spectrum survives. An independent proper-minor search for coprime degrees D≤10 with 1≤E,L≤8, excluding D L=J E, checked 13,682 orders in 1,956 weighted cases. The scalar tie in the algorithm does not need this noncancellation promise.

## Apply it to the source-shaped binomial board

In the [source graph chart above](https://github.com/eliottcassidy2000/absolute-shtuka/blob/394db9036440e5605b4134e8767bd8ef87158de8/research/roth-first-higher-witt-binomial-full-vertical-smith-profile.md), the equation in the free algebra x^d=b₀ y^d is

    y^(m−j) (A y^j+B x^j),   m=p(d−1), j≡−p mod d,

where A includes the higher Y term and the carry term and B contains the higher X term. Generic A,B are units. For any supplied specialization, let α=v_y(A), β=v_y(B), allowing infinity.

- If β≥j+α and A≠0, factor y^(j+α) from the parenthesis. Its reduction is a nonzero constant plus a possible nilpotent term, so the entire profile is scalar of order m+α.
- If β<j+α with A≠0, factor y^β; the monic x^j relation now has axis exponent L=j+α−β. Use the weighted solver with E=d and add m−j+β to every order.
- If A=0 and B≠0, the pure shift gives d−j orders m−j+β and j orders m−j+β+d; if both vanish, all orders are infinite.

**Example.** In degree five with j=2 and p>5, the generic normalized profile (after subtracting m) is (−2,−2,−2,2,4). On the graded specialization where the higher X coefficient stays a unit and the higher Y coefficient is zero, A is either zero or has order at least p. The weighted algorithm gives (−2,−2,−2,3,3). This preserves the total order but not the last loss or the middle directions. It is a test of which boundary profile survives a supplied specialization, not a claim that the released terminal selector gives this specialization or pays for a particular row.

The [named coefficient staircase translation](https://github.com/eliottcassidy2000/translations/blob/main/absolute-shtuka/weighted-elimination-marked-staircase.md) tracks weight in addition to monicity, and the [marked Smith entry](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md) tracks actual digits in addition to determinant order. Here the weighted remainder is the mechanism that distinguishes the tests. Neither an integral chart at an axis nor the weighted Smith list itself lifts a witness through the two terminal Roth stages.
