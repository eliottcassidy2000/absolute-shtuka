# Project03 common-apex port chain: exact four-periodic circuit and plateau run decoder

For the common-apex D-basis bank used in the [ten-per-forty-seven compiler](https://github.com/eliottcassidy2000/absolute-shtuka/blob/10e5bcbd3855df5e7a56fec938edd5f769b868cc/research/heraclitus-project03-tiered-apex-ten-per-forty-seven.md), the saturated port quotient has a closed single-start code. This does not improve the current density bound, but gives an exact physical variant decoder and identifies the unique extra parity circuit instead of treating a growing bank as an arbitrary collection of columns.

In F2[[t]], put A=1+t³/(1+t), G0=1,G1=A,G2=A² and
    G_(l+3)=(A+t)G_(l+2)+At G_(l+1)+t³ G_l.
All operations are in F2. Set H_l=G_(l+1)+G_l and C=A+t+1. Factoring the characteristic polynomial gives (z+1)(z²+Cz+t³), so
    H_(l+2)=C H_(l+1)+t³ H_l,
    H0=A+1, H1=A(A+1).
The valuation of C is 1, and v(H0)=v(H1)=3. Then v(H2)=4, inductively v(H_l)=l+2 for l>=1. No cancellations occur.

## Unique shifted-column counts

For 1<=l<k, v(G_l+G_k)=l+2 by the distinct increasing H valuations. G0+G1 has valuation 3, G0+G2=(A+1)² has valuation 6, and G0+G_l for l>=3 has valuation 4. Thus at width w the exact number of unique unshifted responses using all ports is
    1,1,1,2,3,4 for w=1,...,6,
    w-1 for w>=7.
All ports l>=w-2 coincide modulo t^w. Every shifted column t^i G_l has first nonzero degree i, so counting independently across starts gives the exact number of nonzero distinct columns
    N(w)=w(w-1)/2-3, w>=6.
This explains 250 at w=23, 297 at 25 and 348 at 27 without enumerating physical arcs. The formula describes the saturated bank; a smaller finite port set might not reach it.

## A four-periodic circuit

For w>=7 retain the distinct unshifted columns G0,...,G_(w-2). The rank is w-2: G1 and H1,...,H_(w-3) are independent by triangular valuations and span the constant direction plus all degrees 3,...,w-1; G0 belongs to this span. There is exactly one nonzero binary relation.

Here is an all-depth closed formula:
    G0+G1 = sum_(l>=1, l=0 or 1 mod4) H_l    in F2[[t]].

To prove it put J_k=H_(4k)+H_(4k+1). The fourth power of the two-dimensional recurrence has trace C^4 and determinant t^12, so J_(k+2)=C^4 J_(k+1)+t^12 J_k. The sum converges because H valuations increase. Consequently
    (1+C^4+t^12) sum J_k = J0+J1+C^4 J0.
Now J0=(A+1)². Expanding H4,H5 gives
    (J1+(1+C^4)J0)/H0
       = C³(1+t+t³)+(A+1)(1+C²t³+t^6)=0.
For the last identity substitute C=t(1+t+t²)/(1+t), A+1=t³/(1+t); after multiplying by (1+t)^3/t³ its numerator is
    (1+t+t²)³(1+t+t³)+(1+t)²(1+t^6)+t^5(1+t+t²)²=0
by expansion in F2[t]. The series multiplier has constant term one, so sum J_k=0, proving the displayed circuit.

Write c_l=1 for l=0,1 mod4, otherwise zero. At finite w truncate at l=w-3. The unique circuit in port coordinates has coefficient 1 at port 0, 0 at port 1, c_(l-1)+c_l at ports 2<=l<=w-3, and c_(w-3) at the last port w-2. Thus interior even ports are selected, with an exact endpoint correction. Let its weight be R(w); it is even since all columns have constant term one. Outside the circuit every coordinate is forced, inside it one may use either of two complementary choices. The exact single-start repair generating polynomial on the span is
    (1+z)^(w-1-R) [ sum_(j<R/2) binom(R,j) z^j
                       +(1/2) binom(R,R/2) z^(R/2) ].
In particular the radius within the single-start span is w-1-R/2. For w=23,25,27,48,52,53 the circuit weights are 12,12,14,24,26,26 and these radii are 16,18,19,35,38,39. This is not the radius of the whole shifted bank, which is much smaller.

## Exact plateau menu decoder

More useful for future two-batch searches: fix one start with residual prefix width p>=7, and full residual width w>p. All equal-prefix variants G_l for l>=l0=p-2 have distinct full responses until w-2 and then coincide. Put d=w-p and use the triangular tail basis H_(l0),...,H_(w-3). The representative G_(l0+u), u=0,...,d, differs from G_l0 by the initial segment of that basis of length u.

For desired prefix parity epsilon and target tail difference word c_0,...,c_(d-1) in this basis after subtracting epsilon G_l0, the unique selected DISTINCT response subset has indicator
    x_0=epsilon+c_0,
    x_u=c_(u-1)+c_u (1<=u<d),
    x_d=c_(d-1).
Hence its exact cost is
    |epsilon-c_0| + sum_(u=1..d-1)|c_u-c_(u-1)| + c_(d-1).
All repeated equal full responses may cancel; this formula gives the at-most-budget optimum for a single prefix plateau with fixed start. The number of possible tail outputs at cost <=s is exactly sum_(j<=s, j=epsilon mod2) binom(d+1,j). In particular one prefix edit has d+1 alternatives, not an independent d-bit free tail. This is a causal Ferrers/staircase decoder that can compress exact menu enumeration. Multiple starts can interact and are not priced simply by adding these local radii.

## Tests and older mechanisms

All widths 7..257 checked by exact BigInt series truncation for the unique circuit and distinct-column count, including representative finite weights above. The polynomial identity was also expanded directly over F2.

* [64 tilings to 27 Paley vertices](https://github.com/eliottcassidy2000/math/blob/5bb534e6cb16c0c35401414a1089bf18765aee76/05-knowledge/results/cauchy_64_tilings_27_paley_four_vertex_catalan_dictionary_20261212.md) preserves named marked toggles prior to quotient. The port circuit here is a literal relation among physical responses; equal short syndromes alone cannot identify those responses.
* [Three-sheet fractional trade](https://github.com/eliottcassidy2000/math/blob/e1642a6dd7aba3a68e06b068203989611121a0fd/research/mixed_prime_quarter_cost_three_axis_trade_20261214.md) prices prefixes rather than marginal sums. Here the initial-segment H coordinates invert by adjacent differences, giving the exact cost of a named plateau.
* [Finite Grassmann third escape shell](https://github.com/eliottcassidy2000/math/blob/de57d6d5491bb4e16332bbf692a830bbc5005a6c/research/grassmann_full_plane_arc_third_escape_census_and_low_shell_separation_20261214.md) distinguishes the full distance shells from an aggregate observation. The single-start weight polynomial gives all radius shells of the one-circuit quotient exactly.

No Lean source or characteristic constraint is modified; this is the already established binary determinant-response chart.
