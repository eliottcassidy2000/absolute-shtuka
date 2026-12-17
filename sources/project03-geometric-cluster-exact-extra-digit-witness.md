# Extra digits uncover geometric cluster witnesses one p-adic shell at a time

The [prime-power fault-budget theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8fc324663774a9d3a83c22e0b1cf237265cf7d3b/sources/project03-prime-power-cluster-exact-fixed-and-adaptive-fault-budgets.md) makes one Lagrange coefficient change visible on exactly one time class at clean precision. Its entire extra-precision visibility pattern has a formula.

Write N=p^k, g=1+p^L with L≥2, and P_a(Z)=∏_(0≤j<N,j≠a)(Z−g^j). Let D be its clean loss as in that theorem. For n≡a mod N the sample P_a(g^n) has valuation D. For n≡b mod N with b≠a and 0≤b<N, the valuation is exactly
```
v_p(P_a(g^n)) = D + k − v_p(a−b) + v_p((n−b)/N),
```
using infinity for the exact zero n=b. In particular the first extra bit reaches only the sibling classes b≡a mod p^(k−1), and even there it does not reach times n≡b mod p^(k+1).

To prove the identity, compare with the full product omitting b. All factors other than the omitted one use the same change in valuation as the residue-class register at b: when j≠b, v_p(n−j)=v_p(b−j) is below k. The one factor at a is removed and replaced by the factor at b. The valuation difference is v_p(n−b)−v_p(b−a), with the common L canceling. This keeps the actual named time representative, not only its short class.

For s extra digits beyond clean precision, the scaled coefficient ambiguity p^(t−1)P_a is detectable exactly when the displayed excess is at most s. Among uniformly distributed times modulo p^(k+s), put J=min(k,s). Its detectable fraction is exactly
```
p^(J−k) − (p^(2J)−1)/[(p+1)p^(k+s)].
```
Indeed the a-class contributes p^(−k); for each shell d=k−v_p(a−b) in 1,…,J there are (p−1)p^(d−1) classes, each visible on a fraction 1−p^(−(s−d+1)) of its long lifts. Summing the geometric terms yields the formula. It gives p^(−k) at s=0, and for s≥k the unseen fraction is (p^(2k)−1)/[(p+1)p^(k+s)].

Consequently a universal fixed bank at extra precision and target distance δ must hit the detectable set of each of these N witnesses at least δ times. This is a necessary condition for the geometric root family, not a sufficiency claim or an exact noisy optimum at extra precision. It sharpens the clean-class witness without making the distinct-time residue obstruction disappear by assumption.
