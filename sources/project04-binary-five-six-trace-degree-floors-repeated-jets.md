# Repeated local jets give degree floors for full binary trace obstruction

Starting from [the degree-nine Fano example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c806330be7bbe4f6fa7505ffb8b6545c376a1b6f/sources/project04-fano-three-trace-numerator-minimum-degree-nine.md) and the [four-coordinate incidence and leading-degree ledger](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1a21b16da49e500abc055702899fe23a8d350b68/sources/project04-binary-four-trace-numerator-degree-30-to-40.md), charge repeated irreducible factors in the projected polynomials, even though only a first-order residue direction was specified. The resulting analytic floors for five and six binary traces are **81** and **204**, respectively. These are lower bounds, not constructions attaining them.

Let B(T) be a primitive coordinate tuple in F_q[T]^d with maximum degree D. If every d-1 row bank introduces a false common factor, all projective directions of F_q^d must be realized by residues at distinct irreducible ground factors. Indeed a kernel direction L is missed only when all d-1 independent row evaluations vanish at one irreducible, so B modulo it is a nonzero scalar times L over the residue field. A given factor cannot realize two directions. Also the coordinate span V has dimension d: otherwise a basis of at most d-1 coordinates recovers the genuine gcd.

At an assigned irreducible f of degree t, reduction V -> F_q[T]/(f) has rank exactly 1, because its coefficient column is a scalar times the marked rational direction. The map modulo f^j adds at most t independent values per new digit. Its kernel therefore has dimension at least max(0,d-1-(j-1)t). For each nonzero projection in this kernel, the polynomial has at least j copies of f. Counting up to nonzero scalar, the total degree paid by all projections at this one f is at least
  C_(d,q)(t) = t sum_{i>=0} [max(0,d-1-it)]_q,
  [s]_q = (q^s-1)/(q-1).
This accounts only for the assigned irreducibles, so extra factors cannot reduce the lower bound. It does not assume that any of the projected polynomials is squarefree or that the second jet has rank t.

On the other side a basis with distinct increasing leading degrees n_1<...<n_d exists by elimination. Exactly q^{i-1} projective combinations have highest nonzero basis index i; their polynomial degree is n_i. Thus the same total degree is at most
  [d]_q D - sum_{i=1}^d q^(i-1)(d-i).
For q=2 the subtraction is 2^d-d-1. Combine this upper bound with the sum of C_(d,q)(deg f) over the assigned factors. To get a universal floor minimize this sum subject only to distinct irreducibles. Count degree-t monic irreducibles by (1/t) sum_{a|t} mu(a) q^(t/a).

## Explicit binary arithmetic

- d=3: the seven cheapest distinct irreducibles have total degree 18. The two linear factors add one extra degree each, for 56 total instead of 54. The upper bound 7D-4 gives D>=9, matching the known witness by an independent short proof.
- d=5: the 31 cheapest binary irreducibles use multiplicities (2,1,2,3,6,9,8) for degrees 1 through 7. Their total degree is 162. Relative to the first-order charge 15t, the surcharge at degrees (1,2,3) is (11,6,3) per factor, higher degrees contribute none. Total at least 15*162+34=2464. Because 31D-26>=2464, D>=81. The first-order ledger alone gives D>=80.
- d=6: the 63 cheapest use multiplicities (2,1,2,3,6,9,18,22) for degrees 1 through 8, with total degree 408. The surcharges at degrees (1,2,3,4) are (26,16,9,4) per factor. Total at least 31*408+98=12746, so 63D-57>=12746 and D>=204. The first-order ledger alone gives D>=202.

In each of these dimensions the actual charge t -> C_(d,2)(t) is increasing: the displayed low-degree surcharges give this directly, and thereafter it is (2^(d-1)-1)t. Thus choosing higher-degree irreducibles to eliminate repeat pricing cannot lower the total. The argument uses ground polynomial degree, not coefficient height or shtuka descent. The role of a low-degree irreducible is twofold: it is cheap for its first named direction, but has too few independent new digits to avoid further repeat incidences.
