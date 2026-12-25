# A concrete Collatz specialization of the verified effective Subspace Theorem

2026-12-25. This is a symbolic specialization of the standard-form theorem in Sernau's checked rewrite, not a newly checked Lean application. It supplies an explicit arithmetic test for the [moving-period two-sided fence](https://github.com/eliottcassidy2000/math/commit/75c50d19c7d3aa271ed54f5c17d485650e2dbb9e). The earlier asymptotic proof uses classical Vojta and does not depend on the new source.

Read directly [Theorems.schmidt_subspace_effective, pinned Sernau 6b1a33c1a329](https://github.com/lsernau/abc-lean/blob/6b1a33c1a329/src/Theorems/Subspace.lean) and [Sutherland verification report](https://math.mit.edu/~drew/abc-lean/), which records all 287 statements passing comparison and kernel checks with only the ordinary Lean axioms. The report distinguishes formal checking from whether the definitions match customary mathematics; the present calculation uses the standard rational absolute-value/projective-height interpretation in the theorem's docstring. No claim here that we ran the new Lean specialization or audited every underlying definition.

## A pointwise height tariff

Take K=Q, dimension n=2, places S={2,3}, vector X=(z,1) with integer z≥2, and the bank of at most four coefficient vectors for the linear forms X_1, X_2, A(X_1,X_2), B(X_1,X_2). A and B have integer coefficients and nonzero leading coefficient. At infinity use (X_1,X_2), at 3 use (A,X_2), at 2 use (B,X_2). Put
    η=log max(1, |all coefficients of A,B|),
    δ=1/(t+1),   t nonnegative integer,
    C_t=2^(112^43 (t+1)^4 (floor(log_2(2(t+1)))+1)^3).
Here 112=16(2+4+1) and 43=3·2+37; if the bank has fewer than four forms, C_t is still an upper bound. The rational discriminant is 1 and sum of log place norms is log6. With H=z the theorem's normalized local product is exactly
    |A(z,1)|_3 |B(z,1)|_2 / z .
This follows from max norm z at infinity and 1 at each p-adic place. If P^L|A(z,1), Q^M|B(z,1), with P a power of 3 and Q a power of 2, and P^L Q^M≥ z^(1+δ), the product is ≤ z^(−2−δ), as required.

If additionally
    log z ≥ C_t (1+η+log6),
the output is a nonzero rational linear form Y annihilating (z,1) of projective log height ≤4²·3²(1+η)=144(1+η). But every nonzero rational annihilator is proportional to (1,−z), of height log z. Since C_t>144 this is impossible. Hence the following *strict pointwise seam inequality* follows from the stated effective theorem:
    log z≥C_t(1+η+log6)  ==>  P^L Q^M < z^(1+δ).
No orbit asymptotic or uniform fixed alphabet is needed for this implication.

## Period and buffer tariff

For a length m shortcut word write its map as (3^a x+c)/2^m; induction on its bits gives 0≤c≤3^m−2^m, since appending an odd bit updates c to 3c+2^m and an even bit leaves c unchanged. Its shifted form has coefficients bounded by 3^m. Transporting the old form across a seam of length ell, with numerator 3^b x+d, gives the form 
    (3^a−2^m)2^ell z + 3^b c−(3^a−2^m)d .
Its coefficients have absolute value ≤2·3^(m+ell), and the new length m' shift has coefficients ≤3^m'. Therefore one may use η≤log2+max(m+ell,m')log3. A simple explicit sufficient regime is
    log z≥2 C_t (1+log12),
    max(m+ell,m')≤log z/(2 C_t log3).
The two-sided price survives for periods growing linearly with log z, albeit at an astronomically tiny coefficient. For a GE height law log z∼j log(P/Q), the bound becomes a positive linear fraction of the entrance time for the chosen δ. It is not numerically practical, nor does it establish pointwise Collatz descent.

The underlying structural difference from Vojta's asymptotic target theorem is that the coefficient-height term is now an explicit budget for a *single* physical vector, rather than a limiting relative-height condition on a sequence. This gives a precise interface where the rewritten absolute arithmetic source could improve a genuine ordinary-integer dynamical obstruction.

Next formal test: instantiate the number-field lemma over Q in Lean and check the projective height reductions for (z,1), rational places and the annihilator. This is a small independent bridge, and would distinguish the exact source semantics from the ordinary arithmetic derivation.
