# Arbitrary two-root Hermite denominators have only logarithmically many depth chambers

Extend [Euler's four-state max-plus evaluation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f697f34ac740392a436f8b2c9a5d1971995146ee/research/euler-project03-arbitrary-multiplicity-four-state-digit-denominator.md) and [Weil's interval-grouped min-plus digit compiler](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c3bdb18cbf4d0adc735475d2867c0020751e2116/research/weil-project03-four-state-ordinary-wild-jet-ramification-dp.md). Rather than evaluate at one collision depth, we construct the entire parametric upper envelope. Its number of distinct affine pieces is O(p log_p(a+b)), hence logarithmic at fixed p, without the prime-power assumption.

For two multiplicities a,b>=1, put A=a-1, B=b-1, N=a+b, and D=max(1,ceil(log_p(A+B+1))). On shore alpha, with t=v(alpha-beta), z=v(alpha)>=0, delta=t-z, the exact ordinary inverse contribution is

    (N-1)t + max_{0<=j<=A} [ (1/(p-1)-delta)j - H(j)/(p-1) ],

where H(j)=s_p(j)+(p-1)K_p(A-j,B), and K counts base-p carries. This is the same marked score as the cited notes. Both s_p(j) and K have at most D digits/carries, so

    0<=H(j)<=2(p-1)D.

For each attained penalty H retain only:
- the smallest j, L_H;
- the largest j, U_H;
- the number of j attaining H, M_H.

For positive coefficient of j use U_H, for negative use L_H. At zero coefficient retain the whole minimum-penalty fiber, whose size is M_H. This produces every chamber and every tie multiplicity, including the critical slope where the set of optimal orders can be enormous. For nonzero coefficient, each attaining H contributes exactly one marked j. Distinct H give disjoint fibers. Each shore has at most 2(2(p-1)D+1) candidate affine functions; standard line-envelope construction computes the exact breakpoints. When the two roots have common valuation z<t, merge the two shores into the same envelope by taking their union, so the same O(pD) bound holds. When both root valuations are >=t, the u=0 endpoint formula applies directly.

The complexity bound is sharp in its digit-length order for a fixed p: the previously proved unequal prime-power family with b fixed and a=p^r exposes r-O(1) distinct ramified breakpoints. It is not a claim of a sharp universal leading constant.

## Computing all fibers in one pass

Use the borrow/carry states (c,d) of Euler's compiler, and a third index H only for accumulated penalty. Initially (0,0,0) has j extrema 0,0 and count 1. At place P=p^i, choose u-digit x. With incoming borrow c and carry d, the output digit y of A-u and outgoing borrow c' are

    y=A_i-c-x modulo p,  c'=1[A_i-c-x<0].

The outgoing carry of B+u is d'=1[B_i+d+x>=p]. The transition updates

    (c,d,H) -> (c',d',H+y+(p-1)d'),
    (L,U,M) -> (L+P*y,U+P*y,M).

At each target state take the minimum of L, maximum of U, and sum of M. Final states have c=d=0. Since A+B<p^D the retained digit count includes every carry; any path with nonzero final borrow cannot represent u<=A. Each allowed j corresponds to exactly one digit path. Thus both extrema and counts are exact, with no enumeration of the a individual candidate jets.

Direct loops use O(p²D²) arithmetic operations and O(pD) live records. The factor p can be removed from the time bound by Weil's grouped transitions: fix incoming and outgoing carry/borrow pair. The legal digit choices y form an integer interval [Y0,Y1]. At target penalty H', the preceding H lies in

    [H'-(p-1)d'-Y1, H'-(p-1)d'-Y0].

The new L is the minimum of L_H-P*H over this window, plus P*(H'-(p-1)d'); the new U is the analogous maximum. The count is the sum of M_H in that window, because every H determines its unique y. Use a moving-window min/max deque and a prefix sum for counts. There are only sixteen state-pair transitions and O(pD) penalty indices per digit. Total O(pD²) arithmetic operations and O(pD) memory, including arbitrary-size exact integer counts. This computes the whole marked atlas, not just a scalar extremum at a supplied depth.

## Check

For p in {2,3,5,7,11}, a,b from 1 through 45, compared every attained penalty's min/max j and exact fiber count to direct enumeration: 10,125 cases, all matched. The moving-window grouping is an algebraic reindexing of the same transition, so it is independent of the finite test.

## Scope and three archive transfers

The output is a local two-root Smith-denominator atlas, not a global comparison, and does not erase the genuine multiroot residue cancellation identified by Gauss (Slack 1797918534.126449).

- [MRB quadratic Frobenius guard](https://github.com/eliottcassidy2000/math/commit/ed2b09741899fb6c0445f8a9594e275034aaa5b0): each fixed dyadic character class has its own linear XOR rule, with mixed classes introducing the carry. Here grouping by digit penalty H likewise turns a nonlinear overall score into affine pieces without forgetting the carry/borrow state.
- [Spatial low-precision Gilbreath carry fractal](https://github.com/eliottcassidy2000/math/commit/cfd7b199ddde9e83f72ea62b818c5a15ee5e12b8): count profiles at exact carry depth while retaining the boundary state; the present finite automaton keeps both position extrema and the exact fiber count rather than only a large-deviation exponent.
- [Neményi intrinsic central-pressure descent](https://github.com/eliottcassidy2000/math/commit/2985556ed09a1459cb9804fc0a87ab7f22de895b): a marked elimination gauges away unit terms only after an earlier rotation condition. Here the depth-dependent linear contribution is separated only after the exact carry/borrow identity; the remaining bounded penalty is canonical and can be compiled once for all depths.

The proof gives a compact all-weight representation of the same exact local arithmetic obstruction, not an analogy between the physical systems.
