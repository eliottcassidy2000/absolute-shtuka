# Closed fixed budget and physical height at order p+1

For p odd, retain the order-p+1 clustered coefficient target at clean precision. The [exact low-row/split-row criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3e8af65071f9ffa2953c3811eb094d927a4d1b97/sources/project03-odd-p-plus-one-exact-mixed-fault-residue-screen.md) reduced the optimum to a partition search. In fact consecutive times always attain the optimum, so they also minimize the maximum time among successful fixed banks.

Write p=2b+1 and N=pq+r, 0≤r<p. The greatest guaranteed coefficient distance is
```
0,                                                   N≤p;
N−p,                                                 p<N<2p;
(b+1)q + max(0,r−b) − ceil((q+1_[r>b])/p),          N≥2p.
```
For e wrong and h erased, invert at d=2e+h+1. The least required count is p+d if d≤p. Otherwise let q≥2 be the unique integer for which
```
L_q=(b+1)q−ceil(q/p) <= d <= (b+1)q+b−ceil((q+1)/p)=U_q.
```
Then the least count is pq if d=L_q, and pq+b+d−(b+1)q+ceil((q+1)/p) otherwise. The smallest physical maximum time is this count minus one, as times are distinct and nonnegative. This is a fixed-bank result; the [two-root feedback result](https://github.com/eliottcassidy2000/math/blob/6d61a4be1515a00cfe5dfcc299b81d02004e221a/research/project03-two-root-all-precision-binary-stall-and-noise.md#closing-the-one-wrong-reply-adaptive-gap) asks a separate height question.

## Why the median controls the cost

Write row totals in decreasing order T_i. A balanced high-digit allocation has largest single-digit occupancy M_i=ceil(T_i/p), and the largest bad retained subset is the maximum of
```
B_j = sum_{i≤j} T_i + sum_{j<i≤p−j} M_i,   0≤j≤b.
```
Any allocation has M_i at least this big; hence it suffices to optimize balanced high-digit allocations. For N≥2p the consecutive bank has all T_i≥2 and both levels balanced. On this bank B_j is nondecreasing, since stepping to j+1 adds T_(j+1)−M_(j+1)−M_(p−j), which is nonnegative for T_(j+1)≥2: any integer s≥2 satisfies s≥2 ceil(s/p).

For every competitor the single term B_b is a lower bound on its largest bad subset. Write t=T_(b+1); the largest b totals sum to at least bt (each ≥t) and at least N−(b+1)t (each of the last b+1 is ≤t). Thus
```
B_b >= max(bt,N−(b+1)t)+ceil(t/p).
```
The right-hand side decreases for integers t up to q and increases starting at q+1. At q it equals bq+r+ceil(q/p); at q+1 it equals b(q+1)+ceil((q+1)/p). The smaller is the first for r≤b and the second for r>b (a tie is possible). Consecutive times attain this bound: their largest b totals sum to bq+min(b,r) and their median is q+1_[r>b]. Since B_b is their largest bad term, the bound is exact.

For p<N<2p the rational dimension bound forces distance at most N−p. Consecutive times have r rows with two time classes and p−r with one. B_0=p; each step which uses a doubled row changes B_j by zero, and subsequent steps decrease it. Hence they attain N−p. The stated inverse for d>p follows because the plateau at N=pq is L_q, the last residue r=p−1 gives U_q, and U_q+1=L_(q+1).

Examples: for p=5 and d=1,...,14 the optimal counts are
```
6,7,8,9,10,13,14,15,18,19,20,23,24,25.
```
For p=3 this reduces to the [earlier nine-for-five distance law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/818b5e43d905f31337770c32469aa82e3a38480e/sources/project03-ternary-four-root-exact-arbitrary-fault-budget.md). None of these count or height statements uses an extra requested digit or alters the original Lean vanishing theorem.
