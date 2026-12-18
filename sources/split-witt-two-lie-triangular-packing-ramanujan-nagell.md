# Perfect two-lie transcript packings are Ramanujan–Nagell solutions

The [twelve-check first-split obstruction](split-witt-two-lie-first-split-twelve-check-obstruction.md) is the only nontrivial obstruction of its type at an exactly full transcript count. The abstract transcript sphere can be exactly full only at native/check pairs
```
(n,q) = (0,0),(0,1),(0,2),(1,4),(78,12).
```
Among these, (78,12) is the only one that fails parity feedback. This does not classify optimal capacities when the sphere has spare leaves.

Fix the native transcript and translate it to zero. Put m=n+q. With at most two lies the required leaf count is
```
W(n,q)=1+q+binom(q,2)+n(1+q)+binom(n,2)=1+binom(m+1,2).
```
Thus W=2^q is equivalent to (2m+1)^2+7=2^(q+3). By [Nagell's theorem](https://projecteuclid.org/journals/arkiv-for-matematik/volume-4/issue-2-3/The-Diophantine-equation-x272n/10.1007/BF02592006.pdf), the positive possibilities for 2m+1 are 1,3,5,11,181. Their powers q+3 are respectively 3,4,5,7,15. This gives exactly the displayed list; the translation is simply triangular-number completion, not numerical matching.

For n=0 there is nothing to decode. For n=1, four fresh singleton reports plus the native flag give a fivefold repetition code. For n=78, a parity of weight k cannot bisect the sphere: the split quadratic has discriminant 89 by the cited obstruction. The companion construction at n=77 is [verified by the eleven/twelve-check replay](https://github.com/eliottcassidy2000/math/blob/9b5061163fea28fe1fb6dcd3c96401f160f9cf89/research/split-witt-two-lie-eleven-twelve-check-capacities.md).

## Exact first-parity feasibility with spare leaves

For q>=1 and W<=2^q let L=2^q−W. The zero branch for a weight-k first parity requires Z=W−m+k²−(m−1)k leaves. Both branches fit precisely when |2Z−W|<=L. Completing the square gives the equivalent test
```
exists 0<=k<=n:  m−1−2L <= (2k−m+1)^2 <= m−1+2L.
```
In particular a perfect sphere needs m−1 square, with the root lying in the range of possible parity weights. This exposes exactly which part of the integer obstruction is caused by the first physical feedback query. It is a necessary condition for a full parity tree, not a continuation theorem.

The triangular sphere sees the union of native and feedback error sites. The square after the first split is specific to parity probes: the same named parity couples the singleton and pair errors. The result concerns recovery of a determinant register, not arithmetic gluing.
