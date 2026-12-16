# Rational octavic returns: exact box-four tuple constants and a dyadic support gate

For rational W≠0, use U=1/W−1 as in the [direct box-four comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/592fed3fc6d90eba1961d6feb4f7388f87da133c/sources/octavic-box-four-direct-return-height-constants.md). With X+X⁻¹=2U, Y+Y⁻¹=1/(U+1)−2 and the same tuple P, the sharp rational-address bounds are
```
2h(X) ≤ h(U)+log 2,
2h(Y) ≤ h(U)+log 2,
2h(U)−log 2 ≤ h(P) ≤ 2h(U)+log 8.
```
The first upper constant is a supremum; the Y and tuple upper constants are attained at U=1 in the unrestricted chart. If the generic branch excludes this marked address, rational U→1 with odd denominators approach the same suprema. This considers rational return addresses, not rational X or Y.

At finite places the same normalized ratios from the direct comparison are at most one. At infinity U is real. For X, M(X)=1 on |U|≤1 and M(X)=|U|+√(U²−1) otherwise. Thus its ratio against max(1,|U|) is at most two, approached at large integral U, where there is no finite loss. For Y there are two cases. If Y is nonreal it and its conjugate are reciprocal, so M(Y)=1 and the normalized numerator |U+1| is at most two. If Y is real, put z=Y or Y⁻¹ in [−1,1]. The inverse ratio's denominator max((z+1)²,z²+z+1) is at least 3/4, so even 4/3 suffices on this branch. At U=1 the Y case is nonreal and the normalized ratio is two. The tuple square-root ratio is consequently at most 2√2, with equality at U=1, and the exact finite ratio is one there. The prior lower equality still occurs at U=−3/4.

The slow-divisor pair also improves on this real chart:
```
h(U−1)+h(4U+3) ≤ 2h(U)+log 7.
```
The normalized finite factor is at most one. On the real interval [−1,1], the archimedean product of the two max-with-one norms is at most seven (on [0,1], the first norm is one; on [−1,0] the product is at most three). On u≥1 it is (4u+3)/u² for u≤2 and 4−1/u−3/u² otherwise. On u≤−1, writing t=−u, it is 4+1/t−3/t², at most 49/12. Hence seven is sharp at u=1, and is approachable with odd denominators even when the marked points are removed.

## Common-exponent dyadic support

Under the [common-exponent normalized divisibility gate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/aaf9db02c65c8ab4f07db00037eec3435a45bfdd/sources/octavic-dyadic-common-exponent-exact-ramification-gate-20261216.md), let v be any dyadic place outside coefficient support. Put e=v(2) and a=v(W). Rationality gives a=e·ord₂(W), so the balanced region 0<a<e is empty. The outer profiles each contain the entry e after subtracting the minimum, whence N divides e. The extra radical charge for such dyadic places is therefore at most (d/N) log 2 instead of (d/4) log 2, and is zero if d<N. In particular, if the coefficient field is already the natural coordinate field Q(X,Y) of degree at most four, all dyadic places must be in the coefficient support for N≥7. The degree qualification is important: arbitrary coefficient extensions can increase e.

Thus in the [common-exponent specialization of the four-divisor bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4103a7def55a0827826731eef798ce1a093aeae6/sources/octavic-mixed-exponent-return-cubic-four-signed-divisors-20261216.md), one can use the additive constant
```
((α+β)/2) log 2 + (log 7)/2 + (log 2)/N
```
for the radical comparison and d log 8 for the final tuple transfer. The same coefficient-prime slope is retained. This does not extend the full theorem or extract the missing shtuka definition.
