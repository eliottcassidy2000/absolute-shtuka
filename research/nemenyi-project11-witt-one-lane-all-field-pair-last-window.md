# The last Witt alias cutoff and its final window for every field pair

Consider the standard coordinate weights 1,p,…,H=p^(m−1) of one length-m Witt lane, and fields F_(p^f), F_(p^g) with f<g and f not dividing g. Set
```
a=p^f−1, b=p^g−1, d=p^gcd(f,g)−1.
Wlow=(H−1)/(p−1).
L=(a+b−d)H + d Wlow.
```
Then the first permanently correct strict cutoff is **L+1**. At cutoff **L−r**, for 0≤r<H, the exact surplus over the common-field span is
```
#{(z_0,…,z_(m−2)) in {0,…,d}^(m−1) : Σ z_i p^i ≤ r}.
```
The digits describe *missing* lower-coordinate exponent weight. If d=p−1 this count is r+1. If d>p−1 different digit strings can hit the same missing weight. For F_16/F_64 at binary length three, a=15,b=63,d=3,H=4: the first permanent cutoff is 310, and the last four bad cutoffs have surplus 1,2,4,6 in descending order. Nested fields are trivial: the intersection is already the smaller field's operator span at every cutoff.

## Proof

Use [coordinate descent and the weighted barrier criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/14384449d89deb2fac665dad05126e95940e9ff9/research/riemann-project11-weighted-alias-component-descent.md). A terminal vector has exponents x_i≤a; exponents 0,…,d are canonical, with infinite escape height. Write B(x) for the smallest non-strict one-coordinate cap at which x joins a smaller exponent. For a terminal vector to be counted at strict cutoff N, it needs base weight W<N and also
```
N ≤ W + min_(i noncanonical) p^i (B(x_i)−x_i),
```
with infinite right side for an all-canonical vector.

In one dimension contract a-steps at caps at least a. The b-steps occur in order of their lower positive endpoint s, beginning at cap b+1. On the a representatives they correspond to the cyclic permutation x↦x+b mod a, with exactly d cycles. At cap a+b−d, the inactive edges are the last d representatives; one is missing in each cycle, so all remaining cycles have become connected paths. At cap one less there is one extra missing edge in a single cycle. Thus there is exactly one noncanonical exponent x_* with B(x_*)=a+b−d; all others escape earlier. See also the [one-lane cycle barrier formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/171c85c2423b3ab33a456abdcc4e33f553b5ebe7/research/euclid-project11-witt-one-lane-cycle-barriers.md).

If g≥f+2, any vector with a noncanonical coordinate **below** H has terminal cutoff at most
```
a Σ p^i + (H/p)(a+b) ≤ H(2a + (a+b)/2).
```
This is strictly less than (a+b−d−1)H: b≥4a+3, and d≤a/3 because gcd(f,g) is a proper divisor of f. In fact the difference after dividing by H is b/2−3a/2−d−1≥a/6+1/2>0. So a vector reaching the last H cutoffs can be noncanonical only in its top coordinate. Its last cutoff is H B(x_top)+weighted sum of the lower canonical exponents. Taking x_top=x_* and all lower exponents d gives L; reaching L−r with r<H forces x_top=x_* and leaves at most r lower-coordinate deficit. The base weight fits because B(x_*)−x_*≥b−d. All canonical vectors already fit in this window.

If g=f+1, put d=p−1. Here b≡d mod a, so the [successor-residue rule](https://github.com/eliottcassidy2000/absolute-shtuka/blob/dda1cffb75add004fb4770a09481b5ebc061ad69/research/gauss-project11-witt-successor-residue-uniform-barriers.md) gives B(x)−x=b−d for every noncanonical x. A vector with a lower noncanonical coordinate then has terminal cutoff at most 2aH+(b−d)H/p=3aH, using b−d=pa. The end of the window is again controlled only by the top choice: L=(p+1)aH+H−1, and 3aH<L−H+1 when p>2. For p=2 the same comparison with the exact lower weight bound aΣp^i=a(2H−1) gives 3aH−a<L−H+1. This recovers the [known consecutive-degree/base-p digit case](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cec64eb3af9b30872159ab3130a999c54b5045a6/research/lagrange-witt-alias-kruskal-repunits.md). The new reduction is that all other field pairs also have a top-only last window, including pairs with nonuniform escape increments and d>p−1.

Direct graph enumeration independently matched the formula for (p,f,g,m)=(2,3,5,2),(2,3,5,3),(2,4,7,2),(3,2,5,2),(2,4,6,2) throughout their final windows and at the first permanent cutoff. This concerns the finite translation-operator overlap; it does not supply a point retraction or integral descent.

## Name the final exponent with one modular inverse

The count did not need to name x_*. The activated cycle gives a short formula that does. For any positive periods a<b with d=gcd(a,b)<a, put n=a/d, k=(b/d) mod n, and let s be the inverse of k modulo n in {1,…,n−1}. Then
```
x_*/d = floor(n/s)              if 2s≤n,
x_*/d = ceil(n/(n−s))−1         if 2s>n.
```
Only the gcd class with positive representative d loses a merger at the last bad cap. Number its vertices 1 through n by dividing by d. Start the cycle just after the permanently omitted edge from n, so the labels in order are k,2k,…,nk, with zero represented as n. The second omitted edge, from n−1, cuts just after position n−s. Label 1 is at position s. The component not containing 1 therefore lies either strictly after position n−s (when 2s≤n), or at positions at most n−s (when 2s>n). The smaller-representative scan in that component is exactly the first positive integer j whose position js mod n, represented in 1,…,n, lies on the opposite side.

When 2s≤n, increasing j reaches position greater than n−s before its first wrap; the first such j is floor(n/s). When 2s>n, use u=n−s, so the positions initially decrease as n−ju. The first position at most u appears at j=ceil(n/u)−1, still before the wrap. Multiplying the least label of the extra component by d proves the formula. This recovers the [predecessor-residue special exponent](https://github.com/eliottcassidy2000/abstract-structures/blob/7e05c6fb13ab36c9b07c053b31017c29281e7a3d/abstract-concepts/witt-predecessor-residue-geometric-final-window.md), and covers period pairs with no successor/predecessor structure. An ascending-edge union replay agreed on all 6,262 eligible pairs with 2≤a≤80 and a<b≤125.
