# The birth precision of every two-anchor Pareto shell

Fix the marked principal-unit precision N=p^e and the unit residue r in [1,N−1] from [the arbitrary-mark frontier](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6807baa2c2de7983dca4ec2b1ab0569d63fabf78/sources/two-anchor-arbitrary-mark-partial-precision-pareto.md). Vary D=p^k, k≥e, keeping r and the two-anchor comparison rule fixed. This is not a claim about varying precision with the physical anchors fixed.

For each admissible shell c=1,...,R=min(r,N−r), put s_c=||cr||_N and q_c=c s_c. Admissible means p∤c and gcd(c,s_c)=1. Use the nearest-residue point (H_c,J_c)=(cD−s_c,q_cD−s_c²), including c=1 for the smallest determinant of the short shell. The cited frontier theorem says the entire late frontier consists of strict determinant records among these points. The following eliminates all repeated scans as D grows:

1. A shell c>1 can occur at some rung **iff q_c is a strict record** against all earlier admissible shells.
2. For a strict record shell its exact birth is the first rung satisfying
```
D > max over admissible a<c of (s_a²−s_c²)/(q_a−q_c).
```
It persists forever after birth. The strict inequality matters, since at a tie the earlier point has lower height. The maximum is of exact rational numbers, so the first power can be chosen by integer arithmetic.
3. Every such strict record has c s_c<R≤N/2, hence is among the continued-fraction candidates in the cited theorem. Every strict record has appeared by the first rung **D≥N²/4**: every s_a≤N/2 and each positive denominator is at least one.

Proof: if q_a≤q_c for some a<c, and s_a≥s_c, then J_a≤J_c. If instead s_a<s_c, one has J_a≤s_a(cD−s_a)<s_c(cD−s_c), by monotonicity on [0,cD/2]. Thus any failure of the strict q record excludes the shell at all precisions. For a strict q record, J_c<J_a is exactly the displayed threshold inequality. Since the heights increase with c, these are all the comparisons necessary. Finiteness gives eventual birth, and the same inequalities give permanence. The Legendre test follows from q_c<q_1=R and primitivity as in the cited proof.

**A frontier that is born at a later rung.** Take p=3,N=27,r=10. The p-unit candidates (c,s_c,q_c) for 1≤c≤10 are (1,10,10), (2,7,14), (4,13,52), (5,4,20), (7,11,77), (8,1,8), (10,8,80) before removing those with gcd(c,s_c)>1. The only strict records are c=1 and c=8. Their exact crossover is D>99/2; checks against the other earlier shells are weaker. Thus D=27 has no tail, while at D=81 the extra shell c=8 appears and never leaves. Specifically its determinant 8D−1 is 215 versus 170 at D=27, then 647 versus 710 at D=81. At N=243,r=100, the three tail records have exact absolute thresholds 8151/14, 1634/5, and 9999/83 respectively, all below D=729.

This is an exact finite-height ledger for an unrestricted bad-prime reserve in the fixed two-anchor model. No arithmetic height estimate for general shtukas follows.
