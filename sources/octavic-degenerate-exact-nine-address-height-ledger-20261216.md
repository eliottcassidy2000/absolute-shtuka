# Nine return addresses give the exact exceptional octavic height

This refines the [direct projective bound below 12d](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4253c4f61617f1a5905190ef400eb382db2a61cb/sources/heraclitus-octavic-degenerate-height-direct-projective-12d-20261216.md). It concerns only the degenerate branch of [original Lean w443447](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-12/src/P/M02276.lean#L181-L215), not the generic case, a new Lean build, or existence of an absolute shtuka.

The tuple in [M38354:12–17](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-12/src/P/M38354.lean#L12-L17) is, after dividing all coordinates by 2 X²Y²,
`[X² : X⁻² : −2Y²/W² : −2Y⁻²/W²]`,
where the curve relation gives `X+X⁻¹=2/W−2` and `Y+Y⁻¹=W−2`. The two reciprocal switches alter the named coordinates, but preserve their joint maximum at each place. This is precisely a lossless quotient for the height, without claiming reconstruction of the signs or the coordinates.

**Finite places.** Put c=|2| and w=|W|; put M(Z)=max(|Z|,|Z|⁻¹). If |Z|≠1, then |Z+Z⁻¹|=M(Z)>1. If |Z|=1 the sum has norm at most one. Hence M(X)=max(1,c/w), M(Y)=max(1,w). The full tuple maximum is exactly `max(1,c/w²)` (use c≤1 and split at w=1). This includes ramified dyadic places with the ordinary normalized extension of the 2-adic norm.

**Archimedean places.** If s=Z+Z⁻¹ then `M(Z)+1/M(Z)=(|s+2|+|s−2|)/2`, from `s±2=(Z±1)²/Z`. This fixes M uniquely with M≥1. Substitute the two sums into the marked joint maximum `max(M(X)², 2M(Y)²/w²)`.

The roots of Lw and the conditions X⁸=1 or Y⁸=1 give the following complete list up to complex conjugation. To get the roots of unity addresses, insert the possible values −2, −√2, 0, √2, 2 of Z+Z⁻¹. Exclude X=−1 and Y=−1 since W is finite and nonzero. The table lists the product contribution at finite places (all odd places contribute 1), and each archimedean maximum, with the two real conjugates written explicitly.

| W | finite weighted product | archimedean maximum |
|---|---:|---:|
| ±i√2 | 1 | (1+√2)² |
| 2±2i | 4 | 2 |
| (1±i)/2 | 1 | 8 |
| 1/2 | 1 | 8 |
| 1 | 1 | 2 |
| 2+√2, 2−√2 | 1 | 1, (1+√2)² respectively |
| 4 | 8 | 1 |
| 2 | 2 | 1 |

For example, at W=2+2i the two M values are √2 and 1+√2, hence the maximum is 2. The dyadic absolute value is 2^(−3/2), so the finite factor is 4. At W=(1+i)/2 the two M values swap, with w²=1/2, giving maximum 8 and no finite factor. Normalized height is the log of the finite product times the weighted geometric mean of archimedean maxima. The maximum is therefore exactly log 8, attained for several addresses (e.g., W=4). In the source normalization, this subcase is at most **d log 8**. The atlas also computes the height on every exceptional address rather than just giving a single bound.

Conceptual transfer: the involutions X↦X⁻¹ and Y↦Y⁻¹ form a four-element comparison square. Lose the individual signs only after gluing at W, because the two local maxima have a common projective scale. This is a specific example of keeping a mixed arithmetic observable, not a formal identification with general tournament gluing.
