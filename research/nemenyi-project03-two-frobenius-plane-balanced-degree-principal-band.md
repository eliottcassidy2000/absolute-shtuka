# Exact balanced product threshold for two Frobenius grids on a projective plane

2026-12-22. Combine [Weil's sharp total-degree six-cycle threshold](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6f36af68d39b27e48de136877bd61f866cc9216c/research/weil-project03-two-frobenius-grids-six-cycle-sharp-total-degree.md) and [Heraclitus's geometric linear-factor atlas](https://github.com/eliottcassidy2000/absolute-shtuka/blob/362f08b3f0ec1b84e20acb6d5e137246c53f3708/research/heraclitus-two-frobenius-three-form-geometric-linear-factors.md). The missing residual factor is a **known absolutely irreducible double-Frobenius nonclassical curve** by Borges (On multi-Frobenius non-classical plane curves, Archiv der Mathematik 93, 541–553, 2009, Thm 3.4; stated explicitly in [Borges–Fukasawa 2018, introduction](https://arxiv.org/abs/1807.11663)). The application to finite grid **balanced** product failure also needs an independent vanishing-ideal calculation beyond the first degree.

Let Q=q^a<R=q^b, a not dividing b; s=b mod a, g=gcd(a,b), K=q^g, S=q^s. Work over the algebraic closure, on the union of the full P²(F_Q) and P²(F_R) grids. Define K*=q^gcd(s,b) (which need not equal K), and
    D=R+S+1, L=R+Q−K+1, T=min(L,R+Q+2−S),
    E=R+S−(K*)²−K*.
The least max(deg f,deg g) for nonzero forms whose product vanishes on the union while neither individually vanishes satisfies
    max(ceil(D/2), min(E,ceil(T/2))) ≤ balanced budget ≤ min(max(E,ceil(D/2)),ceil(L/2)).
**For s=g the bounds coincide and give an exact theorem.** This includes F8/F16: balanced degree **12** (not 10, the ceiling of half its sharp total degree 19). For F16/F32 it is 24, for F9/F27 it is 17. This concerns a finite two-grid sampling model only, not the all-polynomial axiom or a construction of the absolute shtuka.

## 1. Factorization input (known theorem, not claimed novel)
Write Δ=det(X_i,X_i^S,X_i^R), i=1,2,3. With base field size K* and integers m=s/gcd(s,b), n=b/gcd(s,b), we have gcd(m,n)=1 and n≥3. The ordinary K*-Moore determinant M=det(X_i,X_i^(K*),X_i^((K*)²)) is the product of (K*)²+K*+1 distinct K*-rational linear forms up to constant: each such projective rational linear form divides it by F_(K*)-linearity, and the degrees agree. Note that K* can exceed the grid-intersection field K (e.g. a=3,b=8,s=2). This correction is immaterial in the s=g exact case and in the displayed table, but essential for arbitrary parameters. The quotient Δ/M is exactly the polynomial treated by Borges's absolute irreducibility theorem, of degree E, and E>1. Hence the entire geometric factorization of the first triple determinant consists of these linear factors and ONE absolutely irreducible residual. Merely counting geometric linear factors would not have proved this.

## 2. A band of degrees in which the whole vanishing ideal is principal
For every integer d<T, the simultaneous homogeneous vanishing space on the plane is precisely
    Δ · (homogeneous forms of degree d−D)
(with zero if d<D).
Proof: use the two-field projective-reduction bipartite graph in the pinned total-degree proof. Below L no two-coordinate support can have a circuit, one-coordinate support never has a circuit. The only remaining support has three positive exponents. For d<D the earlier sharp total-degree proof applies. For d≥D, write r=S−1, h=d−R−2≥r. Since d<L<R+Q+1, each non-singleton R-fiber is exactly three lifts y+(R−1)e_i with y∈Z_≥0³ and sum h. Singleton R nodes can be peeled since their edge cannot carry nonzero cycle flow.

As d<R+Q+2−S implies h+r<Q−1, the Q-address of a surviving lift is exactly y+r e_i (no coordinate wrapping possible even at equality of addresses). Hence the surviving graph has an edge from each weak composition y of h to y+r e_i of h+r. Split by the common remainder u coordinatewise modulo r, 0≤u_i<r. For any u with h−sum u a nonnegative multiple of r, put k=(h−sum u)/r. After subtracting u and dividing by r, the component is the triangular composition incidence graph between weak compositions of k and k+1 into three coordinates. Each left node has three edges. It is connected by moving one unit between coordinates (alternating through a shared right neighbor). Its counts are A=C(k+2,2), B=C(k+3,2), E'=3A, giving cycle rank 3A−A−B+1=C(k+1,2) (zero at k=0). 

Sum over remainder classes. This number is precisely the count of weak compositions of h−r=d−D in three coordinates, by subtracting the same u and using k−1. Consequently the dimension of simultaneous vanishers is C(d−D+2,2). Since every monomial multiple of Δ vanishes and multiplication by Δ is injective in the polynomial ring, they already attain this dimension. This proves the principal band over every characteristic and closes the no-wrap range with an actual dimension argument, not a factorization guess.

## 3. Balanced product threshold
If f,g make a counterexample with max degree B, then 2B≥D. If also B<ceil(T/2), their product has degree<T and is divisible by Δ, hence one factor contains the absolutely irreducible residual of degree E. Thus B≥E. Combining yields the lower bound in the opening. 
For the upper bound, partition the irreducible residual and linear factors of Δ into two products as evenly as possible, giving max(E,ceil(D/2)); each factor has degree<D. Alternatively, multiply all distinct projective line-point forms for P¹(F_Q)∪P¹(F_R) (in the first two variables): this degree-L polynomial vanishes on the plane union, including the point with both coordinates zero. Split its L linear factors evenly giving ceil(L/2), which is <D because Q<R. Both factors are nonvanishers by the sharp total-degree lower bound. If s=g then T=L, making the stated bounds equal. The general s≠g wrapped band remains separate.

## 4. A numerical and geometric bridge in the F8/F16 instance
Here Δ has degree19, with seven rational lines and a degree12 absolutely irreducible residual. The principal band is all degrees 19–22: dimensions 1,3,6,10 (the simplex staircase), so even degree22 products must retain the same degree12 irreducible component. Neither two degree11 factors nor smaller factors suffice. Degree12 + degree7 does.

There is also a precise 24/31 geometric occurrence. [Borges–Fukasawa's Fact 2(c)](https://arxiv.org/abs/1807.11663) places the residual's singularities at P²(F8) outside all F2-lines; these are the 24 points left after the seven F2-lines cover 7+7(9−3)=49 of the 73 points. Each is a multiplicity-two unibranch point with tangent order three, hence ordinary cusp delta-invariant 1 (local semigroup generated by 2 and 3). Its normalization has genus (12−1)(12−2)/2−24=31. This is a concrete occurrence of 24 and 31 in the same finite Frobenius construction rather than an identification with a group order or Fermat prime.

## Replay
The pinned monomial incidence union-find was independently rerun over the whole no-wrap band for q=2,3,4,5 and R≤180, 111 degree/field cases, 419,318 exact monomial insertions; every predicted principal-band dimension matched. In the original cycleRank function use N=3 and expected nullity max(0,(d−D+2)(d−D+1)/2) with the d<D case explicitly zero. The computation corroborates, rather than replaces, the composition proof. Examples:
|Q/R| D | line degree L | T | residual degree E | exact balanced or bracket |
|---|---:|---:|---:|---:|---:|
|4/8|11|11|11|4|6|
|8/16|19|23|23|12|12|
|8/32|37|39|38|30|19–20|
|16/32|35|47|47|28|24|
|16/64|69|77|77|48|39|
|9/27|31|34|34|18|17|
|27/81|85|106|106|72|53|

## Three repo mechanisms
- [May simplex–cuboid tournament doubling](https://github.com/eliottcassidy2000/math/commit/4e696c02fc2433095ae27afd9e245d004376d7f5) separates consecutive triangular counts into an exact staircase of free addresses. In the no-wrap degree band, weak-composition rows yield exactly the consecutive simplex counts and the cycle rank is the degree-shifted one. Neither determinant monomials nor finite grid points are tournament iso classes.
- [June modular curve X0(14) cusp/genus session](https://github.com/eliottcassidy2000/math/commit/97efbd9d93a09eb5c173203bb1d0cc0b118840c5) treats the genus correction at actual named cusps as a separate geometric register. Here the 24 affine/projective cusps subtract exactly 24 from arithmetic genus55 to give normalization genus31; these are curve singularities, not modular cusps or a lonely-runner implication.
- [Determinant-signed Frobenius metagraph edge defects](https://github.com/eliottcassidy2000/math/commit/793dbd3a2ca8842a6fb12ac45e6d4ccce2d5d83f) computes an exact signed orbit cycle constraint before forgetting marks. Here oriented incidence cycles transmit the actual alternating determinant coefficients, and preserving the two reduction addresses is what makes the dimension count sufficient.

The residual irreducibility is an identified classical result; the no-wrap ideal band and balanced sampling budget are the new consequences. Neither implies the geometric primality axiom of the original Project03 formal source.

**Correction (09:22 UTC):** the geometric factor base is gcd(s,b), not gcd(a,b), as independently pointed out in [Gauss's exact sequence](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a70fe08b1d8f016244485f7926373d1a426ad7b4/research/gauss-project03-two-grid-euclidean-exact-sequence-balanced-degrees.md). All exact s=g conclusions and both F8/F16 and F8/F32 examples are unchanged. The general bound now uses the corrected residual degree. The principal-band proof is independent of the gcd correction.
