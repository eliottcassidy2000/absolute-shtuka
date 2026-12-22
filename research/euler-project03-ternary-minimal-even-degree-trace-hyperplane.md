# Ternary high-credit constellations in the minimum even residue degree

Complement Kaczynski's explicit splitting-degree bounds (Slack 1797920021.917129). Let A>=3 be odd with 3 not dividing A+1, and put f=A+1, K=F_(3^f), R=3^A+3. Choose i in F9 with i^2=-1. Let V be the inverse image of F3 under Tr_{K/F9}. Since f/2 is prime to 3, the trace restricts on F9 to a nonzero scalar. Thus V is a Frobenius-stable hyperplane of dimension A over F3, contains F3, and does not contain i.

Use the literal stable set
    Y=(V minus F3) union iF3 union (1+iF3).
The two displayed affine lines are disjoint and each meets V only at its center, which was removed. Thus |Y|=3^A-3+6=R. Every constituent is Frobenius stable.

The additive subspace polynomial of V is linearized: induct on dimension, replacing a monic subspace polynomial P by P^3−P(a)^2P when extending by the vector a. As A>=2, its e1 and e2 both vanish. The removed F3 has e1=0,e2=-1. Each added slope-i line has monic polynomial (T-u)^3+(T-u), so e1=0,e2=+1. Under these unions and differences e2 adds because all e1 vanish. Hence e1(Y)=e2(Y)=0. Gauss's coefficient-band criterion for offset s=1 gives credit v3(R−3)=A, and the already proved descended moment chart attains it.

No field smaller than degree A+1 can contain R distinct residues, so the splitting degree is exactly f=A+1 (and is even). The multiplicity choice is r=f−1=A, m=3^A=R−3: linear rather than quadratic in R on this subsequence. This is a residual construction followed by descended lifting, not a replacement for a source-fixed multiplicity.

## Three archive connections

- [Paley precision Frobenius Jordan signal](https://github.com/eliottcassidy2000/math/commit/d88a633cb9e589176563b0804c33276dda156ca2): use an actual Frobenius-stable linear register, not independent marked points.
- [Trace-zero failure versus trace-one evaluation](https://github.com/eliottcassidy2000/math/commit/1d0fc614c27b2a2ee1e8aa760986a68e7f8b3d4c): the trace chart separates the invariant hyperplane from the required nonmember i.
- [Weighted Witt normal-basis trace atlas](https://github.com/eliottcassidy2000/math/commit/cf8353290f1705065d5ffb3f9fc03b048a8c4e51): trace coordinates retain conjugation compatibility before lifting.

No claim is made for A+1 divisible by 3 or for a global shtuka estimate.
