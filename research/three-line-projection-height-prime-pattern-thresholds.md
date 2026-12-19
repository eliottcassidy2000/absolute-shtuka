# Linear projection height is an exact prime-pattern problem in the three-line test

Extend the [height-q lower bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/769473fc078ae092c05754278ea0482d69a8a0b1/research/euler-three-line-idempotent-exact-height-obstruction.md) for the fixed primitive columns e₁,e₂,(1,4). Let M(B) be the minimum max-entry height of an integral rank-one projection preserving the three Smith factors for every prime ≤B, and q the next prime. The following sharp gap separates two kinds of finite lifts:
```
If neither row entry is a unit, the height is at least 4q−2.
```
As a consequence
```
liminf M(B)/B = 1   if at least one of p,p±4 or p,4p±1 has infinitely many prime pairs;
liminf M(B)/B ≥ 4   otherwise.
```
In fact, infinitely many height ratios bounded strictly below four are equivalent to infinitude of one of exactly those four prime-pair families. This is a reduction of the height question in the fixed three-line model; it does not settle the prime patterns or a global shtuka height bound.

## The gap below four

Write the projection as v(a,b), with v primitive, xa+yb=1 for v=(x,y), and height |v|∞ max(|a|,|b|). The three absolute reads |a|, |b|, |a+4b| are nonzero and have no prime divisor ≤B. In particular a,b are odd. If neither is a unit then each has magnitude at least q. Put m=|v|∞.
* m=1 is impossible: with both coordinates nonzero the Bézout read is even, and with just one coordinate it forces a or b to be a unit.
* m=2 forces coefficient magnitudes 2 and 1, and the triangle inequality applied to the Bézout equation shows max(|a|,|b|)≥2q−1.
* m=3 forces magnitudes 3 and 2 (opposite parity and primitivity), so max(|a|,|b|)≥(3q−1)/2 and the height is at least (9q−3)/2.
* m≥4 costs at least 4q.

Suppose a solution has height O(B) while B tends to infinity. Each read has magnitude O(B), since |a+4b|≤5 max(|a|,|b|). If a read is not a unit it is a prime: a rough composite has magnitude at least q². A height below (4−δ)B therefore has exactly one unit among a,b (two units violate the third read for B≥5). The row with a unit has a Bézout vector of height one, so we may use its coordinate vector. Its remaining reads are a prime p and one of the positive prime patterns p±4, 4p±1. Conversely every sufficiently large pair gives such a unit-row witness, by choosing B one below the smaller nonunit prime. Its height is p and B=p+O(1). The established lower bound q gives the stated liminf dichotomy; if none of the pair patterns is infinite, even a sequence bounded below four by a fixed margin is impossible.

## What exactly would attain the second threshold?

If those four prime-pair families are all finite, then liminf M(B)/B=4 is equivalent to infinitude of at least one of the four correlated prime triples
```
p, 2p+ε, 6p+ε          or          p, 2p+ε, 9p+4ε,       ε∈{−1,+1}.
```
Indeed along a height ratio tending to four and with no unit coordinate, m must be two for large B. Values m≥5 cost at least 5q; m=3 costs asymptotically 4.5q; and m=4 has primitive opposite-parity coefficients of magnitudes 4 and 1 or 4 and 3, giving a ratio at least 16/3−o(1). Since all three reads are units mod 3, a≡b mod 3, and the Bézout row forces x+y≠0 mod 3. Among the m=2 possibilities the coefficients are therefore of opposite sign. Up to negating both v and the row, the equations are a−2b=1 and 2a−b=1. Taking p to be the absolute value of the row coordinate with smaller asymptotic size gives the two displayed triple patterns. All their nonconstant reads are prime for large B as before. Conversely either triple with unbounded p gives height 4p+O(1) at B=p−1 using the same Bézout vector. The implication to a lower bound of four remains conditional only on the absence of infinite pairs; none of these prime patterns is asserted to recur.

This adds a structural obstruction to any proposed near-linear height estimate: first one must supply actual prime configurations, not merely locally admissible rows or a CRT lift.


## All further finite linear thresholds

Fix a primitive Bézout direction v=(x,y), and choose one integral row (a₀,b₀) with xa₀+yb₀=1. All rows for this direction have
```
a=a₀+yt,   b=b₀−xt,   a+4b=a₀+4b₀+(y−4x)t.
```
For an unbounded sequence with projection height O(B), the direction can be fixed after a subsequence (its max norm is bounded by the height ratio); each nonconstant absolute read is a prime for large B. A zero-slope read must be a unit. For the fixed direction, taking B one below the smallest nonunit absolute read is optimal, and gives limiting ratio
```
ρ(v)=max(|x|,|y|)² / min { |y|, |x|, |y−4x| : entry is nonzero }.
```
The signs of the three forms at either end of the parameter line can be handled by letting t tend to +∞ or −∞ and taking positive absolute values. Hence any finite liminf is the **least** such ρ(v) among directions that actually supply infinitely many prime configurations (bounded candidate ratios give finitely many directions). This is a statement about actual infinitely many configurations, not just local admissibility.

In this description local admissibility is particularly simple: a direction passes every local obstruction iff gcd(x+y,6)=1. Modulo two the good row must have a=b=1, making x+y odd. Modulo three, the three nonzero reads force a=b≠0, making x+y nonzero. At p≥5 each of the three forms removes at most one parameter value. A form cannot vanish identically mod p: if its coefficient vanishes it is parallel to the constraint xa+yb=1 and its constant value is a nonzero multiple of 1. Thus at least p−3 choices survive. This verifies the claimed local condition without invoking a prime-tuple conjecture.

For genuinely nonunit rows with m=max(|x|,|y|), both x,y are nonzero and the least nonzero coefficient magnitude is at most m−1: the coordinates cannot both have magnitude m with m>1 by primitivity. Thus the best conceivable ratio at fixed m≥2 is m²/(m−1), and the direction (m,−(m−1)) attains this **as an admissible pattern** (not as an infinite prime result). Its coordinate sum is one and its third coefficient is −(5m−1). The first possible genuinely nonunit thresholds are therefore 4, 9/2, 16/3, 25/4, … in this fixed-direction comparison. If a zero-slope form is the third rather than one of the two coordinate reads, then v=(±1,±4) with matched signs and ρ=16; this is one of the same 4p±1 pair patterns with a nonunit row.
