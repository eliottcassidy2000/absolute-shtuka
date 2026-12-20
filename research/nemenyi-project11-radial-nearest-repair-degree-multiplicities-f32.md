# Counting nearest radial repairs by their Boolean degree

Over F_32, count ordered pairs (pinned radial palette, nearest Frobenius-compatible two-translation repair). The [orbit enumerator](https://github.com/eliottcassidy2000/abstract-structures/blob/b64cd6480da791eeb1627cbb28c6e64f0024b4ff/abstract-concepts/witt-radial-repair-orbit-enumerator.md) counts these without a degree limit. The [affine majority criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c823412194e99f609a1d5ce72a92c2c8c9da8d06/research/euclid-project11-radial-majority-degree-threshold-f32.md) decides when a palette first admits a nearest repair. Keeping nullities rather than just feasibility gives the following **cumulative counts of ordered pairs**:
```
nearest cost       degree ≤4     ≤5           ≤6 or ≤7          ≤8
   500                 0       10,752        397,934,592     1,591,738,368
   510                 0        5,472        305,135,616     1,220,542,464
```
Thus only 10,752 of the roughly 1.59 billion unrestricted nearest pairs at cost 500 use the first attainable degree. Degree six gives precisely one quarter of the unrestricted pairs (also palette by palette), and no new invariant repairs enter at degree seven.

## Exact calculation

Normalize each square by a trace-zero representative. Subtract (Tr(x),Tr(y)) from the radial labels after correction by the two named displacements; this is the same as taking that additive trace map as the origin for quotient corrections. On even binary-encoded representatives the normalization can be applied by XORing the majority list with (Tr(x),Tr(y)). Frobenius acts linearly on the eight-bit quotient, so a repair preserving Frobenius is a pair of invariant Boolean functions there. Both traces are pinned since the extension degree is five.

On the 52 Frobenius orbits of square representatives, the dimensions of invariant scalar functions of degree at most 0 through 8 are
```
1, 1, 9, 17, 35, 43, 51, 51, 52.
```
To get a basis, evaluate the Reynolds sums of all squarefree monomials of degree at most d. The sum is over the five clock steps; on a fixed orbit it is the original evaluation because five is odd, and elsewhere it is the parity of the five evaluations. This spans the invariant space since averaging an invariant polynomial fixes it and the linear clock preserves the degree filtration.

For a mode list L of size 1, 2, or 4, run the three nonzero binary characters z of the target square. If the bit z·a is constant as a ranges over L, impose that equation on the two value polynomials. This exactly cuts out L, since each such subset is affine. At scalar basis dimension b_d, let r be the rank of the resulting system. There are zero repairs if inconsistent and 2^(2b_d−r) if consistent. The pinned square is already a singleton in this system; no multiplicity is obtained by changing its output.

For reproduction use the field encoding and palette loop in [the quadratic audit](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1f5eee4739b7407303d1448ecccc46527641f93f/research/nemenyi-project11-radial-quadratic-repair-obstruction-f32.md), with these additional steps:
```
sqFrob(i) = ((x² >> 1) << 4) + (y² >> 1)  for x=2(i>>4), y=2(i&15)
for d=0..8:
    B = independent evaluation columns [ XOR_(i in O) 1[(i & mask)==mask] ]_O
        over masks of popcount at most d and the sqFrob orbits O
    for admissible palette:
        for O, i=min(O):
            n = histogram of corrected labels from the four points at i
            cost += |O| * (4 - max(n))
            L = modes(n) XOR (Tr(x),Tr(y))
            add all constant character equations at the row B[O]
        if consistent: totals[cost,d] += 2^(2 * len(B) - rank)
```
For example at cost 500 and degree 5 the nullity histogram is 48 at nullity 3, 60 at 4, 54 at 5, 24 at 6, and 12 at 9. It yields 10,752 maps across 198 qualifying palettes. The degree-8 cost-500 total independently reproduces the unrestricted orbit product. This is a count of labeled pairs, not a count of distinct repairs shared across palettes or an integral descent result.
