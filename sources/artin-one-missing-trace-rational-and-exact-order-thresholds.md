# Artin reconstruction: one missing trace in the rational cyclic sector

The [permutation-factor result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0ddb61ddcac6814ff04133ca9a2490833ef8ee38/sources/heraclitus_artin_dedekind_missing_divisor_trace_exact_rank_20261216.md) gives the exact ambiguity rank when one proper divisor trace T(d) of a Frobenius of order dividing m is unavailable. The same readout problem for **rational finite-order representations** has a smaller exact threshold. Put R=rad(m/d), r=omega(m/d). Then:
```
 permutation factors, order dividing m: d R       * 2^(r-1)
 rational factors, order dividing m:    d phi(R)  * 2^(r-1).
```
For m=12,d=2 this is rank 8 instead of rank 24. Both thresholds also admit an exact-order correction below. This is a reconstruction theorem for the rational local representation, not a proof of Artin holomorphy. The source trace interface is [M41335, original Lean mirror](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M41335.lean#L32-L43) as traced in the linked note. No rationality assumption is made there for general complex Artin representations.

## Integral basis change and the smaller threshold

Let V_e be the cyclic rational irreducible Q(zeta_e) with the chosen generator acting by zeta_e. The permutation e-cycle is the sum of V_k over k|e; this is a **unimodular triangular** change of basis on the divisor lattice. Thus an integral rational virtual representation has integer *signed permutation coordinates*, even though those coordinates need not be nonnegative. If two factors differ only at T(d), the corresponding signed cycle coordinates are
```
e delta_c(e) = Delta mu(e/d).
```
As in the permutation calculation, Delta must be a multiple of dR. It is sufficient for integrality. At Delta=dR, let J(k) be the subset of primes p|R for which v_p(k)=v_p(d)+1. For k|dR, the coefficient of V_k in the virtual difference is
```
a_k = (-1)^|J(k)| product_{p|R, p not in J(k)} (p-1).
```
All other coefficients are zero. Indeed sum Delta mu(e/d)/e over the multiples e of k; each required prime contributes its negative term, each optional one its full two-term sum.

For a fixed subset J, sum the dimensions phi(k) of the admissible irreducibles. An unrestricted p-adic leg through valuation v_p(d) contributes p^v_p(d), while a leg in J has just the new valuation and contributes p^v_p(d)(p-1). The total dimension is therefore d times the product of p-1 over J. Multiplying by |a_k| gives the same dimension `d phi(R)` on every Boolean subset. Each sign occupies exactly half the subsets. The positive and negative parts give actual rational representations at the stated threshold. Any nonzero larger Delta makes both positive and negative budgets proportionally larger. Padding both by trivial representations shows the threshold for order dividing m is sharp at every larger rank as well.

At m=12,d=2 take
```
  2V_1 + 2V_2 + V_12      versus      2V_4 + V_3 + V_6.
```
Both have rank 8 and exact order 12. Their missing trace differs by 12; all other divisor traces agree. The use of signed cycle coordinates does not claim either side is a permutation representation.

## Requiring exact order m on both sides

If r>=2, both signs have a subset containing each specified prime in R (toggle a different prime while keeping the specified prime). Consequently each side already has order dR, in either sector. To reach m, the common padding must supply full p^(v_p(m)) for every p with v_p(m)>v_p(dR). If r=1, also require padding of the full power of the unique prime in R: one of the two signs has only order d there. No other prime power is required.

The exact surcharge is the sum of these prime powers in the permutation sector, or the sum of their phi values in the rational sector, with the empty sum zero. To see minimality, after the virtual positive/negative parts are fixed, all surplus multiplicities are *common* to the two factors. Any common summand supplying several required prime powers has size at least the sum of their individual costs: its cost is at least their product, and those integer individual costs are all >=2. In the rational case no required power is 2^1: a deficient power beyond dR is at least 2^2, and if R has just the prime 2 and m has v_2=1, the exceptional cost phi(2)=1 can simply be supplied in V_2; then there are no other required powers. Supplying each required power separately gives equality. Common padding may be followed by plain trivial padding to any larger rank.

This isolates precisely where normalizing signed cycle traces into rational eigenvalue sectors saves rank. For genuinely complex nonrational local characters, divisor traces need not determine the assignment among conjugate eigenvalues, so these thresholds do not extend to that model.
