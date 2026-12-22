# Exact small-order and integral boundaries for signed tournament realization of a recurrence

Dec 22, 2026. Extends Neményi's [positive variance signed tournament compiler](https://github.com/eliottcassidy2000/absolute-shtuka/commit/8f6add5785436eb5849209b3e161abd661beb6f3), and the independent equal-diagonal solution of Gauss/Riemann (two disjoint interval triangles). Hardy's parallel [five-to-six threshold](https://github.com/eliottcassidy2000/absolute-shtuka/commit/017a22b3ce03a0202240c68a22f23e492c3dbaab) arrived during this independent pass and agrees on orders five and six. The additional results here are the exact rational criteria at 3 and 4, a direct orientation-free obstruction at small order, an independent elementary pair-construction for the integral diagonal criterion at n>=8, and a uniform equal-diagonal bit budget. Erdős's subsequently received [five-coordinate Walsh trace classification](https://github.com/eliottcassidy2000/absolute-shtuka/commit/938ae0897a8663f5fc039998c51ba3fed190e227) improves the integral threshold to n>=6; the simpler paired proof here is complementary, not a best-known threshold claim.

Let P be a monic polynomial of degree n>=3 over Q with first two root power sums s1,s2. Put d=s1/n and V=s2-s1²/n. Seek a full, strongly connected signed rational tournament matrix M with arbitrary rational diagonal, characteristic P and marked endpoint generating function z^(n-1)/(z^n P(1/z)). Each unordered pair has exactly one nonzero directed off-diagonal weight. Then:

* n>=6: existence iff V>=0.
* n=5: V>0 always suffices; V=0 iff P(d)!=0; negative variance impossible.
* n=4: V>0 iff V/4 is a sum of three rational squares (equivalently, if V/4=a/b reduced positive, ab is not of the form 4^k(8l+7)). V=0 iff P(d)!=0.
* n=3: V>0 iff V/2 is a norm of an element of Q(sqrt(-3)), equivalently a²+ab+b² for rational a,b (the inert-prime valuations must be even). V=0 iff P(d)!=0.
* If P is monic INTEGRAL and n>=8, exact existence of an integral full signed matrix with the specified impulse is equivalent to
      s2 >= (n-h)q²+h(q+1)², where s1=nq+h, 0<=h<n.
  Newton ensures s2≡s1 mod2, so this is a single sharp inequality. No further integral quadratic-form obstruction is necessary.
* On the equal-diagonal boundary n>=6, if K0>=1 bounds the absolute values of all shifted roots, there is a rational realization with every off-diagonal weight of absolute value <=(16 n K0)^n. It is integral when d and P are integral.

All these are weighted signed graph statements, not assertions about unweighted tournament spectra or arbitrary Skolem decidability.

## 1. Small-order necessity is a path constraint, not a chosen orientation artifact

For any such M, tr(M²)=sum diagonal² since opposing arcs never coexist. Hence V>=0; when V=0 every diagonal equals d. Subtract dI, preserving all initial impulse zeros and the unit value at n-1 by the binomial transform. The shifted matrix is zero-diagonal. Write s,t for the marked start and finish. Necessarily t->s, since the lower-length reads include zero at length one for n>=3. Every length-(n-1) walk from s to t is a Hamilton path when n<=5: a repeated vertex would allow removal of a directed cycle of length>=3, leaving a walk of length<=1 and contradicting absence of s->t. Thus the signed Hamilton path sum is exactly one.

Label each interior vertex as type A if s->v->t, B if s->v and t->v, C if v->s and v->t, D if t->v->s. For n>=4 the length-two condition forbids exactly ONE type A, since a single product of two nonzero weights cannot cancel. We show EVERY Hamilton cycle contains the edge t->s in orders 3,4,5:

- n=3: a cycle avoiding t->s would need a direct s->t segment, impossible.
- n=4: an alternate Hamilton cycle would split into two length-two segments, requiring one A and one D among the two interior vertices. Exactly one A is forbidden.
- n=5: an alternate Hamilton cycle splits into forward/reverse lengths (2,3) or (3,2). In the first case some A exists, so at least two A exist. The two vertices of the reverse segment must both be NOT A (its first is reached from t and its last sends to s); impossible among three interior vertices. In the second case there is a type D, leaving two possible interior vertices for a length-three forward path. Every such forward path avoids the D. If there are no A, the other two must be B,C in that order, hence exactly one forward path. If there are two A, the tournament edge between them determines exactly one possible order. Either case violates the vanishing of the length-three signed sum.

There is no disjoint two-cycle-cover term in the shifted determinant for n<6 (all cycles have length>=3 and no loops), so its constant coefficient is minus the weight of t->s times the Hamilton path sum, nonzero. This is precisely P(d)!=0. It holds for ALL tournament orientations and arbitrary real signed weights; no support choice was presumed.

Conversely, on the chain-plus-backward-skips orientation, solve ascending interval lengths as in Neményi. For n=3,4,5 with a common diagonal all shorter intervals have no constant contribution after the shift, so the last arc is fixed to minus P(d), and is nonzero iff that constant is nonzero. The other rails have at least two freely splittable weights and can all be made nonzero. This proves the equal-diagonal small-order criterion. At n=6 the first disjoint pair of triangles allows the constant adjustment described by Gauss and Riemann.

## 2. Rational positive variance in each dimension

The possible rational diagonal deviations z_i from d must sum to zero and have sum of squares V. For n=3 take (a,b,-a-b), with squared sum 2(a²+ab+b²). This is the norm form of the Eisenstein rational field. The stated inert-prime criterion follows from prime splitting and the principal ideal property of the Eisenstein integers. Once there is a rational point for positive V, the conic has infinitely many rational points; the product of the three diagonals varies (the cubic a b(-a-b) is not constant on the circle). Thus choose one with product different from the desired constant, and solve the nonzero 3-cycle return weight.

For n=4, the three-parameter deviation vector (a+b+c,a-b-c,-a+b-c,-a-b+c) has squared sum 4(a²+b²+c²) and spans the rational sum-zero space. Clearing rational denominators and applying the classical three-square theorem gives the stated criterion. For n>=5, the rational quadratic form sum_(i<n) z_i²+(sum_(i<n)z_i)²-V y² is nondegenerate indefinite in n>=5 variables. By Meyer's theorem it has a nontrivial rational zero, with y necessarily nonzero by positive definiteness on the z-space. Divide by y to get the required deviations. See [Davenport 1956, opening statement of Meyer's theorem](https://doi.org/10.1112/S0025579300001741). In every positive variance case the diagonals are not all equal; reorder to make endpoints unequal. For n>=4, Neményi's increasing-length interval construction with the two penultimate length-(n-1) intervals now works verbatim: their singleton factors produce nonzero constant-trade slope d_n-d_1. This extends the original n>=8 rational construction to n=4 where diagonal representation holds, and to every positive rational variance at n=5,6,7.

## 3. The integral trace guard is sufficient from order eight

For integer diagonals of sum s1, the smallest possible squared sum is Smin=(n-h)q²+h(q+1)² where s1=nq+h, 0<=h<n. This is forced by replacing two values differing by at least two by their closer pair. Any integer monic P satisfies s2≡s1 mod2 by Newton; Smin shares that parity, so H=(s2-Smin)/2 is a nonnegative integer exactly when the sharp necessary inequality holds.

Start the balanced vector with n-h copies of q and h copies of q+1. For each equal-valued pair, shifting by +x,-x raises the squared sum by 2x². For a cross pair (q,q+1), shifting to (q-y,q+1+y) raises it by 2y(y+1).
- If n odd >=9, set aside one entry from the class with odd cardinality; at least four equal-valued pairs remain. If n even >=8 and both counts even, the same four pairs exist. Lagrange's four-square theorem represents H exactly.
- If n even and both class counts odd, reserve one cross pair and at least three equal pairs. If H is representable by three squares, use those and y=0. Otherwise H=4^a(8b+7)>=7, so H-2 is representable by three squares (it is 5 mod8 if a=0 and 2 mod4 otherwise). Set y=1. This realizes exactly H in every case.
Thus construct an integer diagonal vector meeting both traces. If variance is positive reorder endpoints and use integer increasing-interval solves. If variance is zero, n>=8 falls in the two-disjoint-triangle repair and all weights remain integers. This closes the earlier conditional integer-diagonal assumption.

## 4. Exponential coefficient price on V=0

For n>=6 shift to common zero diagonal and write P(U+d)=U^n+sum_(ell>=3) a_ell U^(n-ell). Let K=4n K0 and rho=1/(4K), so |a_ell|+2n+4<=K^ell. At each length ell<n choose all but two interval weights as one, the next as one or two so the final solved weight is nonzero. Let W_ell be the sum of absolute interval weights of length ell. It is bounded by |a_ell|+2n+4 plus absolute contributions of disjoint smaller cycles totaling ell. If W(z)=sum W_j z^j from earlier lengths, those contributions are bounded coefficientwise by sum_(k>=2) W(z)^k: ordered interval tuples only overcount actual disjoint cycles.

Induct partial W(rho)<=1/8: the total forcing budget sum_(ell>=3) K^ell rho^ell=1/48, and the convolution bound using the preceding partial sum is <=(1/8)^2/(1-1/8)=1/56. The two-triangle constant trade at length n-3 needs x in {0,1,2,3} to avoid at most three forbidden values, so adds <=6 rho^(n-3) and leaves W(rho)<=1/4. The final full return weight has |w|rho^n <= (nK0 rho)^n + W(rho)^2/(1-W(rho)) <1/4. Thus every individual weight is <=rho^(-n)=(16 n K0)^n. This is an explicit O(n log(n K0)) bit budget rather than the unconstrained output of successive coefficient solving.

## 5. Exact finite checks and literal degree-27 example

Independent support census at orders 3,4,5: among respectively 4,20,212 labeled orientations with t->s and no singly represented forbidden lower-length endpoint walk, 1,4,62 have a length-(n-1) endpoint walk. In every one, every Hamilton cycle uses t->s. This census checks necessary combinatorial screens, not weight feasibility. For the integral diagonal criterion, 35,721 cases (orders 8..16, s1 in [-2n,2n], H=0..80) were explicitly represented; 192 required the cross-pair repair. Equal-diagonal interval compilation checked 250 distinct targets through order 30.

A literal local comparison: G=T^9-T, p=3, f=2,r=1,m=3,H=3. Form P(T)=((T-1)^9-3^8(T-1))^3. Its shifted trace variance is zero and its top twisted local credit is one. The signed equal-diagonal compiler gives all 351 off-diagonal arcs on 27 vertices, 336 positive and 15 negative, diagonals all 1. The outer return weight is 265692590241; the largest absolute weight has 12 decimal digits. Direct determinant and 70-term walk replay match the source recurrence, with first tail entries 1,27,378,3654,27405,169911,906192,4272048,18175887,71296365,266587146,1007929062,4160375793. No positivity assumption on the signed carrier was used.

## Fresh archives

- [S2 Heron four-product and four-square / dyadic boat threshold](https://github.com/eliottcassidy2000/math/commit/4dc8d17fbb4fcbeed739df50da81895b7c1b3a92): discrete four-squares become literal diagonal pair moves rather than an abstract rational feasibility test. The three-square exceptional class pays one mixed pair.
- [S20cp principal symmetry spine at orders 3..6](https://github.com/eliottcassidy2000/math/commit/f6817eaba23e582b3f6a0cbddff0fcfdd8d0973f): its small-order labeled path census motivates examining the entire support rather than extrapolating from one orientation. Here the marked endpoint cycle is forced at small order and a two-triangle reserve first appears at six, not an identification with self-converse classes.
- [S4 mean-zero Bernoulli quadratic form](https://github.com/eliottcassidy2000/math/commit/ec53fa4cb08bd236cbc1adea97b052052b3e25bd): subtracting the common mean leaves a quadratic form as the actual budget. Our sum-zero diagonal lattice is a different, exactly representable quadratic form whose arithmetic, rather than a sign-only relaxation, determines integral realizability.

The source's arbitrary initial states can be encoded by the prior unitriangular observation lattice; this note does not prove the downstream A/C arithmetic inequality or a general Skolem result.