# A marked Smith clock can first separate at any prescribed order

The [fourth-order example](https://github.com/eliottcassidy2000/math/blob/11da2202bd22b61a6c93f81407dcbe594f5d1700/research/marked-smith-clock-first-fourth-order-in-reduced-orders.md) has an arbitrary-order extension. For every integer r≥2 and prime p there are two reduced integral orders in the **same** rational algebra, with the **same** rationally generating mark, whose local Smith valuation moments agree through order r−1 at every prime and every positive power. At p the r-th moment distinguishes them at every power not divisible by 3. Thus no fixed moment cutoff, even read at all powers and primes, reconstructs the marked Smith clock in this class.

## Weighted cycles and finite differences

Set D=r, K=Q[u]/(u³−p^(3D)), R=Z[u]. For j=0,…,r use weights (D+2j,D−j,D−j) and R-lattice L_j with basis 1, p^(−D−2j)u, p^(−2D−j)u². Multiplication by u is a weighted cyclic shift. At power k the valuation offsets from Dk are:
- (0,0,0) if k≡0 mod 3;
- (2j,−j,−j) if k≡1;
- a permutation of (−2j,j,j) if k≡2.

Put C(r,j) copies of L_j into the plus bank for even j, the minus bank for odd j. Both banks have N=2^(r−1) blocks. The raw centered s-th moment difference for k≡1 mod 3 is
```
(2^s + 2(−1)^s) ∑_(j=0)^r (−1)^j C(r,j)j^s .
```
At k≡2 multiply it by (−1)^s. The sum is zero for s<r and equals (−1)^r r! at s=r by the r-th forward difference of x^s. The coefficient is nonzero for r≥2. In particular the all-power equalities come from one signed block inventory, not from tailoring an example to each power.

## The same mark in two actual rings

List each bank as N lattices L_(j_i). Put A=K^(N+1), M=3D, I_i=p^M L_(j_i). For either bank define O by coordinates (a,a+b_1,…,a+b_N) where a∈R and b_i∈I_i. Each I_i is an ideal of R between p^M R and R, so O is a full-rank subring of the reduced algebra A. Choose distinct positive c_i=1+i p^M and the common mark α=(u,c_1u,…,c_Nu). It belongs to both orders. The annihilating polynomials X³−c_i³p^(3D) (include c_0=1) are pairwise coprime and are the degree-three minimal polynomials of the corresponding entries; thus α generates A over Q by CRT.

At p, multiplication by α^k in (a,b_i) coordinates has first output u^k a, and i-th other output u^k((c_i^k−1)a+c_i^k b_i). Absorb the first term by the integral invertible column change b_i↦b_i+c_i^(−k)(c_i^k−1)a, and remove the units c_i^k. This leaves the N marked cycles plus the common R block. Every block has mean Dk. Dividing the raw moment difference by 3(N+1) gives the normalized moment difference in the full order. At every other prime the orders are identical locally, because all I_i localize to R. Nothing here identifies the particular Project 11 quotient or proves an absolute-shtuka statement.

**Next reduction.** Any equal-sums-of-powers trade with first nonzero moment r replaces the binomial bank and reduces rank, provided one can fit all dilation parameters into a common nonnegative weight budget. This asks for a genuine equal-moment trade, not just matching histogram moments at one power.
