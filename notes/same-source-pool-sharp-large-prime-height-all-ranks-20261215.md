# Sharp many-row coefficient height at large marked primes

The [two-row totient threshold](https://github.com/eliottcassidy2000/math/blob/f46ce21afdbb506ddd7068fc09a0a4277e2deb0e/research/chowla_same_source_two_row_pool_large_prime_sharp_height_20261215.md) and Euler's many-row rank-preservation test reduce the worst choice of local rows to a rational hyperplane cover. Here is the matching lower bound in rank r. The lattice-cover scale is classical, due to [Bárány–Harcos–Pach–Tardos](https://arxiv.org/abs/math/0102030); the point of the reduction is the **sharp arithmetic exponent** for the marked reconstruction.

For fixed r≥2, the number of large-prime local rows needed to defeat every primitive coefficient of height at most H is Θ_r(H^(r/(r−1))). Equivalently s adversarial marked places require worst-case height Θ_r(s^((r−1)/r)), in the regime where the primes exceed the rank-preservation threshold at the heights compared. This prices preserving a generator at all marked places, not its existence as an unmarked global Bézout generator.

## Exact cover model

A coefficient vector lies in [-H,H]^r∩Z^r, nonzero and primitive. If p>r^(r/2)H^r, every nonzero minor of every such vector matrix stays nonzero mod p, by Hadamard's determinant inequality; zero minors remain zero. The local hyperplane of a nonzero row mod p therefore kills a subset lying in some rational hyperplane. Conversely any subset lying in a rational central hyperplane lies in a proper subspace after reduction and can be killed by a nonzero row at the assigned prime. CRT realizes the prescribed rows simultaneously. Hyperplanes are central throughout. Covering primitive points is the same as covering the whole nonzero integer box, since every point is an integer multiple of a primitive point in the box.

## Why the exponent cannot be smaller

For a primitive integral normal a of sup norm A, let Λ=Z^r∩a^⊥. Its covolume in the hyperplane is ||a||₂: choose u∈Z^r with a·u=1, adjoin it to a basis of Λ, and compare the unit determinant with its perpendicular height 1/||a||₂.

Uniformly, one hyperplane contains O_r(H^(r−1)/A + H^(r−2)) points in the box. If those points span dimension at most r−2, unit separation and ball packing within their span give the second term. Otherwise choose r−1 independent vectors from the box and let Λ' be their generated sublattice. Its fundamental parallelepiped has diameter O_r(H). For each coset of Λ' in Λ, attach disjoint translates of this parallelepiped to the box points; all lie in a ball of radius O_r(H). So the point count in that coset is O_r(H^(r−1)/det Λ'). Multiply by the index det Λ'/det Λ to obtain the first term.

For m distinct hyperplanes the j-th shortest primitive normal has norm ≥c_r j^(1/r), since there are only O_r(A^r) integer normals up to height A. Thus the cover hits at most
```
O_r(H^(r−1) m^((r−1)/r) + H^(r−2) m)
```
box points. To cover Θ_r(H^r) points one needs m≳_r H^(r/(r−1)), since r/(r−1)≤2. The matching upper bound can also be seen directly: for each x, pigeonhole the dot products with vectors from [0,L]^r, where L≈_r H^(1/(r−1)). There are (L+1)^r vectors and only O_r(HL) possible integers, so a collision gives a nonzero normal of height O_r(H^(1/(r−1))). All such normals total O_r(H^(r/(r−1))).

In rank 2 the exact totient count retains the constant. In higher rank this gives the correct exponent, not an optimal leading constant. The large-prime qualification cannot be discarded by this proof: a small field can identify genuinely distinct rational hyperplanes.
