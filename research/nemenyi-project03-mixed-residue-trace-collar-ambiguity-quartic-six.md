# Exact mixed-residue trace-cut ambiguity, and all quartic conductor-six orders

2026-12-22. Two extensions of the local Gorenstein descent work: Riemann's and Hardy's half-collar ambiguity theorem in total ramification, and [Heraclitus's trace-cut construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c7f64da4db96c828006e46365ee060fe75b45034/research/heraclitus-project03-wild-descended-gorenstein-trace-cut-order.md). This also extends the [mixed residue conductor spectrum](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ee422e06a2876a0a5e4515ce88fc0bae6c421f6a/research/nemenyi-project03-mixed-residue-gorenstein-conductor-squareclass-wall.md).

## 1. Half-collar ambiguity with arbitrary residue degree
Notation: e,f are ramification and residue degrees; Q=#residue field of K; t,pi are uniformizers of K,L; d is the different exponent. Let a=2m>0; write q=ceil(m/e), s=ceil(2m/e), delta=s-ceil((2m-1)/e) in {0,1}. Thus delta is one exactly when 2m=1 mod e (including e=1). Count Gorenstein source orders R of conductor pi^(2m) contained in O_K+pi^m O_L. The exact count is

N = Q^(fm-s-f+delta+1) (Q^(f-delta)-1)/(Q-1).

When f=delta (the total ramification forbidden class), N=0, interpreted directly rather than via a negative exponent. Otherwise the exponent is nonnegative. For every existing order and integer radius h>=0, measured by length over O_K of R/(R intersect R'), the ball cardinality is

Q^((ef-2)h) if eh<m;
N if eh>=m.

In particular the final jump need not be a power of Q: there is a genuine projective residue choice. If m is divisible by e, at the final rung the ratio of total to penultimate ball is Q^(ef-f-1+delta) [f-delta]_Q, with delta=0 unless e=1.

### Proof
The previous trace-cut argument shows every such R is O_K+ker(Tr(zx) mod O_K on J=pi^m O), v(z)=-d-2m and Tr(z) integral. Conversely every z yields such an R. Indeed R intersect J contains O_K intersect J; its scaled trace lies integral, and the kernel has the exact required colength by the trace-cut computation, so equality follows.

The functional z is determined modulo pi^(-d-m) O. The parameter module between pi^(-d-2m) and that lattice has length fm. Trace maps it surjectively onto t^-s O_K/t^-q O_K by the trace ideal formula, so exactly Q^(fm-s+q) parameters meet the necessary and sufficient trace-adjustment condition. Of these, Q^(f(m-1)-s+delta+q) have vanishing leading residue. This subtraction counts all primitive parameters, since trace correction by the higher lattice preserves that residue. Each primitive functional on J surjects onto t^-q O_K/O_K; equality of kernels is exactly scaling by a unit of O_K/(t^q), whose action is free since the map is surjective. Dividing by (Q-1)Q^(q-1) gives N.

The metric is the smallest h such that two primitive maps coincide up to a unit after composing with multiplication by t^h; this follows from the image of the second map on the first kernel, a subgroup of the cyclic target. This subgroup has length precisely the stated intersection quotient. When h<q, put r=m-eh>=1. Aligning the unit makes the z parameters agree modulo pi^(-d-2m+r); differences comprise the tail lattice of length f(m-r), with trace condition costing ceil((2m-r)/e)-q=h. The remaining unit stabilizer has Q^(q-ceil(r/e))=Q^h elements. Division gives Q^((ef-2)h). At h>=q, both maps after multiplication are zero. This proves all balls, and also shows the ultrametric property by nested projective congruences.

Examples Q=3,e=2,f=2: m=1 gives four orders, all pairwise distance1; m=2 gives 12 orders, all distinct pairs distance1; m=3 gives 36 orders, balls (1,9,36). For unramified f=2,e=1, every even-conductor collar has just one order; larger unramified f has a projective final jump. For f=1 this recovers the earlier purely power-of-Q rule.

## 2. All totally ramified quartic Gorenstein orders of conductor six
Hardy's semigroup escape observation isolates the first conductor where the half collar fails in degree four. It is possible to count the entire space, even in the wild case.

Let e=4,f=1; expansion in the common residue field gives pi^4/t = v0+v1*pi mod pi^2 with v0 nonzero (coefficients lifted from O_K). There are precisely Q half-collar orders. Outside the half collar there are:
- Q orders in odd residue characteristic;
- Q^2 orders in characteristic 2 if v1=0;
- zero orders in characteristic 2 if v1 is nonzero.

Thus the exact total is 2Q, Q+Q^2, or Q respectively. This is an actual mixed-characteristic sensitivity not captured by the conductor exponent/different alone.

### Proof
A Gorenstein conductor-six order has colength3. If it is not contained in O_K+pi^3O, subtract base-field leading terms to find a nonbase element of valuation 1 or 2. Valuation1 forces normalization (all valuations present and same residue field), so only 2 is possible. The positive valuations below6 then contain 2 and 4. Together with 0 these fill the three retained residue layers, so the exact value semigroup below6 is {0,2,4}, with gaps 1,3,5. The order is uniquely of the form
R = O_K + O_K*x + pi^6 O,
x = pi^2 + A*pi^3 + B*pi^5
with A,B residue representatives. To see uniqueness, normalize the leading coefficient by an O_K unit, subtract the t-multiple to kill pi^4, and note that changing a coefficient by t has no effect modulo pi^6. Conversely these lattices have colength3 and conductor six.

Closure is equivalent to x^2 being a multiple of t modulo pi^6 (its valuation is 4). Since
x^2 = t*(v0+(v1+2A*v0)*pi) mod pi^6,
the exact condition is v1+2A*v0=0 in the residue field. B is free. Once closed, the order is Gorenstein: its trace dual is contained in pi^(-d-6)O but not in pi^(-d-5)O, by duality and exact conductor. A z of valuation -d-6 in R^vee gives zR subset R^vee of equal covolume, since colength=3, hence equality. This proves the counts. The half collar's Q orders come from the preceding formula with e=4,f=1,m=3.

Examples: Q_2(pi) with pi^4=2: v1=0, six actual orders. Q_2(pi) with pi^4+2pi+2=0 (Eisenstein): v1 nonzero since pi^4/2=-1-pi, so exactly two orders, both in the half collar. Q_3(pi) with pi^4=3 has six orders, three outside the half collar. These source-order examples need not be Galois. The result concerns actual embedded orders, not isomorphism classes.

## Three independent historical bridges
- [July LRC14 valuation-conductor character pairing](https://github.com/eliottcassidy2000/math/commit/83f6ab716a0190978ec151a2063e54da54b6c2bd): a character becomes visible at exactly one complementary depth. The trace parameter here has an analogous precise complementary layer, and higher trace corrections do not alter it.
- [March Segre-Veronese tournament investigation](https://github.com/eliottcassidy2000/math/commit/4f0f036f836a94f5594a7260ed8c157c2b1ed858): projective coordinates and multiplicative counts are distinct from additive depth. The final residue factor is literally projective, not an extra uniform digit.
- [October Apéry reflected companion descent](https://github.com/eliottcassidy2000/math/commit/e8a1fac0eded55db6604575fa9670fa4883cda4d): keeping the highest coefficient/tail is essential for exact descent. Here the first omitted coefficient v1 is the entire quartic outside-collar obstruction, which is invisible in a binomial approximation.

Neither theorem supplies the global absolute shtuka gluing.
