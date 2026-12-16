# Project 04: recover the hidden index through bad reduction

The [full index test in residue characteristic](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3fa69a9c44e1f8f0d9d022ea263d13cf8f0209cc/sources/project04-sharp-positive-characteristic-full-hidden-index.md) and the [valuation coordinate restriction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ebba397f07c378101f63e4e48cb660282d911c1e/sources/heraclitus_project04_valuation_coordinate_finite_degree_and_jet_restriction.md) leave distinct problems: identification inside the residue field, and identifying the generic index when reduction actually merges different roots. One sufficiently deep coefficient jet at one separating characteristic-zero fiber solves the latter, with a certificate that does not need a discriminant bound on competing lifts.

## Root-count certificate

Work over a discretely valued field K with normalized v, uniformizer pi, and algebraic closure with an extended valuation (take K complete, or work at the chosen completion). Let F be a monic integral polynomial of degree d, observed modulo pi^N. For any integral algebraic center a and positive rational r, let

    V_F(a,r) = min_j (v([Z^j] F(a+Z)) + j*r)
             = sum over roots b, with repetitions, of min(r,v(a-b)).

After scaling Z by an element of valuation r, the first expression is just the coefficient minimum. Its multiplicativity follows by dividing out the minimum and multiplying the two nonzero residue polynomials, giving the second expression. The smallest and largest indices attaining the minimum count respectively roots with v(a-b)>r and with v(a-b)>=r, by reducing each linear factor after scaling. Choose r off the finitely many boundary root distances if only one count is desired.

If V_F(a,r)<N, every coefficient of the translated/scaled perturbation from any other monic lift G is of valuation at least N, so both counts are unchanged. In particular, if G is a uniform h-th power of a squarefree monic polynomial, h divides every certified count. This is computable from *any* monic representative of the datum; integer mass, not a residue phase, is retained.

If F=Q^e with Q squarefree, define for each root a of Q

    s_a = max(0, max_{b != a} v(a-b)),
    delta_a = sum_{b != a} v(a-b) = v(Q'(a)).

For a linear Q both numbers are zero. For r>s_a the count in this ball is exactly e and V_F(a,r)=e*(delta_a+r). Consequently if

    N > e * min_a(delta_a+s_a),

the **largest** compatible hidden index is exactly e. Indeed the actual lift supplies e and all other compatible exponents divide e. One certified cluster is enough; competitors of smaller index can still exist. The gcd of all nonzero certified counts yields the same e once the displayed condition holds. In an implementation it suffices to factor a single arbitrary lift in a splitting extension, scan its root-centered distance rows, and compute the mass and cost between successive distances. Any certified nonempty ball can be recentered at a root of that lift inside it and remains the same ball; a radius avoiding its edge distances exists whenever the strict cost test succeeds.

A coarse coefficient-side height cutoff follows from integrality of the roots: delta_a+s_a <= 2*delta_a <= v(disc Q). If d>=2 and the squarefree part of an admissible input has discriminant valuation at most D, a uniform budget is N=floor(d/2)*D+1, since e<=d/2 when deg Q>=2 and linear Q needs only N=1. The numerical cutoff is only sufficient; one row of the marked collision matrix can cost much less than the aggregate discriminant.

## Sharp example and pencil transport

For p not dividing d and any integer A>=1, compare the pencils F(t,Y)=Y^d-p^A*t and G(t,Y)=Y^d. Their indices over Q(t) are 1 (Eisenstein at t) and d. They agree through p-adic precision A at **every integral t** and in every integral t-jet. At any p-adic unit t, roots of F have pairwise distance valuation A/d, because the d-th roots of unity have distinct residues. Thus the threshold is exactly A: at A+1 the cluster certificate at this one fiber forces hidden index 1; at A the two pencils themselves witness failure. Both pencils are characteristic-zero separable-observer realizable: for the second use the element zero in any separable extension of Q(t) of degree d. A prime dividing d is not needed for this failure.

For a monic separable geometric pencil P(t,Y)=Q(t,Y)^e in characteristic zero, choose an integral fiber where disc_Y(Q)(t) is nonzero, and work at that fiber with integral coefficients. A competitor of generic index h specializes to an h-th power there even if its own fiber ramifies: a monic factor over the rational function field has integral polynomial coefficients on the normal base provided that the original monic polynomial does. Thus an isolated mass e divides the ambiguity in exactly the useful direction: **h must divide e**, and maximizing recovers the generic index. No assumption of good reduction or separability of the competitor's specialized fiber is necessary. The strict finite-precision condition cannot be replaced by a bound on the number of integral fibers without any local coefficient precision.

## Meaning for the marked dictionary

Replace an anonymous discriminant sum by the symmetric matrix of pairwise collision depths (two triangular halves) and keep a row mark only when it isolates a cluster cheaply. As the radius crosses a matrix entry the count changes; integrating the count over the radius gives V_F for a root-centered row. This is a weighted extension of the tournament tiling idea, not an identification with an ordinary unweighted tournament. The coefficient jet certifies the mass without requiring that matrix from the true lift. In the comparable [ramified-Frobenius atlas](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/ramified-frobenius), the essential distinction is likewise between a preserved residue and a calibrated mark.

Pinned [M37722:w137853 and v758983](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M37722.lean#L13-L45) produce a positive base coordinate, not this separating jet. The result above is a local reconstruction theorem, not a statement that the original argument supplies the precision or a simultaneous global height bound.
