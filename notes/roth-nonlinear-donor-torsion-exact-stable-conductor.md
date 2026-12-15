# Nonlinear first-Witt donor torsion has an exact stable conductor

The [donor-linear computation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a418e16ad159559bafcc5ff7062c9fa5ee832e4c/notes/roth-donor-linear-torsion-exact-jacobian-annihilator.md) gives the Jacobian ideal (F_x^p,F_y^p) for clearing all linear directions in the first graded graph. Higher donor degrees behave differently. One monic relation of donor degree d already forces the full conductor budget, and that same budget clears *every* later donor degree. This is a calculation in the donor-graded graph, not a construction of the actual terminal Roth polynomial.

Let k have characteristic p>d≥2 and let F be homogeneous squarefree of degree d with F(1,0)F(0,1) nonzero. In S=k[x,y]/(F) put A=F_x^p, B=F_y^p, m=p(d−1). Consider the homogeneous donor-degree n part T_n of the y-torsion of S[u,v]/(Au+Bv). In the first Witt graph the two terms are the marked highest donor-degree part of the graph equation from [the first-carry chart](https://github.com/eliottcassidy2000/absolute-shtuka/blob/66e5699b2e712e219ed5b5f0eb6b2b172736ec69/sources/project11-roth-first-witt-carry-exact-inseparable-lane.md). Omitting donor-free terms here is a grading operation, not evaluation at chosen numeric donors.

**Theorem.** For every n≥d the exact clearing ideal is

    Ann_S(T_n) = S_(≥m+d−1).

All homogeneous scalars of degree at least m+d−1 clear at once; none of lower degree clears the entire n-th strip. In particular the minimum total degree increases from m for the linear strip to m+d−1 for every strip starting at donor degree d. The result does not assert that d is the first degree where the annihilator has stabilized, only that it is the first degree where the monic certificate below can exist.

## Normalization and an exact named monic witness

Dehomogenize by t=x/y and put E=k[t]/(F(t,1)). This is finite étale of rank d. The normalization is E[y] and the original degree-j part of S corresponds to y^j times the span of 1,t,…,t^j in E. After splitting over a field, if a nonzero homogeneous element of degree j<d−1 belonged to the conductor (S:E[y]), multiplying its coefficient vector by a coordinate idempotent would give a nonzero vector on just one of the d slopes. Such a vector has interpolation degree exactly d−1, so it cannot lie in that part of S. Conversely at each degree j≥d−1 the evaluation space is all of E. Thus the conductor is exactly y^(d−1)E[y]. The conductor is homogeneous, so checking homogeneous pieces suffices.

A is y^m times a unit in E and is invertible after inverting y. Write w=−B/A; Euler's identity on F=0 gives w=t^p. This has d distinct split values and hence generates E as a k-algebra. After localizing, the only relation on u,v is u=wv. Any integral polynomial P(u,v) representing torsion therefore divides by u−wv in E[y][u,v]: the divisor is monic in u and the remainder is the zero polynomial after substitution. If H∈S is in A times the conductor, then

    H P = (Au+Bv) · (H/A) · [P/(u−wv)]

is a relation with an actual quotient in S[u,v]. This proves simultaneous sufficiency for every donor degree.

For necessity let χ_w be the degree-d monic polynomial of w over k. The named torsion element (P_d=v^d χ_w(u/v)) vanishes at u=wv. In its quotient by u−wv, the coefficients form a triangular k-basis of E: they begin 1, w+c_(d−1), w²+c_(d−1)w+c_(d−2), and continue through degree d−1 in w. For n>d multiply (P_d) by v^(n−d), which changes no coefficient. A clearing H must therefore have (H/A) times **all** of E in S. This is exactly membership of H/A in the conductor. Multiplication by A'=A/y^m is a unit of E, so A·conductor=y^(m+d−1)E[y]=S_(≥m+d−1). In particular this named class cannot be zero. A monic-in-u torsion equation in any smaller degree would reduce at y=0 in the normalized chart to a monic polynomial over k of degree <d annihilating w, which is impossible.

For the binomial (x^d−y^d) the monic witness is simply (u^d−v^d). In the quintic at p=11 the minimum uniform total head degree is 44 for donor degree one, but 48 in every donor degree at least five. Not even a nonmonomial head scalar of smaller degree can clear the named witness (u^5−v^5). This is distinct from the [weight discount ceiling for a fixed donor degree](https://github.com/eliottcassidy2000/math/blob/3c7459661b2dc25450d586de3d78b9de0389a728/research/roth_fixed_donor_degree_universal_first_witt_discount_ceiling.md), which optimizes a presentation using output digits; here the question is divisibility by the marked graded relation with no axis inverted.

The [restricted-power Witt atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/7dfcb443749a6d082b9b1823979becb0df7a0027/abstract-concepts/witt-restricted-power-addresses-and-adapted-axis-loss.md) describes a separate operation that moves a marked higher donor. This theorem keeps both donor identities and their polynomial combinations: it applies before replacing them by field coefficients or selecting a point, and does not say the source can afford the clearing scalar inside its terminal multiplier cuts.
