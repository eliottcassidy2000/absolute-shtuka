# The one-miss law for Gaussian branch cubes and the exact eight-height distribution

The [1105 height square](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e3e00c0b53baeb00ebaac2bfecd2080726837b30/sources/gaussian-1105-four-branch-fourth-order-height-law.md) gives a fourth-order excess. The [branch-cube all-pass calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4c602c8c384b82aa54e772e0a5a8ef047951d365/sources/gaussian-branch-hypercube-all-pass-and-fourth-moment.md) and [rectangle moment law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e77cdcb0154b6dbbdac0f65bd96e53bd6bbf7b7a/sources/gaussian-branch-cube-fourth-moment-and-degenerate-limit.md) now extend it to every cube. The complementary input here is an exact probability for a **single miss**, which closes the entire distribution for eight branches.

On the unit circle let x,t_1,…,t_d be independent Haar variables. The cube positions are x plus all subset sums of t_i. Let K count positions in a common test interval of length λ≤1/2. For d≥2,
```
Pr(K=2^d)   = 2^d λ^(d+1)/(d+1)!,
Pr(K=2^d−1) = [2/(d−1)] · Pr(K=2^d).
```
The first line gives a useful conditional law too: given all pass, the d unsigned edge increments and the left/right slacks in the interval, divided by λ, are jointly uniform on the simplex of d+2 coordinates summing to one. The increment signs are independent fair signs. In particular the normalized real span of the passing cube is Beta(d,2).

## Single miss: compute the lost corner instead of counting all subsets

A cube with one corner omitted is connected and still has an edge in each coordinate direction. If its positions are in a common interval of length at most one half, lift them into that interval. The real increment on each available edge is the unique centered signed representative of the corresponding t_i. Connectivity therefore forces all lifts to have the affine subset-sum form. The missing corner's real position is determined; it can be outside the interval only if it is the global minimum or maximum of the affine cube. Endpoint ambiguities have measure zero.

Fix the missing corner. There is one sign pattern making it the maximum and one making it the minimum. In the maximum case translate the opposite corner to x and write b_i≥0 for the magnitudes, S=Σ b_i and m=min b_i. The retained positions have span S−m. The exact feasible translation length for a miss is
```
(λ−S+m)_+ − (λ−S)_+.
```
This also respects the circle: with the retained positions inside the interval the omitted real maximum is at most λ+m≤1, so it cannot wrap back into the interval. The minimum case follows by reflection.

Integrate over [0,1/2]^d. On the support of the first term every b_i≤λ, since d≥2. Break by the index of the minimum, set that minimum to u and the other magnitudes to u+v_i. Then S−m=(d−1)u+Σ v_i. The first term integrates to d/(d−1) times λ^(d+1)/(d+1)! by simplex scaling. The second term integrates to λ^(d+1)/(d+1)!. Multiply their difference by two for the two sign patterns and by 2^d for the possible missing corner. The corresponding all-pass integral has translation length (λ−S)_+ in each of the 2^d sign patterns, also proving the conditional simplex law.

## The complete median distribution for eight branches

Set d=3 and λ=1/2. The distribution for K=0,…,8 is
```
(1, 1, 4, 7, 22, 7, 4, 1, 1)/48.
```
In particular one miss and no misses each have probability 1/48. Half-turn translation gives symmetry K↔8−K. The all-pass and one-miss formulas fix P(K=0)=P(K=1)=1/48. Pair independence gives E[binom(K,2)]=7. There are twelve parallelogram quadruples, each with pass probability 1/12 rather than 1/16; every other quadruple is independent. Thus E[binom(K,4)]=70/16+12/48=37/8. With normalization these fix the three remaining probabilities 4/48,7/48,22/48.

For a literal common-frame example keep anchors 0,5 and fix the branch at 5. Add switchable split primes 13,17,257 with Gaussian factors 3±2i,1±4i,1±16i. First-rung modulus is 283985. In sign order (+++),(++−),(+−+),(+−−),(−++),(−+−),(−−+),(−−−), the triples (a,d,c) and optimum heights are:
```
 (97,262,−33)    262
 (31,266,−47)    266
 (−161,254,−83)  254
 (−223,242,−93)  242
 (521,56,93)     521
 (503,88,83)     503
 (407,172,47)    407
 (361,196,33)    361
```
Multiply the indicated factors with 2−i, rotate by a unit to make the imaginary coefficient positive even, and divide that coefficient by two to obtain d. Gaussian unique factorization and the parity/minimum-height argument from the 1105 construction are unchanged. The combined angles on synchronized positive-slope rungs are jointly Haar before taking the prescribed sign sums: any rational relation of contributing angles, exponentiated at twice the angle, would give a relation among distinct conjugate Gaussian prime ideals. This establishes the median distribution as a limiting density, not a finite-prefix frequency.

## Three archive connections

- [Moser–fibbinary partial cubes](https://github.com/eliottcassidy2000/math/blob/bdd99dd2cb739d699fc630c6083ebf5f1c6e8200/05-knowledge/hypotheses/HYP-3063-moser-fibbinary-partial-cube-simplex-geometry-carrier.md): keep the coordinate labels when removing a vertex. Here connectivity plus the labels forces the affine lift of the unobserved corner.
- [Four-bit Fourier cone](https://github.com/eliottcassidy2000/math/blob/db8a2fd152e981ccb29148a9c3b16ce70bdc9505/01-canon/theorems/THM-3396-four-bit-pairwise-independent-fourier-cone.md): lower moments can leave a high-order sidecar. For eight branches the single-miss event supplies the missing datum after the rectangle moment.
- [Borwein simplex corner loss](https://github.com/eliottcassidy2000/math/blob/7a5cd669d0ec56ffafe2b7cef1fe941dd22cafdb/01-canon/theorems/THM-4837-the-owners-borwein-ladder-first-nonvanishing-of-the-odd-sinc-cosine-transform-at-2-3-and-2pi-closed-form-first-failure.md): the deleted mass is a simplex volume. Here the extra coordinate is the least edge increment, giving the factor d/(d−1), rather than a sinc cutoff.

This is common two-anchor gluing on a specified Gaussian family, not an unrestricted shtuka theorem.
