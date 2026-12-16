# Effective quartic field counts with prescribed marked tame ramification

For the even-return quartic rung, write A(s)=s²−2 and B(s)=(s+1)²−2. Fix **any finite set of locally realizable ordered squareclass pairs at odd primes**, including ramified pairs, for the two marked radicands. Then one can fix a progression in s on which a squarefree subfamily of the marked fields
```
Q(sqrt(A(s)),sqrt(B(s)))
```
has a count by absolute discriminant at most Y of
```
C Y^(1/8) + O_(progression,ε)(Y^(1/12+ε)),       C>0.
```
This strengthens the [unramified marked density and Pell tail](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d6c801f4c73b5742c01de7dc0392a2406018d6e3/sources/octavic-quartic-positive-density-and-discriminant-count.md). Local realizability is tested by the [marked tame squareclass table](https://github.com/eliottcassidy2000/absolute-shtuka/blob/eb4f36c355b22d3cc7cbf240783e118bcc865043/sources/octavic-quartic-rung-marked-tame-squareclass-table-20261216.md). No claim is made for incompatible profiles or for all fields in the rung.

## Fix the marked places first

Include 7 in the fixed odd modulus Q (choose either specified class or an arbitrary legal one). For each odd p|Q choose a sufficiently precise residue neighborhood of a local witness. This fixes the two finite valuations and unit squareclasses, because the local squareclass is open and both radicands are nonzero at the witness. CRT gives a single class s≡s₀ mod Q. Set C_A and C_B to the products over p|Q of p raised to the integer part of half the corresponding valuation. Then A'=A/C_A² and B'=B/C_B² have squarefree parts already fixed at p|Q; require them squarefree elsewhere. Dividing by known squares preserves the named local fields.

Any common odd divisor of A and B divides 7, since B−A=2s+1 and at that residue A=−7/4. Therefore on the retained subfamily G=gcd(A',B') is either 1 or 7 and fixed by the chosen valuations. At 2 exactly one radicand has valuation 1 and the odd one is 7 mod 8, unchanged by the divisions by odd squares (or by 7² in the third radicand). For large s the two radicands and their product squareclass are nontrivial, since the reduced radicands grow and share at most 7. The discriminants of the three quadratic subfields multiply to
```
Disc = 64 (A'B'/G)² = 64 [A(s)B(s)/(C_A² C_B² G)]².
```
The division by G is necessary if the two marked factors ramify together. For example s≡3 mod 49 forces v_7(A)=v_7(B)=1 and G=7, and the formula already gives Disc=12,544 at s=3. The expression is strictly increasing for retained s≥2, so these fields are distinct even without regarding their marks.

## Effective simultaneous squarefree count

Use Möbius inversion on odd square divisors coprime to Q, truncating the two divisor variables separately at T=X^(1/3). For each raw quadratic x²−2 (x=s or s+1), the number of x≤X+1 admitting **any** square divisor d² with d>T and gcd(d,2Q)=1 is O(X^(2/3) log X). Indeed for T<d≤X^(2/3), there are at most 2^ω(d) roots modulo d² by odd-prime lifting, so summing (X/d²+1)τ(d) has this bound. For larger d, write x²−2=m d². Then m=O(X^(2/3)); square m is impossible. In each real quadratic field Q(sqrt m), an element x+d sqrt m has norm 2, is totally positive, and lies in [1,2(X+1)]. There are at most two norm-2 ideals. Within each ideal distinct positive generators have uniformly separated logarithms, since a totally positive unit of norm one bigger than 1 has integral trace at least 3. Thus the same O(X^(2/3) log X) bound holds for the large-d range. The discrepancy caused by truncating both Möbius sums is supported on these tail x; the truncated weights are bounded by divisor functions of A and B, hence cost O_ε(X^(2/3+ε)).

For the two truncated variables d,e, square divisibility is impossible if they share a prime: all common primes of A and B lie in Q. Otherwise CRT gives the expected main term on Qd²e² modulo classes, with total error bounded by (Σ_(d≤T)τ(d))²=O(T² log² X). Extending the main term in both variables to infinity costs O(X log X/T) by absolute convergence and the divisor sum bound. The count of retained parameters s≤X is therefore
```
D_Q X + O_(Q,ε)(X^(2/3+ε)),
D_Q = Q^(-1) prod_(p odd, p∤Q, p≡1 or 7 mod 8) (1−4/p²).
```
Inverting the explicit monotone discriminant gives C=D_Q(C_A² C_B² G/8)^(1/4), and the displayed Y error after relabeling ε. The original comparison chart and its empty coefficient support are unchanged. No simultaneous rational-coefficient power lift or cross-prime shtuka comparison is asserted.

## Uniformly prescribing the primes up to a logarithm of the discriminant

For every fixed η>0 and every sufficiently large Y, one may prescribe both unramified marked signs **at every prime 7≤p≤(1/8−η) log Y** (when the displayed bound is positive), and obtain at least Y^(1/8−o(1)) distinct fields satisfying that entire list, uniformly in the choices. This strengthens the fixed-progression result by retaining the **union** of the allowed classes, not by taking one class at every prime.

Write X for a fixed constant times Y^(1/8), chosen to keep the discriminant ≤Y, and y=(1/8−η)log Y. Keep one allowed class at 7 with modulus 343 (and the fixed division by 49 in the fully split case). At each p≥11 use all classes giving the prescribed unit signs. The [local realization calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8642b990474879635703addfc2c65018882065b8/sources/octavic-quartic-rung-local-profile-realization-20261216.md) supplies at least c·p such classes for an absolute c>0, by the genus-one bound and the finite small-prime table. Their union consists of R classes modulo Q=343·prod_(11≤p≤y)p, with R/Q≥343^(−1)c^π(y)=X^(−o(1)). By the prime number theorem Q≤X^(1−δ) for some δ>0 depending only on η (the harmless fixed factors do not change this).

Uniformly on [X/2,X], redo the two truncated Möbius sums with T=(X/Q)^(1/3). The full discarded-square tail is still counted only once over the ambient interval, not once per class: its weighted cost is O_ε(X^ε(X/T+X^(2/3))). Indeed the small-divisor tail estimate starts at this T, and the same large-divisor Pell argument starts at X^(2/3). For the retained terms, CRT over the R residue classes gives total error O(R T² log² X). Extending the main Euler product costs O(X(R/Q) log X/T). Since Q≤X^(1−δ), these errors are all O(X^(1−δ/4)) after taking ε small (and decreasing δ if necessary). The main term is ≫X·R/Q=X^(1−o(1)), because the omitted-square product stays bounded away from zero. The distinctness proof applies unchanged: the removal of squares at 7 is fixed for the whole union and all other marked primes are units, so the discriminant is strictly increasing with s. Thus every allowed sign pattern has many distinct fields, not just one CRT witness. The bound concerns this comparison family only.
