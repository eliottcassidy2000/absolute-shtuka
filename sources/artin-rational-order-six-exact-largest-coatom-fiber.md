# Exact largest order-six coatom fiber at every rank

For rational operators of order dividing six, retain only rank N and trace at 1 (erase divisor traces at 2 and 3). Write N=12q+r with 0≤r<12. Then the largest surviving trace fiber has exactly
```
6q² + (r+3)q + [1,1,1,2,2,3,4,4,5,6,7,8][r]
```
members. This refines the [high-rank convex-body law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/df9992300e31e8e43dd1522abb739768b0ab9c54/sources/artin-rational-coatom-largest-fiber-convex-body-asymptotic.md) at m=6. The first terms at ranks 1 through 6 are 1,1,2,2,3,4.

There are two rank-one blocks V_1,V_2 with traces +1 and −1, and two rank-two blocks V_6,V_3 with traces +1 and −1. Fix the number l of rank-two blocks; then the number of rank-one blocks is h=N−2l. The possible traces are sums of elements of the two arithmetic intervals [−l,l] and [−h,h], both with step two. Each interval value comes from exactly one multiplicity assignment within that block size. Their convolution is symmetric and unimodal on its parity class N−l mod 2. At the nearest-to-zero trace of that parity, the value is min(l,h)+1. Thus the maximum fiber is the larger of the two parity sums
```
A_i(N) = sum_(0≤l≤floor(N/2), l≡i mod 2) (1+min(l,N−2l)).
```
Indeed the summands in one parity class are simultaneously maximal at trace 0 or a trace of absolute value 1.

For the recurrence write N=2t+ε. At N+12 shift every old l by four, preserving parity and increasing every summand by four. The new bottom four terms at l=0,1,2,3 give totals 4 and 6 in even and odd parity. The new top two at l=t+5,t+6 give 3+ε and 1+ε, respectively, in whichever parities those indices have. Adding these to the parity counts among 0,…,t gives N+9 in *both* parities. Consequently F(N+12)=F(N)+N+9; the direct base parity sums for 0≤N<12 give the table. The error term from its leading N²/24 is explicitly N/4+O(1), not just an upper estimate.
