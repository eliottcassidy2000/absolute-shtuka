# A prime-independent first carry jet for binomials, and its exact discounted-graph tax

The released [Roth graph](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M75506.lean#L99-L116) uses one three-slot Witt relation. This note improves the [axis-preserving jet choice](https://github.com/eliottcassidy2000/math/blob/9154c7f5dd1122a11b26b643724d46a2f5bd8938/research/absolute_shtuka_roth_one_axis_preserving_jet_repairs_all_unit_slopes_20261215.md) for binomial graph forms: the *same integer operator* works before choosing the prime or the slope. It also shows exactly why keeping the raw weighted support does not ensure keeping the compressed graph budget. Neither result supplies a terminal witness.

## A fixed repair on both root and nonroot slopes

Let f(t)=F(t,1) mod p at an odd good prime p>d. Write the first carry as y^(dp)H(x/y) and let E=t d/dt; in the homogeneous chart E is x∂_x. As in the [first graph carry](https://github.com/eliottcassidy2000/math/blob/ec8c4d652c2c4fc1090858aae2e91c238cdb8c05/research/absolute_shtuka_roth_first_witt_carry_projective_slope_exact_locus_20261215.md), its derivative is
```
 H' = f' [(t f')^(p−1) − f^(p−1)].
```
Put W=(f'+t f'')f−t(f')², the numerator of (tf'/f)' used in [Hardy's contact detector](https://github.com/eliottcassidy2000/absolute-shtuka/blob/103b0c12e5b6e5e8ddb5e0d3cb924f498289d5c1/research/roth_first_carry_exceptional_smith_profiles_log_slope_divisor.md). The single jet J=1+E obeys, at a∈F_p^×,
```
 (JH)'(a) =  f'(a),          if a is a simple root;
 (JH)'(a) = −W(a)/f(a),      if f(a) is nonzero.
```
For the first line f'(a)≠0 and the derivative of f^(p−1) is zero. The logarithmic derivative of f'·(tf')^(p−1) at a is −1/a, since p−1=−1; hence (EH)'=H'+aH'' vanishes at a. For the second line H'(a)=0: if f'(a)=0 this is immediate; otherwise both powered units in brackets are 1. If f'(a)≠0, differentiating the bracket yields aH''=a(f')²/f−f'−af''. If f'(a)=0 the first product f'·(tf')^(p−1) has derivative zero, and aH''=−af'', giving the same expression. This proves both lines.

For a binomial f=A t^d+B with A,B nonzero, W=d²AB t^(d−1), which is nowhere zero on the unit slopes; all roots there are simple. Thus **J=1+x∂_x works for every good odd prime p>d and every rational unit slope**, with no choice of b depending on p and no rebasing. The operator's coefficients are common; this does not make the output polynomial C_F prime-independent. On forms having both root and nonroot slopes, neither the constant operator nor E alone works: they fail on complementary sets. Every a_0+a_1 E with both scalars nonzero works on these binomials. The fixed jet was checked by expanding the integer carry coefficient by coefficient then differentiating at 189,872 unit addresses, including 12,064 roots, for primes 3,5,7,11,13,17,19 and all 2≤d<p and nonzero endpoint coefficients.

## Exact price after compressing by the ordinary graph relation

Use raw balanced head weights a,a,c with 0≤c≤da and set κ=da−c. The normalized source weights are obtained by dividing all three by P=p^(n−1). As in [Euler's exact filtered graph](https://github.com/eliottcassidy2000/math/blob/eff1c510359ef32000797837e6349935371ee79d/research/roth-head-sector-vanishes-on-balanced-source-weights.md), a nonzero homogeneous binary form Q of raw degree D on Z=f(x,y) has minimum presentation cost
```
 w(Q)=aD−κ ord_f(Q).
```
Each diagonal Hasse jet E_i=x^i ∂_x^[i] with i<p is binom(E,i) in characteristic p. Let J_0 be a nonzero polynomial in E of exact degree r<p. Each application of E can remove at most one f factor. More precisely, if m=ord_f(Q)=pℓ+s with 0≤s<p, then f^(pℓ) is constant for E, so at most min(r,s) factors can disappear. Hence whenever the output is nonzero,
```
 w(J_0 Q)−w(Q) ≤ κ·min(r,s).
```
For a squarefree f with some non-axis factor and p>d, the exact worst-case price on the homogeneous algebra is **κr**, even on any fixed ideal (x^u y^v). Take Q=x^u y^v f^r. Modulo f, only the leading term of J_0 may survive, and it gives its leading scalar times r! x^u y^v(E f)^r. A simple non-axis factor of f divides neither xy nor Ef, so this is not divisible by f. All r ordinary graph factors are lost. More generally when r≤s, squarefree f has no axis factors, and U=Q/f^m, the first nonzero layer after applying the operator is exactly f^(m−r) times the leading jet coefficient times (s)_r(Ef)^rU, modulo f^(m−r+1). In particular the bound is exact for that named input, not just in a supremum. If f is a monomial, every exponent's axis order is preserved and there is no positive loss.

The obstruction for the universal binomial repair is visible already on the abstract graph row Q=f (represented by the cheap Z): Jf has raw degree d and no remaining f factor, so its cheapest presentation costs da rather than c. Even multiplication by prescribed axis powers cannot remove that cost. The diagonal operator preserves the *raw* x,y monomial bound and both marked axes, exactly as Shannon showed, but can increase the cost of the *compressed* graph filtration. In the pure powered-head sector at n>1 all x-exponents are multiples of p, so J acts there as the identity, not as a carry repair. The exact tax is an operator norm on the ordinary graph quotient; it does not assert that a particular released higher row pays the full amount. The actual source checks are the order of f on that row's image, the index-weight price of the tail derivative, and preservation of branch membership. The fixed repair also does not remove the [matched higher input/output condition](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d1ca11e971c010031ec3be325489dab819231e2c/sources/fermat-roth-matched-higher-address-necessity.md).

**Boundary:** This is a static source-facing calculation for one same-prime graph relation. No new proof of Roth, no Lean rebuild, and no arithmetic transport across primes is claimed.
