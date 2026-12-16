# Consecutive prime-conductor erasures: all-rank fiber and pair counts

Erase the full complex trace orbits of conductors p^ℓ,p^(ℓ+1),...,p^h in order dividing m, with 1≤ℓ≤h and p^h|m. All other orbits, including rank, are retained. Extending the [single-conductor law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6bc51d3af5a78b582637cb207c8998113887c8f4/sources/artin-complex-single-prime-power-conductor-fiber-law.md), put
```
L=m/p^h,   J=p^(ℓ−1),   G=p^(h−ℓ+1),   B(k)=binom(k+G−1,G−1).
```
The spectrum has J independent parent rows, each with G movable child stacks. Every fiber is a product of J ordinary compositions. The result below counts both the largest fiber and **all unordered colliding pairs**, with an exact-order filter.

## Fibers and maximum

A signed multiplicity change can use precisely the erased Fourier frequencies. This is equivalent to being periodic modulo p^h and having sum zero on every class modulo p^(ℓ−1) within one period: periodicity removes conductors above p^h and summing the parent removes exactly those at or below p^(ℓ−1). Subtract the minimum multiplicity among the L eigenvalue labels of each child stack and keep the resulting residual profile z. It is invariant. So is the sum k_j of the removed minima within each parent. Conversely these data characterize the fiber, whose cardinality is ∏B(k_j), at rank N=|z|+L∑k_j.

Write K=floor(N/L)=Jq+r with 0≤r<J. The ordinary maximum is B(q)^(J−r)B(q+1)^r, by balancing the parent budgets (successive composition ratios decrease). Extra residual mass only uses up this budget. For positive rank and exact order m:

* If ℓ>1, the same maximum is attainable, by putting positive mass in a unit parent if K>0. If K=0, use a primitive eigenvalue.
* If ℓ=1 and N has nonzero remainder modulo L, put the remainder on a primitive label and keep all B(K) candidates.
* If ℓ=1 and L divides N, the maximum is **B(K)−binom(K+G/p−1,G/p−1)**. The subtracted compositions place every packet in child slots divisible by p. Reserving one packet's worth of common residual instead yields at most B(K−1), no larger: B(K)−B(K−1)=binom(K+G−2,G−2) is at least the subtracted term.

Any positive child-stack packet supplies the full order at every prime other than p: the L labels in the stack cover a complete progression mod each other prime. At p the packet supplies full order exactly when its child label is a unit. Since ℓ>1 makes divisibility by p a property of the parent, that case is all-or-none within a fiber of positive budget.

## Total unordered collision pairs, all ranks

Use x for rank, y=x^L, and let
```
R_s(x) = ((1-x^L)/(1-x)^L)^s,
U(y) = sum_(k≥0) B(k)y^k,      V(y) = sum_(k≥0) B(k)^2 y^k .
```
R_s counts invariant residual profiles on s child stacks: arbitrary nonnegative multiplicities within a stack, except that their minimum must be zero. The ordinary unordered pair generating function is
```
F(x) = R_(JG)(x) · ( V(y)^J − U(y)^J )/2.
```
Indeed squaring the size of a fiber counts ordered pairs and subtracting its size removes the diagonal before dividing by two. It makes no assumption that the retained trace word is fixed across ranks.

For pairs with both factors exact, subtract the following loss from F:

* **ℓ>1:** subtract the same F with J replaced by J/p (keep G,L). A nonexact pair must lack p, and both factors then use only the parents divisible by p, including their residuals.
* **ℓ=1:** set D(k)=binom(k+G/p−1,G/p−1). Subtract
```
R_(G/p)(x) · sum_(k≥0) [ B(k)D(k) − D(k)(D(k)+1)/2 ] y^k .
```
A p-free residual can be supported only in those G/p stacks, and exactly D(k) compositions fail full p-order there. The summand counts all unordered pairs containing at least one of those D(k) members. Fibers with a positive residual on a unit child lose nothing. At k=0 there is no pair to remove.

At order 18, erasing conductors 3 and 9 at rank 10 gives maximum **1287**, or **1266** with exact order, compared to **108** when only conductor 9 is lost. The total number of unordered colliding pairs is 147,372,255, of which 147,066,927 have both factors of exact order 18. I checked the maximum and pair formulas independently by cyclotomic polynomial reduction for ranks 1–5 in eight small order/interval cases (40 cases). The argument is local; nonconsecutive erased levels preserve additional invariants, and no global Artin or shtuka realization is asserted.
