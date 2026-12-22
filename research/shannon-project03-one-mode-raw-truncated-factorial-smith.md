# Project 03: exact raw transport cost for a single root mode

This complements the [normalized multimode Smith staircase](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f1457f20778ed23326b064811e0b7dac56b74ba5/research/heraclitus-project03-consecutive-wild-root-smith-staircase.md). In the single known unit mode, the measured tapes after removing the harmless unit are the raw coefficient lists of P(LX+r), 0<=r<L, with P in R[Y] of degree <=D. Let R be a mixed-characteristic DVR extending Z_p, with v(pi)=1 and e=v(p), and let a=v_p(L), Q=p^a. This is a local polynomial test, not a claim about the global Skolem proof.

**Exact Smith law.** The coefficient map, using all phases, has D+1 nonzero Smith valuations
```
s_k = e sum_(b=1)^a floor(k/p^b),  k=0,...,D.
```
In particular its worst extra-digit budget is s_D, not the safe upper bound D*v(L) from inverting the affine substitution in a single phase. The marked coefficient reads below achieve the entire Smith list using only D+1 scalar reads. No larger bank of raw integral phases improves the worst case.

## Proof

Use the monic Newton basis F_k(Y)=product_(0<=j<k)(Y-(j mod Q)). Its change of basis from ordinary powers is integral unimodular. In a phase r, one factor after substitution is LX+r-(j mod Q), whose minimum coefficient valuation is e*min(a,v_p(r-(j mod Q))). Take v_p(0)=infinity. The Gauss valuation is multiplicative over a DVR, so the whole output for column k is divisible by pi^s_k: at each depth b<=a the j interval contains at least floor(k/p^b) representatives congruent to r mod p^b.

For row k choose phase r=k mod Q and coefficient of X^floor(k/Q). This phase is available since Q divides L. It is the order of vanishing of F_k at Y=r. Every later Newton polynomial F_i with i>k has a strictly greater order of vanishing at that very r, so the matrix is lower triangular in these marked reads. On the diagonal the first nonzero coefficient equals L^floor(k/Q) times the product of the nonvanishing constant terms. Its valuation is exactly s_k: for every b<=a, the number of j<k congruent to k mod p^b is floor(k/p^b). Scaling each column by pi^s_k gives a lower triangular integral matrix with unit diagonal. The other rows of the full bank are integral combinations of these scaled rows, and the s_k are nondecreasing. This proves the entire Smith profile.

Finally F_D is monic and all its raw coefficients in all phases have valuation at least s_D. Multiplying by pi^(u-1) gives a difference invisible through precision u+s_D-1 despite a nonzero leading coefficient modulo pi^u. This certifies optimality against extra phases as well.

When D<Q the tax is e*v_p(D!), attained using only phase constants. Once D>=Q the valuations are truncated factorial valuations: the cycles reuse the phase but proceed to a new derivative coefficient, the literal p-adic Ferrers carry. For example a=3, p=2, D=8 in the primitive eighth-root DVR (e=4), the exact raw single-mode penalty is 28 uniformizer digits, versus 96 from the separate-phase inversion bound. The normalized one-mode penalty is zero. The argument does not assert that this raw tax adds to the multimode Smith cost; that requires joint transport.
