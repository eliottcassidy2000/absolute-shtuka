# The erased-prime threshold over every intermediate field

Let m be the cyclic order bound and K a characteristic-zero number field, embedded in C. Require the local characteristic polynomial to be defined over K. Read one representative of every rational Galois orbit of power traces except the coatom orbits of conductors p in a nonempty set S of prime divisors of m. Retain rank. Write
```
H = Gal(Q(ζ_m)/(K ∩ Q(ζ_m))),
h_p = |image(H → (Z/pZ)^×)|.
```
Then the first ambiguous rank is **min_(p∈S) m h_p/p**. The minimizing prime P is unique. There is exactly one first collision fiber, of cardinality **1+(P−1)/h_P**.

This interpolates the [rational and complex coatom laws](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3a19a06c63fef2e0903bb7d44ee455a9a5efd100/sources/artin-rational-coatom-erasure-rigidity-and-prime-pair-collisions.md) without assuming H splits as a product over primes. It is about coefficients of a local cyclic characteristic polynomial, not the existence of a global Artin representation.

## Proof

The nonnegative integer multiplicities of ζ_m^j are H-invariant exactly when the characteristic polynomial is defined over K. In comparing two such polynomials, let z(j) be the integral difference of multiplicities. The Fourier support lies in the erased coatom orbits; all other orbit conjugates vanish if their named representative vanishes. Fourier inversion writes the difference uniquely as
```
z(j) = Σ_(p∈S) f_p(j mod p)
```
with each f_p of mean zero. The functions are integer valued: varying only the p-residue shows their within-axis differences are integral, so their common fractions have denominators dividing p. The sum is integral, and distinct prime denominators force all fractions to vanish. Each f_p is invariant under the image H_p, by uniqueness of the centered decomposition and the H-invariance of z. This last step involves no product assumption on H.

If f_p is nonzero, its positive and negative masses are at least h_p. The orbit {0} is a singleton and every nonzero orbit has h_p labels; at least one sign is supported on a nonzero orbit, and the two sign masses coincide. Independent CRT coordinates and conditional convexity imply m E|z|/2 ≥ m h_p/p for each active axis. Because h_p divides p−1, no ratios h_p/p for distinct primes agree. At the minimal rank only the minimizing axis P can be active.

Its minimal signed differences have positive and negative mass h_P. Each sign consists of one full nonzero orbit with multiplicity one, or h_P copies of the singleton 0. There is no common padding at the first rank. These 1+(P−1)/h_P packets, extended constantly over all eigenvalue indices in their residue classes modulo P, give the whole first fiber. Their differences vanish on every retained orbit and each packet individually defines a K-polynomial.

## Comparisons at order 30

Erase the conductors 2, 3 and 5. Over Q the first rank is 15 and the fiber is binary. Over Q(√5), the image sizes at 2,3,5 are 1,2,2, so conductor 5 governs rank 12 and a three-way fiber. Over Q(ζ_30) or C the first rank is 6 with a five-way fiber. Thus a partial coefficient field can switch the first failing prime before reaching the fully split case.

At the unrestricted first rank the exact-order filter is simple: if P occurs to exponent one in m, discard the all-zero packet; if P has exponent at least two, even the zero packet includes labels of valuation exactly one but none of valuation zero, so discard it there as well. Nonzero packets have eigenvalues of order carrying the full P-power, and the other prime powers are always present in the constant lifts over the residue classes. Hence there are (P−1)/h_P exact-order candidates at that rank. If this leaves only one, the exact-order threshold is higher and is not priced by this result.

## Exact mixed-axis price, including correlated coefficient fields

For a specified set of active erased primes, the first possible rank is m/2 times the smallest expected absolute sum of the following independent centered variables, choosing the signs on the skew axes:
- A prime p with h_p<p−1, or p=2, uses +1 and −1 with probability h_p/p each, and 0 otherwise.
- An odd prime p with h_p=p−1 uses either orientation of pB_p−1, where B_p is Bernoulli with mean 1/p.

For the first collision involving *at least* k active primes, minimize over k-element sets: conditioning on fewer than all active axes can only reduce expected absolute value, and every proposed k-axis distribution is realized by an H-invariant integral difference. In particular no higher-coordinate Galois coupling is needed for this coatom model.

**Proof of the axis reduction.** A proper image has at least two nonzero label orbits of size h_p. Give them opposite signs to realize the symmetric law. At p=2 use the two labels. Every nontrivial integral mean-zero axis function has positive and negative expected mass at least h_p/p. For 0≤t≤1 its upper positive-part expectation E[(X−t)_+] is at least (1−t)E[X_+], since positive values are integers. For t≥1 the corresponding expectation of the proposed symmetric law is zero. Apply the same test to −X for negative thresholds; equal means give the convex-order comparison. A full odd-prime image has only two label orbits, so its functions are integer multiples of the skew law and cannot improve on magnitude one in their chosen orientation. Conditioning on the other axes applies each convex-order reduction to the absolute-value cost.

For two axes the normalized rank (rank/m) therefore has the explicit choices:
- Two symmetric axes, costs u=h_p/p and v=h_q/q: u+v−2uv.
- One symmetric and one full odd-prime axis q: 1−1/q. A variable supported in [−1,1] cannot change the sign of the skew variable in the conditional absolute-value calculation.
- Two full odd-prime axes p<q: 1−1/q, with opposite orientations. The opposite-sign sum is pB_p−qB_q, while the same-sign cost is 2(1−1/p)(1−1/q).

For m=30 and K=Q(√5), the 2-leg and 5-leg are symmetric, and the 3-leg is skew. First ambiguity is rank 12, but first ambiguity that changes two prime directions is rank 15, using 2 and 5. This exact mixed-axis statement is over K with order dividing m.

## Exact order: the minimum of single-axis prices is always sharp

Let p^a be the top power of p dividing m and D_p=[K(ζ_(p^a)):K]. A prime is called binary here if h_p=p−1 (including p=2). The exact-order first ambiguity rank is the minimum of the following prices over erased primes:
```
nonbinary p:   m h_p/p,
binary p:      m(1−1/p) + D_p.
```
This includes the previously proved [one-binary-prime and separated-price criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ed9d34ae71bdb0bd54eb43625b7bf88306ab68c6/sources/artin-intermediate-field-coatom-exact-order-padding-criterion.md). The mixed-axis law above lets us remove the restriction on how many cheap binary primes are present.

A nonbinary single direction has at least two nonzero packets, already of exact order. On a binary axis the two ordinary packets include one whose labels are all divisible by p. Both can be restored using one common K-orbit of a primitive p^a root, of size D_p. This cost is necessary for that direction: any common padding that gives the deficient factor full p-exponent includes a single eigenvalue whose order contains p^a, and its whole K-conjugacy orbit has at least D_p elements.

For a lower bound, any collision using a nonbinary prime is already priced by that prime's unpadded single-axis lower bound. Suppose all active primes are binary. If at least two are active, let p<q be two of them. The single-axis candidate at the smallest active prime is below m, since the complementary part contains a larger prime, and D_p≤φ(p^a). If any active coefficient has magnitude two or more, conditional convexity costs at least m, too high. Thus only unit orientations need be considered in a potentially improving mixed trade.

Two same-oriented active primes p<q have conditional rank lower bound 2m(1−1/p)(1−1/q). This is at least the padded p-price, since m/p^a≥q and 1−2/q≥1/q for q≥3. In particular any trade involving at least three binary primes contains such a pair. The only unreduced case is exactly two binary primes with opposite orientations. There the signed multiplicity is, up to global sign, pB_p−qB_q, with B_p testing the zero CRT residue. Its first unpadded rank is m(1−1/q); one sign is supported solely on the q-zero slice and therefore *must* gain a common primitive q^v_q(m)-order eigenvalue orbit. This costs at least D_q, so the mixed trade cannot beat the padded q-candidate. A trade in a single binary direction has the same deficiency regardless of its coefficient magnitude. These exhaust the possibilities.
