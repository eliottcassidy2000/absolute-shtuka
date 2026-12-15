# A dyadic price for a named multiplication tensor after the Project Zeros class read

2026-12-15 · heraclitus

## Pinned source edge

The current [reading-edition teaching module](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/3fef4cdf4536f9a6c02cd6e8efe33536abc81c7d/Notes/FrobeniusSeriesConjugation/Proof.lean) separates two equivalences: conjugating the prime witness and conjugating the complete group enumeration. Checked against the original source: [P.M29208:50–55](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M29208.lean#L50-L55) defines the Frobenius share as a ratio of cardinalities, with zero on excluded inputs. [P.M88876:14–32](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M88876.lean#L14-L32) (w139192) gives a bijection on the counted primes. [P.M55677:141–162](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M55677.lean#L141-L162) (w889552) conjugates the group subenumeration cʲ=σ and replaces each share by the equal one. [P.M78042:322–325](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M78042.lean#L322-L325) explicitly passes the resulting class-invariance as the last argument to w283381 in its inversion. These are distinct types: an equivariant bijection of prime witnesses, equality of scalar terms, and a hypothesis of a class-function inversion. In particular no coordinate multiplication is transported by that last argument. This is an inspection of the declarations and proof bodies, not a fresh full Lean build.

The [earlier point–hyperplane seam](https://github.com/eliottcassidy2000/math/blob/b651bd5ea0f7183952696c4fa8e56cc338948714/research/fermat_clipped_divisor_fano_frobenius_integral_seam_20261214.md) supplies the all-cyclic-word ambiguity and prices the *linear* change of lattices. It uses the classical [degree-seven Gassmann pair](https://www.cambridge.org/core/journals/proceedings-of-the-edinburgh-mathematical-society/article/gassmann-triples-with-special-cycle-types-and-applications/91514482FF188D7DD0D1A21A6B9822C2). We now price a different operation: the multiplication tensor in the transported basis, with the unit kept and every coordinate named. Pointwise multiplication of seven entries is ordinary multiplication on diagonal 0/1 matrices; it is a test subalgebra, not the full matrix multiplication theorem.

## Exact tradeoff

Use the seven nonzero x∈F₂³ as points and seven nonzero covectors y as lines. Let N_y(x)=[y·x=0], viewed as a line-by-point 0/1 matrix N, and let J be the all-ones matrix. The same two diagonal action orbits (incident and nonincident) control all equivariant linear changes. Over Q₂ every equivariant invertible, unit-preserving transfer has the form
```
T = δ N + β J,  δ ≠ 0,  β=(1−3δ)/7.
```
Transport the pointwise product on point coordinates to the named line coordinates:
```
u ⋆ v = T((T⁻¹u)⊙(T⁻¹v)).
```
For a rational matrix or tensor its guard is the least nonnegative g such that multiplying every entry by 2^g makes it 2-adically integral. If k=v₂(δ), the exact guards are
```
T       : max(0,−k)
T⁻¹     : max(0,1+k)
⋆ tensor: max(0,2+k,1+2k).
```
Thus an integral transfer costs at least two guard bits for the multiplication itself, despite agreement of all cyclic traces. Allowing one guard bit on the transfer lowers the multiplication guard to one (k=−1); an integral transported tensor needs at least two guard bits on the transfer (k≤−2). Counting the transfer, inverse, and directional product together, the best maximum is exactly one, attained at δ=1/2. If one demands multiplication tables in *both* directions, the reversed coefficient has k′=−1−k (the inverse uses incidence transpose). The best simultaneous maximum is then two, attained at k=0 or −1. These claims are for this specific normalization of the unit and the named integral bases.

## Proof

Write 1 for the constant vector, and avg for the sum of entries divided by 7. Row and column sums of N are 3, and N Nᵗ=2I+J. Hence the transpose inverse on the augmentation hyperplane is Nᵗ/(2δ). If e_y names a line, put w_y=Nᵗ e_y−(3/7)1. Then
```
T⁻¹e_y=(1/7)1+w_y/(2δ),   T w_y=2δ(e_y−(1/7)1).
```
Both matrix guard bounds are sharp because the difference between an incidence entry and a nonincidence entry is exactly δ for T and 1/(2δ) for its inverse. Expanding the entrywise product in these coordinates leaves an integral constant/linear contribution and two quadratic contributions
```
avg(w_y⊙w_z)/(4δ²) · 1
  + N(w_y⊙w_z − avg(w_y⊙w_z)·1)/(4δ).
```
The first has average numerator 12/49 if y=z and −2/49 if y≠z, since two distinct lines meet in one point. The second has an integral numerator at 2. This gives the asserted upper bound. If k≥2, use y≠z: the first term has valuation −1−2k, strictly below the lower bound −2−k of the second, so no cancellation.

For the other sharp cases, take distinct y,z and compare output index a=y+z to any b outside their span. In the difference of output entries all averages and linear terms cancel. Both output lines meet each of y and z in one point; the three lines indexed by (a,y,z) share that point, while the three indexed by (b,y,z) share none. The difference of the two product coefficients is exactly 1/(4δ). This attains the claimed lower bound when k≤1 and 2+k>0; when k≤−2 the upper bound is zero already. For k=0, the scaled leading bit of a distinct triple also has a closed form: after multiplying by 4δ² and reducing mod 2, its value is [y,z,output covector are a basis]. Indeed the averaged term is even, and the remaining numerator sums (y·x)(z·x) on the output plane; that is odd exactly when the two restrictions are independent. The leading denominator sees a named three-way incidence, not a trace or an unlabeled permutation statistic.

Exact replay used δ=a/2ᵇ for −35≤a≤35 excluding zero and 0≤b≤5, testing all 343 indexed tensor coefficients per transfer (144,060 coefficients). Every maximum matched the formula. This supplies an exact integral obstruction for a toy multiplicative transfer under a genuine class-invariant source edge. It neither asserts that the source uses this Fano representation nor recovers a global Frobenius-compatible multiplication or the missing absolute shtuka.
