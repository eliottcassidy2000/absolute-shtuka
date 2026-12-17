# How many minimum-size binary three-root time banks does an extra bit buy?

Use the [all-extra-precision distance formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/20a12afd381963283f2f9c56271a9127f161a22b/sources/project03-binary-three-root-all-extra-precision-time-classes.md). For required distance d≥2 and s≥1 extra bits, the minimum size is 2d. Sample a uniform such bank from an interval containing exactly L representatives of every residue modulo 2^(s+2), all times distinct. Put m=2^(s+1), the number of residue classes in each parity. Conditional on its necessary parity balance (d even times and d odd times), the probability that the bank is universally valid is exactly
```
∑_(j=1)^(d−1) (F_j−F_(j−1)) F_(d−j),
F_j = [z^d](∑_(i=0)^j binom(L,i) z^i)^m / binom(mL,d).
```
Here choose(L,i)=0 for i>L. Without conditioning multiply by binom(mL,d)²/binom(2mL,2d). This prices physical time choices with no rereads, not only their residue profiles.

Indeed the known distance formula forces exactly d times in either parity and says that their two maximum residue occupancies have sum at most d. The two parity selections are independent when balanced. For one parity, the polynomial above counts choices whose maximum occupancy is at most j, proving the formula. For fixed d and L≥d, the exact leading failure probability at large m is
```
P(failure | balance) ∼ m^(1−d) ∑_(j=1)^d c_j c_(d+1−j),
c_1=1, c_j=binom(d,j) (L)_j/L^j  (2≤j≤d).
```
For fixed j≥2, the probability that the maximum is exactly j is c_j m^(1−j)+O(m^(−j)): choose the j labeled selected times in one class and count that collision, while extra collision coincidences lower the order. The statement at j=1 is 1+O(1/m). Summing at j+k=d+1 gives the coefficient; all higher sums cost smaller order. For d=2 this reduces to just the two all-in-one events. Thus extra precision does not lower the optimal count, but the set of unusable balanced banks shrinks at a precise power of the number of classes. No claim concerns the actual Lean rotation.
