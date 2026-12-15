# Exact mixed-prime constant for a two-row common pool

The [pure large-prime calculation](https://github.com/eliottcassidy2000/math/blob/f46ce21afdbb506ddd7068fc09a0a4277e2deb0e/research/chowla_same_source_two_row_pool_large_prime_sharp_height_20261215.md) charges one rational direction per large mark. [Parmenides’s many-row mixed-prime analysis](https://github.com/eliottcassidy2000/abstract-structures/blob/b8fec2d544a0b82916a47c49537397fe08abf9a5/abstract-concepts/common-row-pool-height-mixed-small-large-prime-bank.md) treats r≥3. In rank two the mixed effect has a sharp constant, uniformly over the actual small-prime rows.

Write Q for the product of the designated small primes; at each q dividing Q one local forbidden line through zero is fixed arbitrarily. Count primitive integer coefficient pairs up to simultaneous sign and height at most H in the sup norm, and assume every other marked prime exceeds 2H².

**Exact finite cutoff.** If A_Q(H) is the number of those directions not killed by any of the small-prime lines, the fewest further large primes needed to block the box is exactly A_Q(H). A pair of distinct directions has nonzero determinant of magnitude ≤2H², so no large mark can kill both. Conversely each surviving direction is primitive at its assigned prime and a nonzero perpendicular row excludes it. The chosen rows can be realized simultaneously by CRT. This is an adversarial worst-case count, not a statement that every large-prime bank blocks as many.

**Uniform asymptotic.** For 1≤Q≤H,
```
A_Q(H) = (12/π²) H² ∏_{q|Q} q/(q+1) + O(HQ log(2H)).
```
The implied constant is absolute and works for every choice of the small forbidden lines. For fixed Q and s large marks, the worst-case minimum successful height is asymptotic to
```
(π/√12) sqrt( s ∏_{q|Q}(1+1/q) ),
```
provided the large primes exceed twice the square of the heights being compared. This includes a growing small bank whenever Q log(2H) log(2Q)=o(H) at the relevant heights: the elementary bound on the reciprocal survival factor is ∏(1+1/q)≤Σ_{a≤Q}1/a. With {2,3,5}, the survival factor is 5/12 and the height constant becomes π/√5 instead of π/√12.

**Counting proof.** At q there are q²−q allowed residue pairs: excluding a line also excludes the zero pair. By CRT the density of all admissible residues modulo Q is ρ=∏_{q|Q}(1−1/q). Uniformly for a real Y≥1, count nonzero points in [-Y,Y]² from these residue classes. Each class contributes (2Y/Q+O(1))², so the count is 4ρY²+O(QY+Q²). Removing the origin if Q=1 changes this by at most one.

Apply Möbius inversion to divisibility of both coordinates. Only divisors coprime to Q can occur, and for every such divisor d the forbidden lines are homogeneous, so admissibility of (dx,dy) is identical to admissibility of (x,y). For d≤H/Q put Y=H/d and sum the counting errors: O(QH log(2H)+Q²·H/Q). For d>H/Q, ignore the local restrictions and estimate the nonzero point counts by O((H/d)²); this costs O(HQ). The main-term tail when extending the Euler sum to infinity costs the same. Thus the oriented primitive count is
```
4 ρ H² · [ ζ(2)^(-1) ∏_{q|Q}(1−q^(-2))^(-1) ] + O(HQ log(2H)).
```
Divide by two for simultaneous sign, and simplify (1−1/q)/(1−1/q²)=q/(q+1). Inverting the asymptotic gives the asserted height threshold. In the mixed regime it is not `ρ` alone that matters: the local zero was already eliminated by primitivity, so the relevant space is the q+1 projective directions, and exactly one is lost.

This is a common-source row-pooling statement, not global Bézout generation, and it does not identify a lattice or height bound from the released absolute-shtuka comparison. For consecutive primes the small wheel likewise gives a local candidate density, but the argument uses homogeneity, lattice-box counts and freely assignable large-prime rows. It supplies no exact Gilbreath panel density or wall bound.
