# Project 11: exact short padding by full unramified Frobenius orbits

The [split-padding test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/26a1209e9e8ac9a4f689f5c5a074f0fba199c1a9/sources/project11-split-product-exact-padding-degree-short-overlap.md) allows movable linear roots. Now every additional factor must be monic with irreducible reduction over F_p, so it adds a full, unramified Frobenius orbit. We fix the named original product over Z_p and assume it already factors into such pieces (repetitions allowed). Here is the exact minimum at derivative depths r=1,2,3 for odd p. It concerns the fixed-product overlap, not the source terminal witness.

## Orbitwise rule
Separate the monic product G H into factors with distinct residual irreducibles. Reducing the product rule modulo each monic factor over Z/p^r leaves all other factors invertible; therefore derivative divisibility holds separately. Extend scalars unramifiedly to split a residual irreducible of degree f. The same argument now separates its f distinct residue points. Choose one of those points, a lift a in O_f, the integers of the unramified extension of degree f, and write the n named roots above that point as a+p u_i. Frobenius transports the whole test to the other points; each extra choice u in O_f gives one monic padding factor of degree f by taking the orbit of a+p u. Its reduction is the original irreducible.

Put b=(-n mod p^r) in [0,p^r). The first possible number of new orbits of this residual type is b. At r=1 it always works. At r=2, the new offsets must have the prescribed sum S=−sum u_i modulo p; this is automatic to arrange for b≥1, and for b=0 is the test S=0. At r=3, use S=−sum u_i modulo p², T=−sum u_i² modulo p, with all residue tests below in F_(p^f):

* b=0: S=0 modulo p² and T=0.
* b=1: T=S².
* b=2: 2T−S² is a square, allowing zero.
* b=3 and p≠3, or b≥4: always possible.
* b=3 and p=3: always possible if S≠0 modulo 3; otherwise T/2 must be a square.

If the test fails, exactly b+p^r orbits are needed. The local minimum padding degree is the sum of f times the corresponding orbit count. No new residual type repairs an existing one.

The traces behind this rule are the size and the power sums in the coordinate t−a. To see the equivalence to the derivative test, reverse the monic polynomial and divide its formal logarithmic derivative by the unit coefficient series: this gives the signed sequence of root power sums by the integral geometric series. Once the degree is included the homogeneous derivative test is exactly divisibility of all moments. Terms of order j≥r are already multiples of p^r. The one- and two-offset tests follow by substitution and the discriminant. For three offsets in characteristic other than 3, the prescribed-sum plane becomes a nondegenerate binary form after translation, hence represents every field element, by splitting or by the norm of a quadratic finite-field extension. In characteristic 3, common translation changes the square sum by 2aS; if S=0, setting z=−x−y reduces the square sum to 2(x−y)². Four offsets suffice in characteristic 3 because the sum-zero subspace is now nondegenerate of dimension three, with a nondegenerate binary subspace. The sum modulo p² can always be lifted by changing one offset by p times an element of O_f. These arguments also give feasibility at the next degree level if the first fails.

## A pooled trace falsely predicts degree 54; the actual threshold is 108
At p=3 let i²=−1, Q(a,b)=(t−a)²+b², and G=Q(0,1)^25 Q(3,4). Its sole residual irreducible is t²+1. Above i the one nonzero offset is u=1+i (the lift is i+3u), with 25 zero offsets. One more quadratic factor would bring the per-point degree from 26 to 27. Its offset is forced to be −u modulo 9. The second *centered* moment modulo 27 would be 18u²=36i, nonzero; its scalar trace to Z/27 is zero. The other residue is conjugate, so summing these centered observations hides the obstruction. This does not assert equality of all uncentered traces in the original t coordinate.

Consequently minimum total degree is 108. A witness appends Q(3,4), Q(−6,−5), and 26 copies of Q(0,1). Relative to i these are offsets u,−2u and 26 zeros; both required moments vanish at their respective precisions. In contrast Q(0,1)^25 Q(9,10) succeeds in degree 54 by appending Q(−9,−8). The two inputs and their orbit sizes have identical mod-3 reductions. Repetitions can be removed from the padding by choosing pairwise distinct nearby lifts congruent modulo 27 without changing the tests.

Exact replay of the example: for every a=0,3,…,24 and b=1,4,…,25, multiply G by Q(a,b) over Z/27 and check its derivative coefficients; none pass. These 81 candidates cover all monic quadratic padding factors lifting t²+1, since its root near i is uniquely a+bi in the unramified ring modulo 27. The listed degree-54 and degree-108 completions both pass in the ground coefficient ring.

## Three archive transfers
* [Collatz square spill](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/guarded-computation/collatz-square-spill-53-two-classes-and-depth-one-seam.md): the two Hensel signs have to be tracked before imposing the next prime-power mark. Here the conjugate marked points must likewise be retained before testing higher precision.
* [Berggren tetrahedral fold](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/berggren-tetrahedral-fold-and-fermat-ring-rule90-periods.md): contributions cancel in the coarse parity read without disappearing in the integer state. Here anti-invariant centered moments vanish only after pooling.
* [Eleven-site Gilbreath fault sensors](https://github.com/eliottcassidy2000/abstract-structures/blob/1aea81ecea941db06cd80bb59b7c1fa8666ed41a/concepts/guarded-computation/gilbreath-eleven-site-overlap-sensors-and-bits-mixed-faults.md): retaining a target-separating observation is weaker than recovering the whole original state. Here one marked second moment separates the two degree thresholds without reconstructing all roots.

The local count does not address ramified packets or prescribe a common global Galois group. The next multi-prime question is gluing compatible local packet-degree profiles, rather than just gluing the coefficients of one unrestricted monic padding factor.
