# Simultaneous three-sector carry splitting for e=2

18 December 2026. This follows the actual [source local-jet valuation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/044fe39d1814ea6151dd117dcacbbbd2d04f08cb/sources/heraclitus-original-witt-local-jet-valuation-and-first-cancellation.md), [depth-three basis](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8383e2be21273facf92cdd0b1a78efcfe56d2db1/sources/heraclitus-original-witt-depth-three-local-normal-form.md), and [first-tail intersection](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ee8024b46efd4ea8bc2de6cfc03d20d8ef27661f/sources/riemann-original-witt-simultaneous-first-tail-three-sector.md). The target is the simultaneous w530030 tests from [M01690](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M01690.lean#L15-L37) and the three actual sector matrices from [M34780](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M34780.lean#L14-L37).

## The common nonlinear change of variables

Let p be odd, e=2. Write head variables x,y and first tails a,b. The first tail of Witt addition is a+b+C(x,y), where C=((x^p+y^p)-(x+y)^p)/p reduced modulo p. Split C=A+B by allocating each monomial x^i y^(p-i) to A if i>p/2 and B otherwise. Put a'=a+A,b'=b+B.

This is a polynomial automorphism homogeneous in source weighted degree (heads 1, tails p). It preserves the identity-sector monomial valuation of weights (2,p) on (x,a): A has value at least p+1. The inverse shift preserves it too. Similarly B preserves the swap-sector valuation. In the third sector the first two adapted coordinates are EXACTLY x+y,a'+b', not approximations to Witt addition. Consequently all three simultaneous tests on the first two digits are ordinary weighted monomial tests, in one common repaired coordinate system. This holds in every total degree and for every raw threshold G when m=1. It is not a claim that the original a,b coordinates have linear shear.

At m=2 and G<=2p^2 it holds on the entire six-coordinate carrier as an extended ideal: U2 has weight zero; the first cancellation U0^(p^2)U2-c U1^(2p) has tied weight 2p^2. Thus no relation or cancellation can affect values strictly below G. The sector ideal is generated purely by U0^i U1^j with 2i+pj>=G. Its extension to both second tails is independent of their change-of-coordinates polynomial. The proof uses the pinned depth-three no-cancellation basis (or its leading residues). At G>2p^2 this simplification is not justified.

This covers r=2 in the source certificate provided the e=1 threshold is nonpositive and the individual slot degree caps do not bind. The change preserves total degree, NOT the separate original slot degrees. A cap at least the entire total degree is sufficient. Binding caps must be pulled back explicitly.

For e>=3, the same universal split argument cannot preserve all first-tail valuations: to protect weights (e,(e-1)p), A must have x-order >=ceil((e-1)p/e) and B the analogous y-order. Any carry term with both exponents below that integer is unassignable. All mixed binomial carry coefficients are nonzero mod p; such a term exists for p>=5,e>=3. This is a sharp obstruction to this particular additive shift, not to other nonlinear repairs.

## Exact Pascal rank formula, all degrees

In the common repaired coordinates decompose by (head degree H, tail degree J). A basis is x^i y^(H-i) a'^j b'^(J-j). Put W=2H+pJ. For a common raw threshold G the first two sectors leave the set S={(i,j): G<=2i+pj<=W-G}. For the third sector use u=x+y, v=y, c=a'+b', d=b'. The rows indexed (k,l), 0<=k<=H,0<=l<=J,2k+pl<G are the forbidden coefficients. Their matrix against S is

    M[(k,l),(i,j)] = (-1)^(i+j-k-l) binom(i,k) binom(j,l) mod p.

Signs are removable row/column gauges. The exact simultaneous dimension is |S|-rank_Fp M. Sum over H+pJ=D. At depth three and G<=2p^2 convolve with the two second-tail variables, whose generating function is (1-z^(p^2))^-2. This bypasses full Witt polynomial expansions, and Lucas digits supply a direct Rule-90-like Pascal read bank. The three-sector issue is now one explicit rank problem for this range.

At G<=2, each condition is just the ideal of one of the three paired lines. On repaired four variables all degree-0 and degree-1 restrictions have cokernel dimensions 2 and one per weight-1/weight-p direction, respectively; in ordinary degree >=2, multiplying two linear forms vanishing on the other two planes gives arbitrary restrictions to the chosen plane. Thus the Hilbert series of the intersection is exactly

    1/((1-z)^2(1-z^p)^2) - 3/((1-z)(1-z^p)) + 2 + z + z^p.

This first small-order case is compatible with Riemann's first-tail formula.

## A genuine higher-tail characteristic-p patch

All odd p, H=p, J=3, G=2p: exact dimension TWO in this block. Write a',b' as a,b here. The basis is

    F = x^p b^3 + 3 y^p a^2 b + 2 y^p a^3,
    Q = x^p a b^2 - 2 y^p a^2 b - y^p a^3.

Indeed the first two sectors allow 2p<=2i+pj<=3p. Each interior head exponent i=1,...,p-1 occurs with exactly one tail exponent j=1 or 2. The forbidden tail-zero coefficient in the third sector (substitute a=-b) must be divisible by (x+y)^p. Its head degree is p; by Frobenius it therefore has no interior head coefficients. The remaining four terms are x^p b^3,x^p ab^2,y^p a^2b,y^p a^3. The tail-zero equation imposes one independent relation; the first-tail equation another, because its coefficient is a combination of x^p,y^p and must vanish on x+y=0 (then it is divisible by (x+y)^p). All higher tail coefficients automatically have order >=2p. The two displayed directions pass both equations. This is a characteristic-p coherence mechanism rather than merely a match of dimensions.

Concrete p=5: total degree 20, raw cut 10, the complete four-variable homogeneous intersection has dimension 25, of which this repaired bidegree contributes 2. Exact ranks for p=5 at D=10,15,20,25,30,35 respectively, columns G=1,5,10,15,20,25:

    10  17   5   0   0  0 0
    15  48  30   1   0  0 0
    20 100  76  25   0  0 0
    25 178 148  79   5  0 0
    30 287 251 167  58  1 0
    35 432 390 291 153 31 0

Replay: for every H=D-pJ iterate i=0..H,j=0..J; construct S and low rows by the two inequalities above. Fill with binomial products modulo p and eliminate nonzero pivots. The dimensions above were computed in exact integer modular arithmetic. Explicit Frobenius patch independently checked by row reduction over F3,F5,F7,F11,F13. This is the actual source three-sector intersection in the stated cut window, not the final simultaneous certificate with binding original degree bounds, general e or the order-75 case.

## Archive mechanisms

* [Rooted Ferrers matrix DFS](https://github.com/eliottcassidy2000/math/commit/8d7f51a4ccf60134c33bc803f70bea8c6d4bc1b7): keep the shuffle and the boundary path separately; here the column bank and forbidden row bank cannot be replaced by their counts.
* [Connected hypergraph Euler inversion](https://github.com/eliottcassidy2000/math/commit/958fae2fd8742f01df719ae1af3121f034bdf0ad): connected species versus total species; our free second-tail variables give an honest product factor only below the first cancellation cut.
* [Harmonic Petersen complement and signed frieze transport](https://github.com/eliottcassidy2000/math/commit/033e1df3ea2e2488998b602afd625df4d42d25e6): one marked frame picks a canonical K3,3 reduction, not a K5 matching. Likewise a common carry repair is stronger than matching three separate ranks; it retains the actual coordinate changes.
