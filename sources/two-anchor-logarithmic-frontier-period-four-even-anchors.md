# A logarithmically long unrestricted two-anchor frontier

The [all-convergents construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f166e2abc5a63a24d2ba9dce1e1fd819a3dc/sources/heraclitus_two_anchor_all_convergents_can_be_pareto_records.md) gets order log D/log log D from growing continued-fraction coefficients. If even anchor distances are allowed, a constant continued-fraction tail attains the **logarithmic order**. This gives an unrestricted-reserve family, not one at fixed odd prime-power anchors.

For n odd, take r/D=[0;2,4,4,…,4] with n coefficients after the zero. Mark the multiplier 1+Dκ mod D², where κ=−r⁻¹ mod D. Write p_i/q_i for the convergents, including q_0=1. For every even i≤(n−1)/4, the shell c=q_i is a strict height–determinant record. Hence the frontier has Ω(log D) points; the usual convergent filter gives O(log D).

## The anchor excludes exactly the interfering denominator parity

Put t=√5−2, λ=1/t=2+√5. Then q_i=(λ^i+(−t)^i)/2, so q_even is odd, q_odd is even, and D=q_n is even. Every odd-index denominator is excluded by good reduction at 2. Every even-index denominator is coprime to D: if an odd prime ℓ divided both, reduce a root λ of X²−4X−1 in an algebraic closure of F_ℓ. The identity for 2q_i then gives λ^(2i)=−1 and λ^(2n)=1. This is impossible since n is odd and λ² has odd order. The argument includes the ramified prime 5. The candidate s=|q_i r−p_i D| then satisfies gcd(q_i,s)=1 by convergent coprimality, so it gives a primitive opposite-sign frame.

## Strict records

The [short-shell/convergent criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6807baa2c2de7983dca4ec2b1ab0569d63fabf78/sources/two-anchor-arbitrary-mark-partial-precision-pareto.md) holds here with good reduction expressed as gcd(c,D)=1: below the first-shell determinant, the smaller diagonal equals s=||cr||_D and satisfies cs<R=||r||_D≤D/2. The proof compares products x(cD−x) exactly as for odd prime powers; no step of the Legendre filter needs D odd. Hence all strict contenders appear among convergents, and their heights cD−s increase strictly with c. Same-sign frames are dominated by opposite-sign ones with unrestricted reserve. Thus it suffices to show strict decreases along the early even-index denominators, all the odd-index ones being forbidden.

Use the infinite value X=[0;2,4,4,…]=1/√5. The exact errors satisfy |q_i X−p_i|=X t^i. For even i the determinant in units D², evaluated at X instead of r/D, is exactly
```
q_i·X t^i − (X t^i)^2 = X/2 + (X/2−X²)t^(2i).
```
The positive coefficient X/2−X² and X in (0.447,0.448) show that the decrease from i to i+2 is more than 0.02·25^(−i) (use 1/5<t<1/4). The comparison also includes the short shell i=0.

Let N=n−1≥8. The rational r/D has the first N convergents of X, so |r/D−X|<1/q_N². At a given early index i the normalized product differs by at most 2q_i²/q_N², because the absolute error |q_i z−p_i| is ≤1 on the segment and x(q_i−x) changes at slope of magnitude at most q_i+2 there (in fact at most q_i since x is nonnegative and ≤1). The sum of the two errors for adjacent even indices is ≤4·25^(i+2)/4^(2N−2), using q_i≤5^i and q_N≥4^(N−1). For i+2≤N/4 this bound is less than 0.02·25^(−i); hence all displayed strict inequalities survive at the finite rational. Finally D grows exponentially in n, and the number of certified early even indices grows linearly in n.

**Replay.** Exact BigInt checks at N=8,16,24,32,48,64 with terminal coefficient 4 give the initial selected shell sequence 1,9,161,2889,51841,930249,… in every instance long enough to include the relevant term. No large-prime existence theorem or CRT choice is required.

**Scope.** This closes the order-of-growth gap for unrestricted bad-prime reserves and even anchor distances. It does not establish a logarithmic lower bound when D is constrained to be an odd prime power, nor any general shtuka gluing statement.
