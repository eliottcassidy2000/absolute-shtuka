# Four roots at 3: exact arbitrary-fault budget at clean precision

Let four distinct Q_3 roots be integral and share the same nonzero residue. A fixed bank samples y_n=sum_i a_i x_i^n at distinct nonnegative times, a_i∈Z_3. Write D for the clean first-four inverse denominator loss, so readings have precision t+D and the coefficient target is mod 3^t, t≥1. For e wrong values and h flagged erasures put d=2e+h+1.

The universal optimum at this precision is
```
N(1)=4;
N(5k+j)=9k+B_j,  j∈{1,2,3,4,5},
B=(3,5,6,8,9), except d=1.
```
In particular 1 wrong value needs 6 reads, 1 wrong plus 1 erasure needs 8, and 2 wrong values need 9. Consecutive times attain every bound. This fills the four-root nonrectangular case adjacent to the [rectangular Lucas law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6c70aaed68439a598bbd2a242ff593f993e379af/sources/project03-cluster-rectangular-lucas-arbitrary-noise-budget.md), and strengthens the [two-erasure construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/49559db16086ab2260de01f6a93e4f93aefd0bf9/sources/project03-cluster-one-wrong-sample-at-clean-precision.md) and its [relocation rule](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8249bd6de2f55bdee87eff45447862545f93bed8/sources/project03-cluster-exact-recurrence-clock-and-noisy-time-relocation.md).

## Exactly which surviving banks work universally

Write n=a+3b mod 9 with a,b in {0,1,2}; call a row **split** if it has reads in two or more distinct high digits b. Then a surviving bank works universally if and only if it has either all three rows with at least one split, or at least two split rows. The roots (1,4,7,10) witness necessity for all patterns, even when multiple physical times share one residue mod 9.

Normalize the common node residue to one by dividing by a common unit. Put U=X−1 and use initial moments w_j=sum_i a_i(x_i−1)^j, 0≤j≤3. This is an integral unimodular change from the first four sample coordinates. Let Z be 3^D times the inverse from moments to coefficients. By Lagrange interpolation in U, the jth column of Z is divisible by 3^(3−j) for j<3; some entry of Z_3 is a unit (its numerators are all 1). In the integral recurrence algebra the coefficient row of X^n, in U coordinates, has the following first two layers:
```
row_n mod 3 = [1, a, binom(a,2), b].
row_n,j mod 9 = binom(n,j) mod 9 for j≤2.
```
The first assertion follows from (1+U)^3=1+U^3 mod 3 and U^4=0 mod 3. The second follows because reducing U^k for k≥4 gives coefficients divisible by 3^(k−j) (use the monic recurrence with roots in 3Z_3). Consequently within a low-digit row, applying a difference with distinct high digits to a moment vector whose top coordinate is divisible by 3 has, after dividing by 3, the mod-3 value
```
(b'-b)(g'(a)+w_3/3),   g(A)=w_0 + A w_1 + binom(A,2) w_2.
```
Here g uses the vector being tested before taking the difference. The unspecified second digit of row_n,3 does not contribute because w_3 is already divisible by 3.

Let K=t+D and suppose all retained samples vanish mod 3^K for a difference vector. Three rows and a split give full rank mod 3: a split forces the top coordinate to vanish and g has three distinct roots. For two split rows, take the smallest moment valuation l<K, scale the vector by 3^(−l), and reduce the equations mod 3. The scaled top coordinate is divisible by 3 and the scaled g vanishes in both split rows. If l≤K−2 the pair differences force g' to have the same value at the two roots. A nonzero quadratic with those roots has distinct derivatives there in characteristic three. Thus g would be zero, contradicting minimality of l. So l≥K−1, with the original top coordinate divisible by 3^K. The column valuations of Z now imply that the coefficient difference is zero mod 3^t.

For necessity on (1,4,7,10), the shifted roots are 3u_i with u_i=0,1,2,3. The clean loss is D=4; maximal Lagrange denominator valuation occurs only at u_i=0,3. Their normalized next-to-top numerators divided by 3 are u_i−sum_k u_k=0 mod 3. In the other rows the extra denominator slack already gives Z_2/3=0 mod 3. Hence in this witness Z_j is divisible by 9 for all j<3, while Z_3 has unit entries.

* When no row splits, choose moments 3^(K−1)(h_0,h_1,h_2,1), where the polynomial h(A)=h_0+A h_1+binom(A,2)h_2 has value −b on each occupied row. Its samples vanish to precision K, and its coefficients are integral but not all zero mod 3^t.
* In every remaining bad pattern there is only one split row, at a, and at most one additional occupied row. Choose a polynomial g of degree ≤2 vanishing at occupied rows with g'(a) nonzero: use A−a if there is no other row, and (A−a)(A−a') otherwise. Let the lower moment coordinates be 3^(K−2) times its coefficient vector in the divided-binomial basis, with independently selectable corrections 3^(K−1) h_j. Take the top moment as 3^(K−1)(−g'(a)). Modulo 3^K this cancels the high-digit slope in the split row, and each remaining occupied row has at most one high digit. Choose h on the occupied rows to cancel the constant residual there. All times are covered by the two-digit row formula, even at arbitrarily large lifts. The divisibility of Z_j for j<3 makes the coefficient vector integral and gives reduction 3^(t−1)(−g'(a))Z_3 mod 3^t, nonzero.

Thus a zero-reading ambiguity on any bad subbank is real in coefficient coordinates, not merely a rank loss on an unmarked recurrence chart.

## Optimize the mixed-fault count

For low row i let T_i be its total reads and M_i the maximum count in a single high digit. The greatest size of a bad retained bank is
```
max(sum_i M_i, max_(i≠j)(T_i+M_j)).
```
Indeed the bad alternatives are: one high digit in every row, or at most two occupied rows with at most one of them split. For fixed totals, even distribution over the high digits minimizes each M_i to ceil(T_i/3). Write totals a≤b≤c. For N≥4 we have c≥2, so ceil(a/3)+ceil(c/3)≤c. Also c+ceil(b/3)≥b+ceil(c/3). It follows that the exact maximum guaranteed distance at these totals is a+floor(2b/3); guaranteeing d means at most N−d reads can be simultaneously zero for an inequivalent coefficient vector. The usual distance argument works for arbitrary wrong samples and known erasure locations, including when several higher coefficient lifts represent the same desired reduction.

At fixed N, if b≤floor(N/3) this expression is bounded by b+floor(2b/3); if b≥ceil(N/3) it is bounded by N−2b+floor(2b/3). The first bound increases and the second decreases, so checking these two adjacent values proves balanced totals are optimal (if N≡1 mod 3 the unbalanced choice can at best tie). Consecutive times balance both layers. For N=3q+r≥4 the distance is q+floor(2(q+1_[r=2])/3). It rises by five every nine reads, with the first jump at N=4, and inversion gives the stated budget. In particular the hardest first-digit screen is not the full answer: a single split row cannot make up for an absent row, even though the marked top digit is visible in isolation.

This is a local sampling theorem. It changes neither the exact Lean initial-vanishing theorem nor any statement about finite-depth probabilistic spine convergence or actual consecutive primes.
