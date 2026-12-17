# Pooling two binomial Frobenius wings: the exact collision criterion

The [single-wing result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6e5fb55af36f2ac08919f859589e233e202ac9b8/sources/project11-binomial-frobenius-first-extension-sufficient.md) says the shortest return separates all affine profiles at a fixed characteristic p and degree t, with p∤t. Here the degrees s,t of two wings are known, but root counts are pooled and do not identify the originating wing. The wings are a disjoint union of geometric root sets (or kept as formally separate packets); this is not an assertion about merging overlapping roots without multiplicity.

## Closed rule

For each prime q where v_q(s)≠v_q(t), form its *first distinguishing order*
```
r_q = ord_{q^(1+min(v_q(s),v_q(t)))}(p).
```
For any two **distinct** allowed shortest lengths u,v common to both wings, swapping them between the wings gives the same pooled cycle profile exactly when
```
lcm(r_q,u) = lcm(r_q,v)   for every distinguishing prime q.
```
**Every collision is of this form.** In particular, when s=t all collisions are label swaps; at fixed unequal s,t, identity multipliers modulo lcm(s,t) never collide. If a collision exists, one named first-extension read on either wing resolves it. For any number of wings all of the same degree, the full pooled cycle profile still recovers the multiset of individual profiles: the profile vectors of the different shortest lengths are independent by their distinct first nonzero entries in increasing extension degree.

## Proof

Denote by G_t(k)=gcd(t,p^k−1). The affine iterate always has either zero or G_t(k) fixed points, since its fixed points solve one linear congruence. By the single-wing result the shortest cycle u divides every cycle, so some fixed point exists in extension degree k exactly when u|k. Thus the fixed-point count is G_t(k)·1_(u|k). Fixed-point counts at all extensions and cycle counts determine each other by divisor inversion.

A nontrivial collision demands that each individual wing changes its shortest cycle. Move one wing's difference to the other side of the equality and use the positivity of G_s,G_t. The two differences of divisibility indicators must have precisely the same signed support. A nonzero difference 1_(u|k)−1_(v|k) determines its ordered pair uniquely: for incomparable u,v the least positive and negative support elements are u and v; when u|v and u≠v, the least positive support is u and the least multiple of u missing from that support is v; the other comparable case is the negative version. This forces a swap.

After a swap, equality says G_s(k)=G_t(k) wherever exactly one of u,v divides k. These gcds differ precisely on the union of the classes r_q|k, by taking the first prime power where s and t have unequal exponents. On the multiples of r_q, the two shortest-length indicators agree exactly when their lcms with r_q coincide. This proves necessity and sufficiency. If s=t, there are no distinguishing primes. If s≠t but p is the identity modulo lcm(s,t), every r_q=1 and the condition forces u=v.

## Smallest unequal-degree obstruction

At p=3 use degrees 2 and 4. In degree two the choices are identity versus a transposition. In degree four, b=0 gives two fixed points and one transposition, while b=1 gives two transpositions. The two swaps have pooled profile **two fixed points and two transpositions**, so they agree at every extension, not just a finite list. Here the only distinguishing order is ord₄(3)=2, which absorbs 1 vs 2. They can be implemented in separated residue clusters using the normalized binomial pairs (X²−1,X⁴+1) and (X²+1,X⁴−1); place the two wings at different centers and scale their normalized offset rows by a power of 3 to avoid overlap. The normalized wings are separable at 3. This example does not determine a marked Witt lattice or imply a terminal nonvanishing result.

The criterion can be replayed from the [cycle traversal in the original single-wing note](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6e5fb55af36f2ac08919f859589e233e202ac9b8/sources/project11-binomial-frobenius-first-extension-sufficient.md): for every pair of degrees, consider one profile per offset class, add their cycle-count vectors, and check equality against the swap and lcm rule. Conceptually this is a different information loss from the [unsigned/marked tournament trace loss](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fca24e21ec97bbb567728d454e9cee0685d1b96c/sources/project11-trace-ideal-marked-three-sheet-tournament.md): even **exact** integer counts at every extension can fail when the shore mark disappears. The [Golay overlap compression](https://github.com/eliottcassidy2000/math/blob/aff5aa9b244f40c7801589e3603ec1895d9a6ff3/research/rule90-golay-overlap-parity-sharp-fixed-adaptive-phase-banks.md) likewise separates a full grouped phase invariant from labeled inputs, and the [two-sided Mondrian CRT read](https://github.com/eliottcassidy2000/math/blob/bba8894e2a383989d72be138ef6875f130e1a200/research/mondrian-two-prime-rounding-superadditive-merged-gaps.md) is a separate example where the first differing local period governs pooled behavior.
