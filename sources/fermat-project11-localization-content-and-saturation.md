# Project 11's return to the original variables: degree, denominators, and the missing integral certificate

## Original source, not a new Lean build

The [annotated reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated) is a reading aid. In the released rational-abc route, [P.M79590:391–397](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M79590.lean#L391-L397) first gets a localized monic polynomial from the weighted reduction and then calls [P.M90908.w008660, lines 195–235](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M90908.lean#L195-L235). It splits original variables into marked head variables x and complement variables u. It inverts nonzero elements of R=K[u], not the x's. Write A=R[x,Y,T], with Y the outer variables to eliminate and T the named polynomial variable. The proof clears a denominator in an *ideal membership*, not just in the polynomial coefficients. The original-ring element obtained is actually independent of Y: compare coefficients using the injective extension, exactly as lines 212–226 do. Its image is D·F, with D in R nonzero and F monic in T. Hence its T-degree is **exactly** the T-degree of F, and its leading coefficient is exactly D; the published statement only exposes nonzero and complementary support. This conclusion is for the constructed witness, not an assertion all returned witnesses have that degree. Total degree and height are not bounded by this equality.

## Exact factorization of the missing scalar over a UFD

Let B=Frac(R). For a fixed T-monic F in B[x,T] with F in the extension I_B of an ideal I⊆A, let d be the lcm of all reduced coefficient denominators in the x,T monomial basis. It is well-defined up to units. Put G=dF. The scalar ideal of *all* possible returns of this fixed F is

    {a in R : aF in I} = d · ((I:G) ∩ R).

Proof: aF must be integral, so by prime factorization d divides a. Conversely, for a=d b the condition is exactly bG in I. The second factor is the annihilator in R of the class of G in A/I, hence it records genuine localization torsion. It need not be principal. At a prime π of height one, localize the whole setup at (π); the two factors there are powers of the uniformizer. Their exponents add, with the second exactly the order needed to annihilate the integral class. This is the valuation of the best *localized* multiplier, equivalently the minimum valuation over global permissible multipliers, since localization away from π does not change π-valuation. There need not be one global multiplier that simultaneously realizes every local minimum (e.g. the second factor can be (u,v)).

The two costs vary independently at any positive fixed T-degree m. Over a DVR use F=T^m+π^(−a)x, G=π^a T^m+x and I=(Y,Y−π^eG). The coefficient cost is a, the membership cost is e, and the optimal multiplier is π^(a+e), by evaluating Y at zero and cancelling G in the domain. With a,m fixed and e arbitrary, even the entire generic ideal stays unchanged. This explicitly separates the two costs in `w545492` and `w955377`. For a multi-divisor example take F=T, I=(uT,vT) over K[u,v]; no global multiplier is a unit, though all height-one costs vanish. This is an abstract counterexample, not a claim about the actual source ideal's height.

If an integral polynomial chart change and its inverse preserve R and fix T, then the scalar ideal and each factor above transport exactly: apply the maps both ways, preserving integrality and membership. For a rational triangular shear x→x+π^(−s)V with a **fresh marked variable** V, there is instead an exact coefficient-only budget. For f independent of V define vπ(f) as minimum coefficient valuation (vπ(0)=∞). In the sheared polynomial the minimum valuation is

    min_j (vπ(∂^[j]_x f) − sj),

because distinct powers of V cannot cancel, where ∂^[j] is the jth Hasse derivative. Take the nonnegative part of the negative of this minimum to get the denominator exponent. Do not infer the membership factor from it. Without the fresh variable, this expression is only a lower bound on valuation, since different orders can cancel.

## Independent seam with the measured shear: sharp detection of a discarded wrap

[The released measured shear trace](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7df571a25ce0aebe0975572b27dec61275aea891/notes/heraclitus_released_identity_branch_shear_carry_and_depth_charge_20261215.md) identifies the source's canonical shifts mod q by auxiliary representatives mod Γ, with q>Γ and rational prime P|Γ. This is a distinct source argument from Project 11's localization, and from length-two Witt addition. It supplies a clean second test for marked chart transport.

Condition on a carry in one auxiliary coefficient. If y is the canonical composed shift using the reduced auxiliary label, then the other output is y+Γ mod q. For a uniform X-slot, y is uniform in 0,…,q−1. Without wrap both outputs are equal mod P. With wrap, y runs over q−Γ,…,q−1, hence its mod-P value is exactly uniform. If P∤q, a nonconstant polynomial observer f over F_P of degree d<P detects this discrepancy with exact probability

    (Γ/q) · (1 − #zeros[f(U−q)−f(U)]/P),

conditional on the auxiliary carry. The bracket is at least (P−d+1)/P and this is sharp at every 1≤d<P: the difference has degree d−1, and differences of polynomials of degree ≤d span all polynomials of degree ≤d−1, by the nonzero triangular diagonal −q·j. Choose a product of d−1 distinct linear factors. If P|q, even the wrapped pair agrees mod P. More generally any nonconstant scalar function on F_P detects some wrap, because nonzero translation generates its additive group. This result is for one marked coefficient, not for a summed residue-field read where coordinates may cancel.

Together these give two precise ways a chart can agree generically or on a quotient and still lose an integral datum: an annihilator for the pulled-back witness, and a carry selected by a finite observer. Neither constitutes an absolute shtuka or a proof of Gilbreath. A concrete next test is to compute (I:G)∩K[u] for the **actual** marked generator set, rather than borrowing a bound on the generic monic degree.
