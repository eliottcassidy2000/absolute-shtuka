# Rank-two complex collisions with the primitive trace retained

In the [complex rank-two divisor-orbit model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f31f6ae0dbe569f50240f68f0c3b7015e03dda6a/sources/artin-complex-rank-two-arbitrary-orbit-noise-exact-distance.md), suppose the trace at exponent 1 is trusted and not erased. The even-order exception has a complete fiber classification. Odd order remains injective.

Put m=2n. Among retained even divisor reads d=2e, take the gcd g of their e labels (include e=n for the trusted rank). Then every nontrivial fiber consists of **g antipodal pairs**, and if g>1 there are exactly n/g such fibers. The labels in one fiber are a modulo n/g, where a represents {ζ_m^a,−ζ_m^a}. Requiring exact order m leaves φ(n/g) populated fibers, each of size **φ(n)/φ(n/g)**; when this size is one none is ambiguous.

Consequently the fewest erased reads needed for a fiber of size g, for any divisor g>1 of n, is **τ(n)−τ(n/g)**. Erase exactly the even reads 2e with g not dividing e. Thus in this retained-primitive regime the minimum distance is τ(n)/(1+max v_q(n)) if n>1, and its maximum first-fiber size is the largest prime q attaining that maximal exponent. For n=1 there is only one antipodal pair and no primitive-retained ambiguity.

## Why a single trace collapses the problem

The sum of two unit complex numbers determines the unordered pair if the sum is nonzero: their midpoint is fixed and the two endpoints are the intersection of the unit circle with the perpendicular line through it. Hence different pairs with the same primitive trace must be antipodal. This also rules out all nontrivial fibers when m is odd. For an antipodal pair all odd-power traces vanish, and at exponent 2e the trace is 2ζ_n^(ae). Two labels agree on all retained traces precisely when n divides e(a−b) for every retained e, equivalently when a≡b mod n/g. These labels exhaust the kernel. The lcm of the two eigenvalue orders is m/gcd(a,n), so exact order is the condition a∈(Z/n)^×; reducing units modulo n/g gives the stated fibers and counts. For any desired g, omitting all e not divisible by g is necessary; keeping the rest attains it and leaves the trusted rank. Finally for nontrivial g the largest possible τ(n/g) is achieved by g=q for a prime with maximal exponent in n, because removing extra prime factors or a larger number of levels strictly lowers the divisor count.

## When an unrestricted minimum can keep the primitive read

Combine this with the published unrestricted distance τ(m)/((A+1)(B+1)), where A≥B are the top two prime exponents of m, B=0 if m is a prime power. For m with at least two distinct primes, the primitive-retained minimum equals the unrestricted minimum **exactly when v₂(m)=1 and B=1**. Indeed if a=v₂(m) and b is the largest odd prime exponent, the quotient of the two minima is
```
a(A+1)(B+1) / ((a+1)(1+max(a−1,b))).
```
If a>b this is b+1; if a=b it is a; if a<b it is a(B+1)/(a+1). These give the equivalence. At pure powers 2^a with a≥2 the two minima agree and the primitive-retained first fibers are binary.

For example m=6, retain the primitive trace and erase only exponent 2. The three antipodal pairs {0,3},{1,4},{2,5} all share the remaining traces and this is already minimum distance. Exactly two have exact order six. Thus **even order does admit a minimum three-way fiber**, with the primitive trace still present. More generally at m=2q for an odd prime q, one erased orbit leaves q such candidates, or q−1 of exact order. The note does not classify minimum erasures that remove the primitive read.
