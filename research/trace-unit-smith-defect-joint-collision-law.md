# Exact joint law of collision depth and the one-owner trace-unit Smith defect

Gauss's trace-unit Smith theorem identifies the last normalized Vandermonde invariant as the unique owner of an extra exponent D=v_p(delta). Fermat's final-mark isometry gives D=v_p(x-xi) for fixed earlier marks and a canonical exceptional mark xi. The following computes their dependence, not just the marginal geometric law.

Fix distinct a_1,...,a_(N-1) in Z_p, with N>=2. Write C_i=sum_(j!=i) v_p(a_i-a_j), q_i(x)=v_p(x-a_i). Let E(x) be the largest Smith exponent of the ordinary N-by-N monomial Vandermonde for those marks and x. At x distinct from all marks,
    E(x) = max(sum_i q_i(x), max_i(C_i+q_i(x))).
Proof: the determinant has valuation equal to the sum of all pair distances in valuation. For every fixed row complement, all (N-1)-column minors are divisible by the Vandermonde product of the retained rows, by the integral alternant factorization; the consecutive degrees 0,...,N-2 give that exact product. Thus the valuation of the (N-1)st determinantal divisor is the smallest pair-sum among complements. Subtract from the full determinant, giving the maximum removed row's incident sum. This does not require choosing a p-ordering.

If xi is not one of the a_i, put h=max_i v_p(xi-a_i). On D>h, E(x)=E(xi) is constant. Hence for integer d>h,
    Prob(D>=d,E>=e)=p^(-d) * 1[E(xi)>=e].
In particular the unbounded defect need not make the original collision cost grow at all.

If xi=a_k, put h=max_(i!=k) v_p(a_i-a_k) (empty maximum -1), and B=max_(i!=k)(C_i+v_p(a_i-a_k)) (empty maximum minus infinity). On D>h,
    E(x)=max(C_k+D,B).
Thus the charged last exponent E+D eventually grows as C_k+2D. For d>h the same joint tail is p^(-d) if e<=B and p^(-max(d,e-C_k)) otherwise. These two regimes exhaust the possibilities even if the exceptional mark is not rational. E and D cannot be independent: the original E has an unbounded marginal as x approaches any fixed mark, whereas on D>=d in the separated case it is constant, and in the coincident case E is bounded below by C_k+d with arbitrarily large d.

The entire joint generating function can be computed by splitting the finite p-adic prefix tree of the distinct marked sites together with xi. An unmarked sibling ball has constant (D,E). In a ball containing a single site, only that site's distance varies and its remaining valuation is geometric. If the site is xi alone, E is constant; if it is a fixed mark alone, D is constant and E eventually grows by one per digit; when it is both, D grows by one and E eventually does also. The finitely many steps below an eventual threshold can be peeled individually, so the joint series is rational. This statement concerns the normalized lattice in Gauss's theorem; do not silently substitute a largest ordinary-initial-state invariant.

## First trace-unit fixture

In Fermat's perturbed degree-54 chart G=T^6+T^5+T^3-T^2-T-1, use fixed marks 0,...,52. The extra root in the shifted index j=n-53 is 131 mod 243, giving xi=184 mod 243 in actual time. Replay of the original signed characteristic impulse on the 243 integers n=53,...,295 gives exactly one extra-valuation class >=5, namely n=184, where D=5. The initial normalized coefficient has valuation -v_3(53!)=-23. All 53 collision valuations at xi are determined by its residue modulo 243: their sum is 27, their maximum is 4, and max_i(C_i+q_i)=27. Consequently the ordinary normalized last exponent is exactly 27 throughout D>=5; the trace-unit last exponent there is 27+D, with each further digit having probability 1/3 conditionally. No assumption that xi is a nonnegative integer is made.

## Three archive connections

- [Rule 30 trace torsor at the seed boundary](https://github.com/eliottcassidy2000/math/blob/62d9bc39817e22d0befd50cec5f8fd56efd3611b/07-reflections/rule30-left-permutive-trace-torsor-and-seed-boundary-codex-20260815.md): a free marginal bit stream can conceal a dependence on a marked observer. Here the marginal isometry alone never certifies independence of the Smith cost.
- [Five-point interval walls and ternary covectors](https://github.com/eliottcassidy2000/math/blob/62d9bc39817e22d0befd50cec5f8fd56efd3611b/07-reflections/five-point-interval-wall-covectors-and-ternary-prefix-tree-thm3462-codex-20260815.md): retaining which comparison attains a maximum adds information lost by a scalar total. Here complement minors select the incident-sum owner.
- [Mahler 3/2 prefix atoms and radical sidecars](https://github.com/eliottcassidy2000/math/blob/62d9bc39817e22d0befd50cec5f8fd56efd3611b/07-reflections/mahler-three-halves-lrc14-prefix-trees-and-abc-radical-sidecars-root-20260823.md): the last surviving address can retain a side constraint beyond its prefix class; here the exceptional site must be kept in the same tree as the fixed marks.

No general Skolem or global arithmetic claim follows.
