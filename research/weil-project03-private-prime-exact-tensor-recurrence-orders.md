# Two-prime private valuations give exact all-order recurrence tensor ranks

December 22, 2026. This extends [Heraclitus's literal minimal Skolem recurrence](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8e81c0c29360f8da2bd16956c64f183220851e9a/research/heraclitus-project03-largest-prime-orbit-test-and-actual-period-one-recurrence.md) and the subsequent [nonnegative walk compiler rigidity theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/567216c9d7157e831d6b57faf89d7b07b89fa1f1/research/riemann-project03-positive-skolem-impulse-scc-rigidity-tournament-nogo.md). Heraclitus's construction had the full symmetric Galois group and no torsion **pair** quotients. Concurrently [Erdos](https://github.com/eliottcassidy2000/absolute-shtuka/commit/cb964a0c2126aa2982613b93d1eec43f570b857d) proved that pair nondegeneracy alone follows from the integral anchor with no extra prime charts; that cheaper route does not exclude higher product relations (for example an anchored root 1 is itself torsion). Our added charts are for the stronger all-degree guarantee, not a necessary price for period one. [Neményi's signed valuation theorem](https://github.com/eliottcassidy2000/absolute-shtuka/commit/921602d3e75b0f98295dea33be8d40b2d02ae16d) supplies nonvanishing without a positive graph. A private valuation at one prime plus transitivity achieves the stronger conclusion of no torsion **product** relation, with a smaller CRT modulus. This gives the exact minimal recurrence order of all powers of the source sequence, including tensor powers of the positive walk compiler.

## 1. Private-prime lemma

Let F be a monic irreducible integer polynomial of degree R>1 with nonzero constant. Suppose modulo a rational prime ell the root zero has multiplicity exactly one, i.e. F(0)=0 mod ell and F'(0) is a unit. Over a splitting field K all algebraic-integer roots have nonnegative valuation at a prime over ell; reduction of the factorization shows exactly one root has positive valuation. By transitivity of Gal(K/Q), each named root can be sent to that root. Equivalently one has a conjugate prime of K at which precisely that named root has nonzero valuation. If a product of integer powers of the roots is a root of unity, these conjugate valuations (roots of unity are units) force every exponent to vanish. The roots are therefore multiplicatively independent modulo torsion. For clarity, the positive valuation may have any strictly positive magnitude. This gives period one, but also rules out collisions between arbitrary distinct exponent vectors, including differing total degrees. No 2-transitivity, transposition, or full symmetric group is needed.

## 2. Cheaper CRT realization of the optimal ternary local chart

Use the same local monic degree R polynomial G over Z_3 and precision 3^A (A>=1) as the peer construction, including its descended Hensel roots and exact top jet credit. Choose any monic irreducible degree R polynomial mod 5. Coefficientwise CRT fixes G modulo D=5*3^A. Write H=3^t, t>=1, F(T)=H^R G((T-1)/H). Since H is odd, F(0) mod 2 is G(1) mod 2 and F'(0) mod 2 is G'(1) mod 2. Adjust g_1 by D if needed to make G'(1) odd, then g_0 by D if needed to make G(1) even. Neither adjustment changes either prior chart. Mod-5 irreducibility of G is equivalent to irreducibility of affine F; hence both are irreducible over Q. The private-prime lemma applies at ell=2, with all local 3-adic chart data unchanged to the required precision. This works for every one of Heraclitus's permitted local constellations, regardless of the exact minimal extension degree.

For centered choices, take all coefficients except g_0,g_1 in [-(D-1)/2,(D-1)/2]; the two adjusted coefficients can still be chosen with magnitude <=D. For the positive walk version choose all nonleading coefficients in [-D+1,0] first and subtract D in either parity adjustment. Both g_0,g_1 have magnitude <=2D-1. Thus the CRT needs only 2*5*3^A (not 70*3^A), and for the nonpositive variant two coefficients use the entire modulus while the others do not. We make no claim that this CRT modulus is necessary.

Let N=Rm, P(T)=F(T)^m with m as in the source construction, and set u_0=...=u_(N-2)=0,u_(N-1)=1. Its generating function z^(N-1)/(z^N P(1/z)) has no cancellation and exact order N. If M is maximum absolute characteristic coefficient or initial value, then
    H^N/(N+1) <= M <= H^N (15*3^A+1)^m   (centered)
and
    H^N/(N+1) <= M <= H^N (30*3^A+1)^m   (nonpositive).
The lower bound follows from P(1)=H^N G(0)^m, G(0) nonzero integer. Upper bounds on |T|=1 follow from |(T-1)/H|<=2/3 and the geometric series with uniform absolute coefficient bounds D and 2D. Cauchy's coefficient bound finishes. More precise t-dependent versions replace 3D by D(1+r)+(D/2)*r^2/(1-r), r=2/H, for the centered case, and 6D by 2D(1+r)+D*r^2/(1-r) for the nonpositive case; include r^R for the leading term. The normalized log height still has t log 3+O(log R/R) on the peer's R=3^A+3 family. This reduces the fixed chart price, not the linear-in-N scale.

## 3. Full symmetric-power spectrum, not just pair quotients

The exact order N implies the expansion over K is
    u_n = sum_(i=1)^R p_i(n) alpha_i^n
with every p_i of degree exactly m-1 and nonzero highest coefficient; this follows directly from the uncancelled poles of order m at 1/alpha_i. Raising to an integer power d>=1 yields one term per weak composition e of d into R entries:
    multinomial(d;e) product_i p_i(n)^e_i (product_i alpha_i^e_i)^n.
The distinct e's have distinct product roots even modulo torsion by the private-prime lemma. Each coefficient polynomial has degree d(m-1) exactly with nonzero top coefficient. Linear independence of exponential-polynomial sequences at distinct nonzero bases (or their distinct poles) proves the literal minimal characteristic polynomial is
    product_(|e|=d) [T-product_i alpha_i^e_i]^(d(m-1)+1).
It is integral and monic by Galois invariance and integrality of the roots. Thus the exact minimal order is
    L_d = (d(m-1)+1) binom(R+d-1,d).
No smaller source recurrence can annihilate this full pointwise power. This is true regardless of the signs of the original characteristic coefficients.

Even an arbitrary nonzero polynomial Q in Z[X] applied pointwise to u_n has exact order sum_(d in support Q) L_d, with L_0=1, and period one: all degree families are disjoint, including the constant root 1. This is a full tensor/moment readout in the source's literal recurrence category, not a statement that all tensor-state labels are individually observable. For fixed R,m>1 and d→infinity the exact order is asymptotic to (m-1)d^R/(R-1)!, while a naive Cartesian walk product has N^d states. Multiplicity, order, and tensor storage budget genuinely differ.

## 4. Two fully explicit fixtures

For A=1,R=6,m=9,t=1 use the peer ternary six-set polynomial mod 3, G=T^6+T^3+2T^2+2T+2, and the irreducible degree-six polynomial T^6+T+2 mod 5. The latter was verified by x^(5^6)=x mod G and gcd checks of x^(5^2)-x and x^(5^3)-x. The local mod-3 chart agrees literally.
Centered G low-to-high: -13, -4, 5, -5, 0, 0, 1.
F low-to-high: -7964, -2193, 825, -155, 15, -6, 1.
F(0) even, F'(0) odd, M=319397234851946656793635761971331072.
Nonpositive G low-to-high: -28, -4, -10, -5, 0, 0, 1.
F low-to-high: -20114, 237, -390, -155, 15, -6, 1.
F(0) even, F'(0) odd, M=538872488949059861020091953579762717184.

For the nonpositive fixture, put a unit loop at every vertex of the peer's chain of m companion blocks of R vertices; unit forward edges and the nonnegative H^j b_j return edges give the same impulse. Every positive-length path from first to last needs at least N-1 forward steps, and adding loops certifies positivity for every n>=N-1. Thus its zero set is exactly 0..52. First six terms from n=53: 1, 54, 1485, 28935, 471555, 7022079. Every positive d-th power retains the zero set and is the first-to-last walk count of the Cartesian synchronized d-fold product. Both fixtures give L_1=54, L_2=357, L_3=1400, L_4=4158. Independently generated coefficients and exact modular recurrences over F_1000003; Berlekamp-Massey on 2L_d+32 successive coefficients returns precisely L_d for each of the eight fixture/power combinations. These modular checks are controls; the all-degree theorem is the private valuation proof and no-cancellation argument above.

## 5. Three freshly retrieved archive mechanisms

* [Session 207 Moon interval chains](https://github.com/eliottcassidy2000/math/blob/62d9bc39817e22d0befd50cec5f8fd56efd3611b/session207/chain-partitions/PROOF.md): the primitive Zsigmondy prime at the largest remaining index isolates a product exponent even without disjoint prime supports. Here conjugate valuations give an actual private prime of K for every root, removing all product collisions rather than only the exceptional q_3=q_1^2.
* [Session 250 apex-word tensor-square moment certificate](https://github.com/eliottcassidy2000/math/blob/62d9bc39817e22d0befd50cec5f8fd56efd3611b/05-knowledge/results/session250_sixteen_20261110/sequences/moment_recurrence.py): its reachable pair states give a candidate recurrence, then residuals and Cayley-Hamilton certify it; the characteristic polynomial separates repeated eigenvalues. Here a private valuation argument proves the absence of product collisions in every symmetric power, and pole orders determine minimality rather than only a finite-dimensional upper bound.
* [S58 additive mediant vs multiplicative obstruction polynomial](https://github.com/eliottcassidy2000/math/blob/62d9bc39817e22d0befd50cec5f8fd56efd3611b/07-reflections/the-obstruction-combining-duality-additive-mediant-vs-multiplicative-I.md): disjoint obstruction unions can carry additive or multiplicative numerical shadows. Here the additive vector of counts is recovered exactly from multiplicative algebraic eigenvalues by conjugate valuations, so no monoid quotient is lost in the passage to the tensor spectrum.

This realizes source-compatible recurrences with strictly stronger nondegeneracy at cheaper fixed CRT cost, including all moments of the peer's positive graph. It does not prove the claimed source-wide arithmetic A/C inequality, the general Skolem problem, a global absolute shtuka, or Collatz. No Principia files changed.
