# Effective last-hit boxes for separate inputs with sparse valuation faces

The [aggregate-generator zero lemma](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2931cf577164083e191c8d60467055dab0448e21/sources/three-point-eisenstein-aggregate-rational-menu-effective-last-hit.md) uses a univariate boundary polynomial and Yu's theorem. A support condition on the cleared Laurent polynomial extends that method to some formulas reading the 7 and 349 generators **separately**, without any assertion of effectiveness for all separate-input formulas.

## Support criterion

Work on one parity class with coordinates (U_1,X_1,U_2,X_2) as in the [qualitative two-rail theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7b9c7a4aa91626677651ac78c671953e1c8f0e41/sources/heraclitus_eisenstein_no_bounded_rational_rule_on_infinite_depth_subset.md). Absorb nonzero parity constants into coefficients, so U_i=π_i^(2k_i) and X_i=p_i^k_i. For each i choose either prime over p_i. The corresponding valuation weight on a monomial of exponent vector e is w_i(e)=2a_i+b_i at the marked prime and w_i(e)=b_i at its conjugate (where (a_i,b_i) are the exponents of U_i,X_i). Take the face on which this weight is minimal in the support of F.

Assume that for each i at least one of its two choices gives a face of one of the following types:
1. A single monomial.
2. A collinear set of exponent vectors whose line has nonzero projection onto its own (a_i,b_i) pair.

Then the zeros F(U_1,X_1,U_2,X_2)=0 have an effectively computable finite depth box. Thus a fixed rational menu is effective if each of its cleared norm numerators surviving the shell, parity and sign choices satisfies this test. This test is on actual nonzero support after coefficient cancellations, not on the unreduced syntax of the formulas.

## Proof

Divide through by a monomial of the chosen minimum face. All other terms have valuation at least k_i−C_i at the selected place, with a fixed computable C_i read from the coefficients: their weight gaps are positive integers. Consequently the face sum must have valuation at least k_i−C_i if F vanishes. A singleton face immediately bounds k_i.

For a collinear face write the minimum-face sum as P_i(w), allowing a monomial shift in a univariate Laurent polynomial, where w is the character of a primitive integer vector along the face. The local weight of w is zero, so w is a unit at the selected place for all depths. It has the form α_1^k_1·α_2^k_2 for fixed algebraic numbers α_j. Factor P_i. For nonunit roots, valuation of w−root is bounded by the unequal-valuation rule. For a unit root ξ not equal to w, apply [Yu's p-adic logarithm bound](https://doi.org/10.1515/FORUM.2007.009) to w/ξ−1. Summing over roots gives v(P_i(w))≪log(2+max(k_1,k_2)) with effective constants. For equality w=ξ, instead take valuation over the conjugate prime to the selected one. The two weights 2a_i+b_i and b_i are independent, and the line has nonzero projection onto (a_i,b_i), so this conjugate valuation determines k_i exactly. The other prime's coordinates are units at both places. Taking the maximum over the two effective inequalities gives max(k_1,k_2)≤C+D log(2+max(k_1,k_2)), which gives a computable box with inputs consisting only of F and the marked local primes.

## Scope

For instance 1+bar(U_1)U_2+U_1 bar(U_2) uses crossed factors, not only their aggregate. At the two chosen primes its respective minimum faces are {1,bar(U_1)U_2} and {1,U_1 bar(U_2)}, satisfying the test; one need not assert a zero exists. A face of dimension two with no suitable alternate place may leave a genuinely multivariate unit equation, and the method does not prove an effective box in that case. The [support-size cardinality bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/85ccd77ed63ec2819adbfc196d989e308f9ae7bf/sources/ramanujan-eisenstein-rational-menu-quantitative-two-rail-bound.md) does not require this additional support hypothesis, but does not locate the last depth. Neither statement changes the determinant or implies anything about arbitrary integral witnesses.
