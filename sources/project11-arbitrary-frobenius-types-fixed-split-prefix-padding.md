# Arbitrary local Frobenius types can be forced in a fixed-product padding problem

Extend the [depth-four cubic comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/94ffe41c291186dc22d37c985524ddf2c7534a49/sources/project11-depth-four-cubic-orbit-versus-split-padding.md) to any padding degree r below the selected residue characteristics. Unlike the fresh binomial wing, the missing factor here is forced by a named fixed split product, and the normalized residue polynomial need not be binomial.

Fix a finite nonempty set of primes p>r≥1, and depths e_p≥1 and r e_p < a_p ≤ (r+1)e_p. Let M=∏p^(a_p). At every selected p independently prescribe *any* monic squarefree degree-r polynomial Q_p in F_p[T]. There is a single monic split integral prefix G of degree M−r such that:
- The least monic padding degree is r. It can be attained by a single **globally irreducible** integral degree-r factor whose normalized residue at each selected p is Q_p. In particular its local Frobenius profiles are the factorization types specified independently.
- Every degree-r completion has that normalized residue polynomial, and the cluster depth e_p of its roots follows automatically.
- Requiring split integral padding gives least total degree M if every Q_p splits, and 2M otherwise. The 2M bound has an explicit split CRT construction.

These statements concern derivative divisibility p^(a_p) (the formal p-small shift modulo p^(a_p+1)). They do not assert the full Project 11 weighted terminal witness.

## Build the fixed prefix

Work first locally, put e=e_p, a=a_p, and write the normalized power sums of an arbitrary integral monic lift of Q_p as S_j. Take G's local roots among p^e·0,…,p^e·r. Solve for multiplicities n_i modulo P=p^(a−e) by prescribing sum M−r and Σ_i n_i i^j=−S_j for j=1,…,r. The Vandermonde is invertible since p>r. Choose least nonnegative representatives. Their sum is at most (r+1)(P−1)≤p^a−p≤M−r, and is congruent to M−r. Add the missing multiple of P to the zero bucket. At each prime one now has exactly M−r named slots. Glue their physical roots slot-by-slot modulo p^(a_p), with integer height at most M/2. The resulting monic split G is independent of which padding is later attempted. Its first r physical moments cancel those of the proposed missing polynomial p^(e r)Q_p(T/p^e) using the chosen integral lift; moments of every higher order already vanish at derivative precision.

## Why every first-degree completion has the same profile

Monicity forces each p^(a_p) to divide the total degree, so M is the first possible degree. For an arbitrary monic degree-r factor H, the trace ideal requires its first r power sums to be negatives of G's modulo p^a. For j≤r these sums therefore have valuation at least e j. Newton identities, with all the denominators 1,…,r units, show the coefficient in depth j of H has valuation at least ej. Thus H(T)=p^(e r)Ĥ(T/p^e) with Ĥ integral locally: there was no separate depth assumption on the completion. The same identities applied after normalization determine the normalized residue to be exactly Q_p, since a>er. Squarefreeness means Hensel recovers the dictated local factor degrees, not merely numbers of roots over the base field.

For existence at M glue the coefficients of the monic local degree-r factors modulo M. For global irreducibility, simultaneously make the nonleading coefficients divisible by a reserve prime ℓ and the constant coefficient congruent to ℓ modulo ℓ². Eisenstein then applies without changing the forced profiles. The nonleading coefficient height is at most ℓ²M/2 with centered CRT representatives. If all Q_p split, Hensel instead gives r individual roots at each prime, and gluing those roots modulo M gives a split integral completion.

If any Q_p is nonsplit, degree M is impossible for split padding. At the next multiple 2M use M+r additional split slots. Repeat the original Vandermonde construction for this number of added roots, asking for the same negative normalized moments, and pad the zero bucket to M+r instead. The bound on the least representatives is unchanged. Glue those roots across primes in the same frame. The derivatives have the required content since degree and all traces do. This proves exactness.

## One scalar digit can erase the last Frobenius obstruction

When a=e r+1, a scalar p lowers the derivative depth just enough to stop testing the r-th moment. Thus changing only the normalized constant coefficient of the missing polynomial is allowed at that prime. For r|p−1, choose Q_p=T^r−q with q a non-r-th power, and replace its constant coefficient to obtain T^r−1 after paying p. At scalar 1 the correction cannot split; at scalar p it can. As a small uniform illustration, r=4 and p=5,13 with a=5,e=1 let the missing polynomial split completely at 5 (T⁴−1) and be an irreducible quartic at 13 (T⁴−2, since 2 generates F₁₃^× and Frobenius translates its four roots by one). One fixed split prefix then forces these two incompatible local profiles while still admitting a single globally irreducible first-degree correction. Paying 13 opens a globally split first-degree correction, with no scalar charge at 5.
