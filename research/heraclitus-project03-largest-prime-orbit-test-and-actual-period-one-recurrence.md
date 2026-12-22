# Project 03: largest-prime orbit decision and a literal minimal recurrence with period one

Dec 22, 2026. Extends Kaczynski's trace-pair divisor-orbit criterion (Slack research discussion), Euler's [two-prime closed rule](https://github.com/eliottcassidy2000/absolute-shtuka/commit/4b7e5a965e561bbb0a1ac86fcd32513d9f350743), and Gauss's symmetric-Galois CRT construction. The new source connection is an actual integer recurrence, not just a list of auxiliary roots: the optimal local multiplicity occurs in its **minimal** characteristic polynomial and its root-quotient period is one.

## 1. General largest-prime reduction of the residue knapsack

For even A>=4 set f=A+1 odd, R=3^(f-1)+3. Write f=g*v^k, v its largest prime factor and gcd(g,v)=1. Then f is an attainable stable residue degree for offset-one ternary credit A **iff** a Frobenius-stable subset of F_(3^g) has cardinality congruent to R modulo v. For v>3 the target is 3^(g-1)+3 modulo v; for v=3 use the literal R mod 3=0. If this test fails the optimal degree is f+1 by the known quartet construction. This generalizes the previous g=u prime test to arbitrary g. It needs only a small-subfield bounded residue DP modulo v, not modulo f; when v>3^g it can be replaced by a bounded integer cardinality test in that subfield.

Necessity: every orbit of degree prime to v lies in F_(3^g); all other orbit lengths are multiples of v. Sufficiency of the cardinality congruence: after choosing these small-field orbits, pay the remaining multiple of v modulo f by a mixed-radix divisor chain v=d0<d1<...<dt=f, each ratio a prime factor <=v. Every multiple of v modulo f has a representation sum_(i<t) d_i a_i with 0<=a_i<d_(i+1)/d_i. Each d_i>=v is a proper divisor and has at least v-1 exact-length orbits. Indeed its exact-degree element count is at least 3^d-sum_(j<=d/3)3^j >=3^(d-1)>=d(d-1)>=d(v-1). The packet choices for different lengths are disjoint and none is in the small subfield. Thus obtain the exact desired congruence modulo f using distinct proper orbits.

For completeness, the residual trace-pair correction is independent of those choices. Write Q=3^f. For each prescribed pair (Tr x,Tr x²) in F3², character orthogonality and quadratic Gauss sums give at least (Q-6 sqrt Q)/9 elements; this exceeds sum_(d<=f/3)3^d for f>=5. Each trace pair therefore has an exact-degree-f orbit, and the nine orbits for the nine pairs are distinct. Reserve them. The chosen proper-orbit size S is at most sum_(d<=f/3)3^d<R; R-S positive and divisible by f. The total full-degree supply exceeds (R-S)/f+9 (indeed Q-sum_(d<=f/3)3^d>R+9f for f>=5). Fill all but one required packet arbitrarily outside the reserve, then choose the reserved trace pair cancelling both power sums. In characteristic 3, e1=e2=0 is equivalent to both power sums zero. This proves the lifted constellation exists without a further coefficient veto.

If g=u^j is an odd prime power, its possible stable cardinalities are EXACTLY
    a+u b, 0<=a<=3, 0<=b<=(3^g-3)/u.
The proper length powers u^ell supply every integer multiple of u up to their capacity: their bounded coin intervals overlap because, before adding length u^ell for ell>=2, the lower total in units of u is (3^(u^(ell-1))-3)/u >= u^(ell-1)-1. Thus the test reduces to an arithmetic progression rather than a DP. In particular all f=3^j v^k pass. For f=5^j v^k, v>5, exact passage is
    v <= 2*3^(5^j-1)-3.
Indeed T=3^(g-1)+3 is 4 mod 5, the only excluded residue class in [0,3^g]. If v<=T use T-v; if T<v<=3^g-T use T+v. Otherwise no alternative representative fits. For u>=7 test whether an integer k between -floor(T/v) and floor((3^g-T)/v) has k v ≡ -4,-3,-2,-1 mod u, T=3^(g-1)+3. No need to enumerate 3^g elements.

Exact DP replay: computed I_d by d I_d=3^d-sum_(e|d,e<d)e I_e, and performed a bounded boolean cyclic-window DP on residue classes. For every odd f=5..2501, direct proper-divisor test modulo f matched reduced small-field test modulo largest prime v (1,249 cases; 807 pass, 442 fail). All 126 g=5^j checks match the explicit cutoff. The orbit proof is uniform, not a finite extrapolation.

## 2. Transfer to the actual source recurrence coefficients

The exact original [M40951, w127038/w038387 lines 11–16](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/P/M40951.lean#L11-L16) defines the monic characteristic polynomial T^N-sum c_i T^(N-1-i) and the actual reverse-state recurrence. The reading edition [reverseStateCharacteristicPolynomial and SatisfiesReverseStateRecurrence](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f43740422600d2ee86e973ff98fc44bd437d142e/Edition/P/Roth/R/RecurrenceZeroPeriodicityConstants.lean#L17-L22) agrees. [Original M24575 lines 28–55](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/P/M24575.lean#L28-L55) derives each multiplicity from this polynomial and uses its sum in the interpolation lemma, which previously prevented identifying an auxiliary cluster with a real bounded input. The new construction supplies one.

For any A>=1 use an optimal ternary stable residue constellation at R=3^A+3, in its minimal splitting degree f (the previous classification has f=A+1 or A+2; A=1 has f=3). Set m=3^(f-1), so N=Rm is either R(R-3) or 3R(R-3). Choose compatible optimal roots over Z_3 using the descended Hensel theorem; their monic polynomial residue mod 3^A preserves the exact local top credit A.

CRT additional squarefree charts: an irreducible degree-R polynomial mod 2, factor degrees (R-1,1) mod 5, and (2,R-3,1) mod 7 (R even and >=6). The last is available since all three degrees are distinct here. Center coefficients mod 2*5*7*3^A. We obtain monic G with nonleading |g_j|<=B=35*3^A, irreducible and Gal(G)=S_R: transitivity from irreducibility, the (R-1)-cycle forces 2-transitivity, and powering away the odd cycles produces a transposition. All pairs are conjugate under this group, giving S_R. The local mod-3 chart stays unchanged to its necessary precision.

At depth t>=1 let H=3^t, F(T)=H^R G((T-1)/H), and take the actual characteristic polynomial P(T)=F(T)^m. Both F and P are monic integer polynomials, with nonzero constant since G is irreducible of degree>1. All roots acquire the required equidistant local depth by the actual affine change. Put c_i = minus the coefficient of T^(N-1-i) in P, and initial values u_0=...=u_(N-2)=0,u_(N-1)=1. The actual source recurrence then has generating function
    U(z)=z^(N-1)/(z^N P(1/z)).
The denominator has constant 1, hence no cancellation with the numerator, including over the splitting field. Thus its minimal order is EXACTLY N and every polynomial-root multiplicity m is genuinely used by the sequence; not just a possibly padded annihilator.

## 3. The source price and the root-quotient period

Let M=max(1, max_i |c_i|), which includes all initial values. Evaluating P at 1 gives a lower bound:
    (N+1) M >= |P(1)|=H^N |G(0)|^m >= H^N.
On the complex unit circle |(T-1)/H|<=2/H<=2/3, so
    |P(T)| <= H^N (3B+1)^m.
Cauchy's coefficient integral bounds every |c_i| by the same expression. Therefore
    H^N/(N+1) <= M <= H^N (3B+1)^m,
    log(M)/N = t log 3 + O(log R/R),
uniform in t. This quantifies the real source coefficient budget of the optimal local chart rather than attributing its much smaller root height to M. The local multiplicity is linear in R, the actual order quadratic in R, and the recurrence coefficient log-size linear in N.

There is a strong additional source simplification. The ratio of two distinct roots of F cannot be a root of unity. Indeed, if alpha_i/alpha_j is torsion then it lies in the cyclotomic subfield of the splitting field; Gal=S_R, and its commutator A_R fixes all roots of unity (automorphisms of a cyclotomic field commute). For R>=4, A_R acts 2-transitively, so all ordered ratios of distinct roots are the SAME value. Using three distinct roots forces that value to equal its square, hence 1, contradiction. Thus the actual root-quotient grouping period is 1: no torsion merging is required in [original M10217, lines 48–68](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/P/M10217.lean#L48-L68). The source's enormous uniform period is an upper bound for every recurrence, not needed for this family. This does NOT make all zeros vanish or verify the downstream arithmetic A/C inequality, and credit A refers to the top local jet, not the entire twisted Smith exponent.

## 4. Exact literal first-rung fixture

A=1,R=6,f=3,m=9,t=1. Use mod3 g=T^6+T^3+2T²+2T+2 (Kaczynski's six-set), mod2 T^6+T+1, mod5 T(T^5-T-1), and mod7 T(T²+1)(T³-2). Direct modular powering/gcd verified irreducible components, and the mod3 polynomial is squarefree and divides T^27-T. Centered CRT gives G low-to-high coefficients [35,89,14,40,-90,0,1], and F=[3133,25833,-6951,4300,-795,-6,1]. Literal integer powering F^9 gives N=54 and M=13927088038000424013197912834997965152731. Exact P(1)=4583108660496164792973723743143716796875, consistent with the lower bound. The c_(N-1) value is -29083291346742052761708292245853 (nonzero). The first six terms starting at u_(N-1) are 1,54,8775,426240,40990104,1846357605; direct recurrence computation confirms the reverse-index convention. This is a genuine source-format recurrence with local top credit 1 and period-one nondegenerate root quotient. The general proof does not depend on this fixture.

## Three fresh archival transfers

- [THM-2462 mixed-radix root-phase orbit universality](https://github.com/eliottcassidy2000/math/commit/16caced745c530abbe8e0c72a7cc76615c4e1f61): a divisibility chain pays separate digits without changing earlier marks. Here its arithmetic analogue is literal orbit-capacity completion along proper divisors.
- [S20gi paired staircase tilings of a square](https://github.com/eliottcassidy2000/math/commit/e8204afe6d7d1f2864cecf83e448db1db3cfbbd9): the two disjoint triangular counts fill an actual square, not merely its diagonal. Here the recurrence order N=R m is an actual square-scale root-by-multiplicity carrier; the impulse makes every slot necessary.
- [S233 Galois fixed orbit-product obstruction](https://github.com/eliottcassidy2000/math/commit/d88f8f77724b48891082ab0f48b5020d864a63d9): Galois equivariance and a fixed quantity can obstruct a different local read. Here the commutator fixes torsion ratios, and 2-transitivity forces their collapse; no Jacobian or GMC conclusion is imported.

Source pins unchanged; no Lean rebuild performed. This connects local candidate construction to a precisely realized recurrence and its true coefficient budget/period, not a verification of the complete arithmetic theorems or a global absolute shtuka.
