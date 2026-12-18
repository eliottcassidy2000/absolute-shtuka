# Integral fixed-erasure banks force characteristic-coefficient sign counts

Consider an integral idempotent P of rank r on n names and its complement Q=I−P of rank h=n−r. If every deletion of exactly j≤f names survives with its precommitted integral coefficients, all size-j principal minors of Q are ±1. Their sum is the coefficient of t^j in det(I+tQ)=(1+t)^h. Therefore the exact number of negative j-deletion determinants is
```
N_j^- = [binom(n,j) − binom(h,j)]/2,   0≤j≤f.
```
This applies to every integral lift, regardless of cyclic shape or prescribed finite-prime reductions.

For a putative rank-eight lift on 15 names (h=7), these counts are respectively 4,42,210 at sizes 1,2,3. Thus the single-erasure condition from the [signed diagonal law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d2959cabd327db81a7fbd5ac4cada1a76ae9ab50/sources/witt-trace-projection-lift-diagonal-and-even-seams.md) is only its first component. In particular, a prescribed congruence sending an entire size-j layer to +1 at an odd prime is impossible whenever N_j^->0, even if the separate size-one layer had been repaired. For a *partial* bank of prescribed +1 signs at any odd moduli (possibly different primes at different subsets), the allowed unpinned and negative-pinned subsets together must accommodate precisely N_j^- negative signs.

The characteristic-coefficient identities also separate a quantitative trace defect from a sign defect. If all size-j determinants are 1 modulo an odd M, put d_J=(1−det Q[J,J])/M. Then their sum is [binom(n,j)−binom(h,j)]/M. If this is positive and at most B of those determinants are nonunits, the largest absolute one is at least
```
M ceil((binom(n,j)−binom(h,j))/(M B)) − 1.
```
This is the [single-deletion height argument](https://github.com/eliottcassidy2000/absolute-shtuka/blob/507ecf313cc0ea3f4b4142c6520bc81a9c680352/sources/witt-finite-prime-deletion-defect-sharp-tradeoff.md) applied to the entire j-layer. No sharpness claim for j≥2: principal minors from different layers share the same matrix. The criteria are necessary sign and height tests for proposed common projections, not constructions of integral or source lifts.
