# Project 04: a sharp Jacobian charge for missed signed factors

Let P be a primitive d-coordinate polynomial vector over Q in any number of variables, with coordinate total degree at most B. Fix r independent constant trace rows W and put k=d−r. For an irreducible f define
```
h_f = min_i v_f((WP)_i).
```
This is the extra signed valuation introduced by the bank at f. Assume the projective direction of P has Jacobian rank at least q, with k≤q≤d−1. Form the polynomial matrix with columns P and all its first partial derivatives. Fix *any* nonzero (q+1)-minor J. Then for every f with h_f≥1,
```
v_f(J) ≥ (q+1−k) h_f − 1 .
```
The factor q+1−k and the one-unit discount are both sharp. This sharpens the fixed-factor sieve by charging order as well as support; it includes the critical rank q=k, where repeated misses are visible but simple misses may not be.

## Why exactly one differentiation discount is available

A constant invertible row change over Q can put W in the last r coordinate projections. This changes the list of all (q+1)-minors by constant linear combinations in both directions, so a valuation lower bound for the transformed list is also one for the original list.

In the transformed chart the bottom r entries of P have the form f^h R with h=h_f. Every minor of size q+1 includes at least ℓ=q+1−k of those bottom rows. Factor f^h out of every included bottom row, treating the quotient temporarily in the fraction field. The remaining matrix has integral polynomial entries plus
```
(h/f) · (column supported on the bottom rows, with entries from R)
      · (row [0, ∂_1 f, ∂_2 f, …] restricted to the chosen columns).
```
The rational part has rank at most one. In the determinant expansion by columns, a term using it twice has proportional columns and vanishes. Thus the factored determinant has at most a simple f-pole, and restoring the row factors gives order at least ℓh−1. The same proof applies to minors that do not use the first column. A nonzero minor that *does* use the first column exists under the projective rank hypothesis: on a chart where P_a is nonzero, subtract (∂_j P_a/P_a)P from each derivative column and use the Jacobian of the ratios P_i/P_a.

Choosing J with one P column and q derivatives gives degree at most (q+1)B−q. In particular the bad factors of any bank obey
```
Σ_{h_f≥1} ((q+1−k)h_f−1) deg f ≤ (q+1)B−q.
```
The full gcd of the nonzero minors can replace J throughout and may give a shorter list. This polynomial or gcd depends only on P and q, not on the selected trace bank.

## Two consequences for the signed clearing ledger

When q>k, every missed factor divides this fixed J; at most floor(deg J/(q−k)) irreducibles can be missed by any single bank. Instead of factoring first projected numerators, premark only the irreducible divisors of J, with directions P mod f. They are nonzero because P is primitive. The [joint-trace height law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e9f9f5bc038f6dc621e25e8b0fc00540c94d5c8a/sources/project04-elementary-flag-joint-trace-height-all-ranks.md) now supplies r rows at height O_(d,r)((1+# irreducible factors of J)^(1/r−1/d)). If all nonzero maximal minors have gcd 1, no factor can be missed by *any* independent bank of this rank. This catches both missed poles and spurious common numerator factors, by the signed interpretation in the [first-projection factor sieve](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ccb2ce408449e4fbd973889a1811d93b48bc38f3/sources/project04-moving-numerator-two-stage-signed-trace-height.md).

When q=k, avoiding the same finite list only certifies h_f≤1 everywhere: the recovered minimum signed valuations may exceed the true ones, but by at most one and only at a squarefree set of places. One cannot infer exact clearing from this rank-critical test.

## Sharpness in local coordinates

Let m=q+1−k≥1 and take
```
P = (1, x_1,…,x_(k−1), T^h, T^h y_1,…,T^h y_(m−1), 0,…,0).
```
Project onto the coordinates after the initial block of size k. At f=T the signed loss is exactly h. The displayed nonzero coordinates, with columns P and the derivatives in the x, T and y variables, give a minor ±h·T^(mh−1). The projective rank is q, and the primitive coordinate 1 prevents any original common factor. This attains the inequality for every h≥1 in characteristic zero. At q=k and h=1, the minor is a nonzero constant although the specified bank misses T. In the special full-image example P=(1,X,Y), one Jacobian minor is also constant, but q=2>k=1 for two rows, so every independent two-row bank succeeds.

This is a coefficient-chart theorem in characteristic zero. It does not bound the frame height or supply global arithmetic descent.

## Matching height exponent when q>k

For every fixed d, r and projective rank q>k, the worst-case exponent in primitive coordinate degree B is exactly 1/r−1/d. The upper bound follows from the fixed minor since its number of factors is O_d(B). For the lower bound one can realize the usual short normal family in tuples of **exactly** projective rank q, with no denominator and without increasing its degree order.

For row height H, take all primitive short normal directions of height O_(d,r)(H^(r/(d−r))). As in the all-rank joint-trace lower bound, their number s is O_(d,r)(H^(rd/(d−r))) and every r-row bank of that height annihilates one of them. Prescribe these vectors as the values a_i at distinct rational t_i. With one extra rational t₀, coordinate-wise Hermite interpolation gives a vector A(T) of degree at most s+1 with A(t_i)=a_i, A(t₀)=e_1 and A′(t₀)=e_2. Let F(T)=∏(T−t_i), and set
```
P(T,Y) = A(T) + F(T)/F(t₀) · Σ_{j=1}^{q−1} Y_j e_(j+2).
```
At (t₀,0), the direction derivatives are the independent classes of e₂,…,e_(q+1) modulo e₁. Thus the projective rank is exactly q, since there are only q variables. The vector is primitive: a common factor must divide its first coordinate A₁(T), which is nonzero, and therefore be univariate; from the coefficient of Y₁ in P₃ that factor must divide F. At every factor T−t_i, the prescribed vector is nonzero. Hence no common factor exists. Every short r-row bank misses a divisor T−t_i because it annihilates the corresponding a_i. The primitive coordinate total degree is at most s+1. Taking H on the scale B^(1/r−1/d) proves the matching lower exponent within each exact projective rank q>k. It does not settle the degree dependence for q≤k.
