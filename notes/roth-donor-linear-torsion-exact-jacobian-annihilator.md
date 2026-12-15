# The donor-linear Roth torsion is cleared by the Jacobian ideal

This extends the [binomial donor-linear clearance staircase](https://github.com/eliottcassidy2000/absolute-shtuka/blob/100a70427d80eb1135af55ad086dc058d6da1909/notes/roth-binomial-donor-linear-torsion-axis-annihilator.md) to good squarefree binary forms, retaining the donors as named variables, not specializing them into the coefficient field. It computes an annihilator and a length in the first higher **donor-graded** graph. These are not membership or nonvanishing in the terminal Roth filtration.

Let k be a field of characteristic p>d≥2, and F∈k[x,y] a homogeneous squarefree form of degree d with F(1,0)F(0,1)≠0. Put S=k[x,y]/(F), m=p(d−1), and A=F_x^p, B=F_y^p in S. The first Witt graph has donor-linear part A u+B v (the donor-free carry is omitted in this graded test). This is the derivative portion of the [released graph input](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M75506.lean#L99-L116), as in the [first-carry chart](https://github.com/eliottcassidy2000/absolute-shtuka/blob/66e5699b2e712e219ed5b5f0eb6b2b172736ec69/sources/project11-roth-first-witt-carry-exact-inseparable-lane.md).

## Which functions clear every donor direction?

Let T denote the y-torsion of (S u ⊕ S v)/S(Au+Bv): torsion means annihilation by a power of y. There is a natural identification, by taking the u coefficient,

    T ≅ ((A):B)/(A) = Ann_(S/(A))(B),

where the equality on the right uses B modulo A. In particular

    Ann_S(T) = (A,B).

Indeed, dehomogenizing at y and passing to the splitting field gives distinct nonzero roots ρ of f(t)=F(t,1). The element A specializes to y^m f′(ρ)^p, so it is a nonzerodivisor in S and is invertible in S[1/y]. A pair (U,V) is in the saturation of the relation iff BU=AV, equivalently BU∈(A), with V uniquely determined. To compute its annihilator, R=S/(A) is the finite graded complete intersection on F and A. Its perfect multiplication pairing (top socle coefficient) gives the [double-annihilator identity](https://www.iris.unict.it/bitstream/20.500.11769/599769/1/2024-BGIZ-RevRealAcad.pdf) if the standard Artinian Gorenstein formulation is used; equivalently, for each ideal I, the orthogonal complement for that pairing equals its annihilator because all multiples of I still belong to I. Thus Ann_R(Ann_R(B))=(B), proving the formula. The perfect pairing here is not an assertion that the ordinary trace form is invertible.

In the binomial case A is a unit times x^m and B a unit times y^m, so this recovers the sharp earlier monomial clearance and proves that **arbitrary nonmonomial clearings are exactly their ideal**, not merely a set of allowed exponent pairs.

## How many dimensions can be lost?

Because multiplication by B on finite R has kernel and cokernel of the same dimension, length_k T=dim_k S/(A,B). Let V_e be the space spanned by 1,t,…,t^e in E=k[t]/(f). For degrees below m, the quotient has the usual dimension min(n+1,d). At degree n=m+e its exact dimension is

    d − dim_k(V_e + t^p V_e).

To see this, divide the evaluations on split branches by the common scale y^(m+e) and by the invertible vector f′(ρ)^p. The first image is V_e; the second is −t^p V_e by Euler's identity. Length is unchanged by scalar extension.

For 0≤e≤d−2, the shift cannot keep V_e invariant: it contains 1 and t^p separates the d roots, so powers of t^p span the split d-dimensional algebra. Therefore the image dimension lies between e+2 and min(2e+2,d). This proves

    dm − floor(d²/4) ≤ length_k T ≤ dm − (d−1).

For a form splitting completely over F_p, t^p=t in E, so the upper bound is exact. More generally, for d≥3 **the upper bound holds exactly when Frobenius on the slopes is the restriction of one fractional-linear map** with coefficients in k. Equality in length requires equality at e=1: the span of 1,t,t^p,t^(p+1) must have dimension three. A nonzero dependence gives (c+dt)t^p=a+bt. Its denominator cannot vanish at a root: if the numerator also vanished there, the ratio would be constant on all remaining roots, contradicting distinct Frobenius images on at least two other roots. The numerator and denominator therefore give a nonsingular fractional-linear map. Conversely, multiplication by its denominator carries V_e+t^p V_e onto V_e+tV_e, yielding equality at every e. The alphabetical c,d in that displayed ratio are coefficients, not the degree d of F.

As a strict control, at p=5 the squarefree f=t^4+t+1 has image ranks (2,4,4) for e=0,1,2, hence length 56. The split f=t^4−1 has length 57. A finite rank check covered 12,479 squarefree monic polynomials with nonzero constant for p in {5,7,11,13}, degrees 2 through min(5,p−1), in a deterministic enumeration of up to 1,800 coefficient vectors per case; all 532 completely split cases attained the upper bound. The theorem distinguishes two separate marks: the exact ideal that clears every donor and the relation among the Frobenius-permuted slopes that sets the total loss. Neither implies that the released selector offers a matching marked read or adequate terminal budget.
