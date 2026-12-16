# Requiring exact order does not make rational coatom erasures cooperate

Strengthen the [rational coatom ambiguity theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/04d076233a79618e837f6dc05d3b1e6b94d090f3/sources/artin-rational-coatom-erasure-binary-threshold.md): for a nonempty erased set {T(m/p):p in S}, require that **both** rational Frobenius operators have order exactly m. The first ambiguous common rank is
```
min_(p in S) [ m(1-1/p) + phi(p^v_p(m)) ].
```
A single lost read still supplies an optimum, but it need not be the smallest p in S. For example m=5^4*7 with both coatoms erased has optimum rank 3756: the p=7 witness gives 3750+6, whereas the p=5 candidate needs 3500+500=4000. At m=6 the threshold is rank four, from p=2 and one common V_2. The result is local and rational; it does not price arbitrary lost traces or prove Artin holomorphy.

## Upper bound and why mixed trades cannot improve it

Use the notation of the coatom result: signed cyclotomic multiplicities have the law X=sum a_p(p B_p-1), with a_p integers and independent Bernoulli variables B_p of probabilities 1/p. The normalized positive and negative rank is E|X|/2 before adding common irreducibles. For a singleton coefficient ±1, one side lacks the maximal p-power order, all other prime powers already occur on both sides, and common V_(p^v_p(m)) supplies the one deficient prime. This attains each candidate N_p in the formula.

For a general trade consider these exhaustive cases:

1. Some |a_p|>=2. Conditioning on B_p gives rank >=2m(1-1/p)>=N_p. The inequality holds since phi(p^v_p(m))<=m(1-1/p).
2. At least two nonzero coefficients of the same sign, necessarily ±1 by the first case. Fix their two Bernoulli coordinates and average out the others by convexity. For p<q of that sign, the two-coordinate sum is negative only when both Bernoulli coordinates vanish; its negative magnitude is 2 (a zero when p=2 and only p succeeds is harmless). The rank is at least 2m(1-1/p)(1-1/q). This is >=N_p, since the difference is phi(p^v_p(m)) times `(m/p^v_p(m))(1-2/q)-1`, nonnegative as m/p^v_p(m)>=q>=3.
3. Exactly two nonzero coefficients of opposite signs, both of magnitude one. Orient the difference as p B_p-q B_q with p<q. Its positive rank is exactly m(1-1/q): only B_p=1,B_q=0 is positive. Consequently all positive-side irreducibles lack the maximal p-power and all negative-side irreducibles lack the maximal q-power (the latter follows since B_q=0 never gives a negative value). In particular the common padding must supply the full q-power, costing at least phi(q^v_q(m)). This lower bounds the total by N_q.
4. A singleton trade was handled above. More than two nonzero coefficients with no same-sign pair is impossible.

The minimal positive and negative multiplicities of a signed difference are forced; any further summands are common, so the order-deficit charge in the third case cannot be paid by reallocating mass from one sign to the other. This proves the stated rank formula rather than merely a family of padded witnesses.
