# Wild Gorenstein trace-cut: multiway intersection law and the first noncollar strata

2026-12-22. This extends [Heraclitus's wild half-conductor theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c7f64da4db96c828006e46365ee060fe75b45034/research/heraclitus-project03-wild-descended-gorenstein-trace-cut-order.md), Hardy's and Riemann's normalized parameter/ball formula, and Hardy's first escape semigroups. All statements concern actual local orders, not global shtuka descent.

Let L/K be totally ramified of degree n, A=O_K, O=O_L, t,π uniformizers, residue size Q, different exponent d. The source conductor is 2m>0, 2m not congruent to 1 mod n. Write h=ceil(m/n), H=ceil(2m/n). We use the elementary trace-ideal formula Tr(π^s O)=t^floor((s+d)/n)A and trace duality.

## 1. A common named chart for every overlap

Put J=π^m O/π^(2m)O and B=image of t^h A. The half-conductor collar modulo A+π^(2m)O identifies with J/B. Choose the valuation basis of π^m O with valuations m,...,m+n−1, taking y=t^h at valuation nh and x=π^v at v=2m−(h−1)n−1. Both marked valuations are in this interval, distinct because 2m≠1 mod n. A basis with one element per distinct valuation modulo n is integral and diagonal for every ideal layer (valuation of a sum is its unique minimum). At each valuation j the cyclic factor of J has length max(0,ceil((2m−j)/n)). Removing y kills B and removing x splits off the distinguished anchor A/t^h. Thus
J/B = C ⊕ D, C=A/t^h, D=⊕_(j in [m,m+n−1] except nh,v) A/t^e_j, e_j=max(0,ceil((2m−j)/n)).
The omitted lengths are H−h and h. The total length of D is m−H.

Every Gorenstein order of the given conductor in the collar is A+ker Tr(z·), as in Heraclitus's theorem; z has valuation −d−2m. On x the trace value has exact denominator t^h, because raising z's valuation by one crosses the trace-ideal jump. Conversely any functional on J/B whose value on x has exact denominator t^h comes from such a z by the perfect fractional-ideal trace pairing. An integral Tr(z) representative can be chosen precisely because the character kills t^h, allowing adjustment by π^(−d−m)O. Normalize the anchor value to t^(−h) modulo A by a unit. All remaining parameters are arbitrary characters χ:D→C under C≅t^(−h)A/A. Each actual order is the graph {(-χ(u),u):u∈D} modulo A+π^(2m)O. These graphs have distinct kernels and all give actual Gorenstein orders by the trace-cut pairing and colength calculation. The standard count Q^(m−H) and pairwise ball law follow.

Now for ANY collection χ_0,...,χ_s, define W=span_A{χ_i−χ_0} inside Hom_A(D,C). The whole intersection and additive sum are orders (all nonbase representatives have pairwise products in π^(2m)O). The graph intersection over R_0 corresponds exactly to Ann(W)⊂D. By exact finite module duality,

**length R_0/(∩ R_i) = length W**, whereas **length (Σ R_i)/R_0 = max_i length im(χ_i−χ_0)**.

Proof of the second formula: subtract graph χ_0 from every other graph at the same u. Each difference lies entirely in the anchor C. Since C is cyclic, the sum of their images is the largest image ideal. The first follows because the pairing D×Hom(D,C) is perfect (all cyclic lengths of D at most h), hence length D/Ann(W)=length W. These arguments also show every submodule W occurs for a family, and the least number of added charts realizing it is dim_(A/t) W/tW. All intersections together form an inclusion-reversed copy of the submodule lattice of D^∨; the intersection of *all* orders is A+π^(2m)O. This is more information than the complete pairwise metric, and independent of the different.

Explicit smallest illustrative examples:
- n=5,m=4,Q≥3: h=1, D=k². Families 0,e1,2e1 and 0,e1,e2 have all pairwise distances 1, but joint intersection indices Q and Q².
- n=5,m=5,Q=2: h=1,D=F2³. There are eight actual trace-cut orders. The four charts at 0,e1,e2,e1+e2 and at 0,e1,e2,e3 have all six pairwise distances 1, but their joint intersection indices are 4 and 8. The former is an affine plane and the latter an affine tetrahedron. Both have the same total additive sum. This gives a literal four-chart obstruction to replacing gluing by pairwise distances. These examples apply to every total degree-five extension with the chosen residue size, wild or tame where such an extension exists.

## 2. Exact first noncollar order counts, including wild quartic

We can classify every Gorenstein source order of conductor six for n≥2, and conductor eight for n=5. A conductor a order of colength a/2 is Gorenstein: its trace dual lies in π^(−d−a)O, and some element z has valuation exactly −d−a (else dualizing would put π^(a−1)O inside the order). Since z is trace-integral on R, zR⊂R^vee and equal covolumes force equality. Conversely Gorenstein implies that colength by the conductor formula. The valuation semigroup contains n and has exactly a/2 gaps below a, by the common residue field. Every semigroup layer of an order present from c onwards implies π^cO⊂R by successive leading-term subtraction and completeness. In particular conductor six with a nonbase valuation below three forces retained val2 and val4, gap set {1,3,5}; val1 would force maximal order. For n=5 conductor eight, val2 is excluded by <2,5>, whose conductor is4. The only noncollar possibility is val3, forcing val6, with retained 0,3,5,6 and gap set {1,2,4,7}.

For n=4, conductor six, choose a residue representative system in A and x=π²+απ³+βπ⁵ modulo π⁶. Every noncollar order is uniquely A+Ax+π⁶O: normalize the leading coefficient at2 by an A-unit, subtract an A multiple of t of valuation4, and retain the two coefficients α,β. Since tx lies in π⁶O, residue-level choices suffice. Conversely such a module has colength3 and conductor6. It is a ring iff x² is in A+π⁶O: its valuation is4, so only the base-field val4 layer can contain it. Write a unit multiple of t as π⁴+γπ⁵ modulo π⁶ with γ in the residue field (leading coefficient normalized). Then
x²≡π⁴+2απ⁵ mod π⁶, so the one constraint is 2α=γ in k; β is free.
If residue characteristic ≠2, there are exactly Q extra orders. In characteristic2, there are Q² if γ=0, and zero otherwise. In the latter case γ≠0 is equivalent to d=4: write the Eisenstein polynomial π⁴+a3π³+a2π²+a1π+a0=0. The normalized t coefficient at π⁵ comes from a1π; it is nonzero exactly when v_L(a1)=4. The monogenic different formula d=v_L(f'(π)) then gives d=4, since all other derivative terms have valuation≥6; when v_L(a1)≥8 all terms have valuation≥6. For Galois quartic in residue characteristic2, both initial ramification groups have order4, so d≥6, hence the Q² branch always occurs. Adding the Q collar orders gives:
* tame/odd residue characteristic: 2Q;
* dyadic Galois quartic (indeed any d>4): Q+Q²;
* dyadic quartic d=4: Q.

For n≥6 conductor six, base uniformizer has valuation≥6. Each noncollar order is A+Ax+Ax²+π⁶O, with x=π²+απ³+βπ⁵ after subtracting a multiple of its own x² to eliminate val4. This normalization does not change x² mod π⁶ because the correction has valuation4. No multiplication obstruction: x³ and all higher powers are in π⁶O. All Q² normalized orders are distinct and Gorenstein by the colength test. There are also Q² collar orders, giving total 2Q². For n5 conductor6 no orders exist by Heraclitus's excluded residue; for n2,3 the complete collar counts are 1,Q.

For n=5 conductor eight, normalize x=π³+απ⁴+βπ⁷ modulo π⁸, removing base t (val5) and x² (val6). The latter subtraction changes x² only from val9 onward. Again A+Ax+Ax²+π⁸O is automatically a ring since x³ has val9, and has colength4 conductor8. Exactly Q² such extra orders occur. Together with Q² collar orders, the **total is 2Q² for every totally ramified quintic**, including wild residue characteristic5. No monomial uniformizer assumption is used.

These low-conductor strata show that the degree-five three-coordinate chart does not itself give all local order moduli. The multiway theorem separately says how to price the entire overlap once the collar holds.

Standard background: [de Smit, The different and differentials of local fields with imperfect residue fields](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/B753C70A7047E2CE4E49253A1D984B7F/S0013091500023798a.pdf/div-class-title-the-different-and-differentials-of-local-fields-with-imperfect-residue-fields.pdf) (monogenic different and Hilbert formula). Direct algebraic arguments above use only the different, not any new number-theoretic conjecture.

## Archive links
- [October order-eight two-endpoint chirality](https://github.com/eliottcassidy2000/math/blob/ac3bcfa6423cd4d18ac6cdcf22d251c075a07882/05-knowledge/results/session40_marked_ports_square_sum_20261023/SYNTHESIS.md)
- [surface selective-winding fault distance](https://github.com/eliottcassidy2000/math/blob/ac3bcfa6423cd4d18ac6cdcf22d251c075a07882/research/surface-selective-winding-prime-power-cover-fault-distance.md)
- [September zero-removed Fibonacci Collatz line](https://github.com/eliottcassidy2000/math/blob/ac3bcfa6423cd4d18ac6cdcf22d251c075a07882/05-knowledge/results/fibonacci_two_copies_collatz_20260926.md)
The endpoint chirality work retains a shared-incidence term missed by marginal reports. The winding work measures precise fault distance, while here equal pairwise distances conceal distinct higher overlaps. The zero-removed Fibonacci line distinguishes two literal supports that can share a common shadow: our base and anchor valuations must not coincide. These are bridges of mechanism only.

## Finite checks
30,644 allowed n≤64,m≤500 pairs checked the explicit basis lengths, sum m−H, and all radii formula. For the binary n5,m5 example, the difference spans have ranks 2 and 3 by direct linear algebra. The general multiway formulas and first escape counts are proved above, not extrapolated.
