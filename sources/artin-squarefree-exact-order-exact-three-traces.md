# Both factors of exact order: the three-discrepancy threshold

Require **each** rational operator to have exact squarefree order m, and require **exactly three** different divisor-trace reports. This applies exact-order padding to the [two competing three-corner faces](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2fb29a0ac2cc483be3b0e53f28496f270faf420f/sources/artin-squarefree-rational-exact-three-trace-distance.md), not to the [multiway coatom erasure problem](https://github.com/eliottcassidy2000/abstract-structures/blob/85d8640767faada0215fec81a893d2dcedbf72d6/concepts/same-address-descent/artin-rational-coatom-exact-order-subcritical-multiway.md).

Let P>Q be the two largest prime factors, r the smallest, and E=m/(PQ).
- With at least three primes and **even** m, the threshold is unchanged: E(P+Q−2)/2.
- With at least three primes and **odd** m, the exact threshold is
```
min{ E(P−1)+P+Q−2, E(1−1/r)(P+Q−2) }.
```
- For m=pq, p<q both odd, it is min{p+2q−3,(p−1)(q−1)}. For m=2q it is 2(q−1). One prime factor cannot give three different reports.

Thus at m=30 exact order still costs rank 6; at m=105 it raises the first rank from 18 to 20 and changes the winning face. At m=11·13·17 the trusted face still wins, but the price goes from 176 to 204. These are local trace obstructions.

## An untrusted face certifies exact order for free

For a face varying along p,q, the cheapest untrusted witness is H=V_p−V_q times the primitive outside factor K. At least one outside factor has bit zero, so K has both positive and negative coefficients. Therefore the two signed halves of K H each contain a block carrying p and a block carrying q. Every outside prime l also occurs in both halves: choose a nonzero coefficient of K carrying l and pair it with each sign of H. Thus both operators have exact order m without adding any common block. The cheapest untrusted face uses p=Q,q=P with the smallest prime r as its only zero outside bit, exactly as without the order promise. When m is even and has at least three primes, this term beats the unrestricted trusted term, so it is already optimal among all exact-order pairs.

For at least three primes this untrusted witness remains strictly below rank m/2, so the isolated-support exclusion in the earlier theorem still applies. A minimum therefore has a face even with the stronger promise.

## Trusted faces at odd orders

Every outside factor of K is the positive regular cycle, with norm E, and contributes each outside prime to both signed halves. Write B=p−1,C=q−1 and H=a+b V_p+c V_q+d V_(pq). Both halves of H have equal cyclotomic rank. The signed halves of K H are fixed; any freedom to meet exact order consists of adding identical common blocks to them.

If d=0, then b,c are both nonzero, as otherwise the face could not have exactly three discrepancies. Each active prime occurs in only one of the two signed halves. The cheapest common padding is V_p+V_q at rank B+C, because φ(pq)=BC≥B+C for odd p,q and carrying other primes cannot lower the dimension. The unrestricted signed-half rank is at least C. Taking H=V_q−V_p−(q−p)V₁ attains the resulting cost E C+B+C.

If d≠0, its block alone forces one signed half to have rank at least BC, hence cost at least E BC. This lower bound is attained even at E=1 by taking d=1, b=c=−1 and a=B+C−BC≤0. Both factors already contain both primes, on the positive side jointly and on the negative side separately. The three non-rank traces are nonzero: the two adjacent to rank are −q(B−1) and −p(C−1), and the remaining corner is 4−(p−2)(q−2), nonzero because p,q are odd. For at least three odd primes E≥3, so E BC≥E C+B+C. This proves the fixed-face price. At m=pq this proof gives the stated minimum directly.

To optimize the trusted price f(p,q)=m(q−1)/(pq)+p+q−2, for fixed p choose the smallest available q>p (both q and −m/(p q) increase with q). For consecutive p<q<s, with D=m/(pqs),
```
f(p,q)−f(q,s) = s[D(q−p−1)−1] + p(D+1) > 0,
```
using the odd prime gap q−p≥2. Hence the largest two primes win.

## The two-prime even case

For p=2, C=q−1, the trusted H with d=0 used above costs C plus a common V_(2q) of rank C. With d≠0, both sides need q. If the q-bearing coefficients c,d are not opposite and nonzero, common padding for q costs at least C on top of the signed rank at least C. If c,d are opposite but have unequal absolute values, one side already has rank at least 2C. If c=−d, equality at the rank read gives a=−b, so H=(V₂−V₁)(b+d V_q), supported on at most two trace slots. This last alternative is prohibited. Therefore exact rank 2C is both necessary and sufficient.
