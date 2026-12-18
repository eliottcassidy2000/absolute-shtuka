# The first common order-75 Witt sector weight is exactly 114

For p=5,e=2 at depth three, with raw order at least 75 in each of the three original sectors, the first nonzero homogeneous degree is **114**. The weight-114 head form (xy(x−y))^38 attains it. The [proof through weight 112](https://github.com/eliottcassidy2000/math/blob/d92c7fdca0b507387fe80b687bc43790664983a5/research/ramanujan-witt-order-75-no-three-sector-through-112.md) left only weight 113. Below is an exclusion at that boundary. No original slot ceilings are used, so adding any ceilings cannot create a smaller survivor.

Use original collapsing Witt slots X,Y,U=X−_W Y, heads x,y,u=x−y, first tails A,B, and second tails X₂,Y₂. Let a(i)=max(0,ceil((75−5i)/2)). The [depth-three normal form](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8383e2be21273facf92cdd0b1a78efcfe56d2db1/sources/heraclitus-original-witt-depth-three-local-normal-form.md) gives the repair R of weight 50 and order 75, with highest second-tail term x^25 X₂. The pair charts have the same one-slot normal form and independent vanishing bounds.

## Second tails

Three second-tail letters are impossible: two in one slot cost at least weight 75 and one in the other at least 50, or three in one cost at least 100 and the other still costs 38. At weight 113, a square X₂² in the top second-tail part can only come from R_X X₂ times the minimum opposite head y^38. Hence its coefficient is a scalar times x^25 y^38. In the U,Y chart the coefficient of U₂² is the same polynomial expressed in the rotated heads (the leading change is X₂=U₂+Y₂), but must be a scalar times u^25 y^38. These different powers cannot agree nontrivially. Similarly the Y₂² coefficient vanishes using the U,X chart. The remaining X₂Y₂ term would create a Y₂² term in the U,Y chart, already excluded by the same argument for the shared Y axis. Thus the quadratic part vanishes.

For linear second tails, the bounds from the proof through weight 112 give
```
113 ≥ 25+5k+a(k)+2 min(25,a(k)),
```
where k is the greatest first-tail degree of the coefficient. The published right sides at k=0,…,9 allow only k=0; k>9 is impossible by deficit. The coefficients are therefore scalars times x^25 y^38 u^25 for X₂ and x^38 y^25 u^25 for Y₂. In the U,Y chart the coefficient of Y₂ is their sum and needs divisibility by u^38, since it is a second tail in the noncollapsing slot and no other tails occur in its coefficient. After removing x^25 y^25 u^25 this requires u^13|(c y^13+d x^13). On y=1, a nonzero such polynomial has at most a simple root at x=1 because 13 is nonzero mod 5. Both coefficients vanish.

## First tails

Take the highest first-tail degree k of a surviving head-and-first-tail polynomial. The prior degree bound forces k≤15 (for k≥16 the lower bound 5k+max(0,(150−5k)/2) exceeds 113). In the coefficient of A^i B^(k−i), each of x^a(i), y^a(k−i), u^a(k) must divide. At k=0 the head degree is at least 114. For 1≤k≤15, the powers use either precisely degree 113 including the tail weight, or degree 114. For even k, only odd i attain 113, so the pure powers of A and B have zero coefficient. For odd k all i attain 113. There is therefore no extra head freedom in a nonzero coefficient.

Divide the top tail part by u^a(k) and set x=y=1. In the shear chart, only the pure collapsing U₁^k term can survive this operation: other terms require at least one extra power of u. Therefore the specialization is a nonzero scalar multiple of (A−B)^k (nonzero since any individual allowed coefficient is a scalar times the forced head factors). This is impossible for even k, since the pure A and B terms were absent.

For odd k, dehomogenize at y=1, write z=x, and normalize that scalar to one. The divided top form is
```
sum_i (-1)^(k−i) binom(k,i) z^a(i) A^i B^(k−i).
```
Set A=U₁+B, the top part of the inverse Witt change. If 5∤k, the coefficient of U₁^(k−1) B is k(z^a(k)−z^a(k−1)), which vanishes to order one at z=1 (the two exponents differ by 3). The U-sector requires order a(k−1)−a(k)=3. If k=5 or 15, take instead U₁^(k−5) B^5. By Lucas, only i=k,k−5 contribute. Their sum is a nonzero scalar times z^a(k)−z^a(k−5), now with exponent gap 13. It again has order one but needs order 13. Thus every k is excluded. Lower first-tail terms and Witt carries cannot change this calculation at the highest first-tail degree.

This closes the first degree in this particular source-local intersection, not the three-sector Hilbert series, a certificate existence statement, or an absolute-shtuka comparison.
