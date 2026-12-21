# Project 11 Roth: exact integer cut for the Chernoff dimension

An independent dependency beyond the [irreducible shear callback](./heraclitus-project11-roth-public-irreducible-callback.md). The public proof sizes its dimension by a dyadic block estimate. At the same approximation exponent and the same step parameter, the least dimension for the actual source admissibility has a smaller, exact integer formula.

## Pinned declarations and replacement

- [Original M21204:33–38](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M21204.lean#L33-L38), w433496: admissibility at (n,d,κ) is the conjunction κ≥2 and d·[4(κ−1)]^n≤κ^(2n). The growth interface is explicitly quantified over n≥2.
- [Original M10391:24–29](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M10391.lean#L24-L29) uses N₀=12T²(floor(log₂d)+1)+2 and step 12T−1, T=t+1. [Original M16800:246–326](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M16800.lean#L246-L326) proves admissibility at κ=2+5/(6T) and then consumes only that proof and the selected dimension. In [the reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f43740422600d2ee86e973ff98fc44bd437d142e/Edition/P/ExplicitBounds/B/BinaryGrowthToRothApproximation.lean#L255-L337), these are the named Chernoff admissibility and growth-to-approximation edges.

Set b=(12T+5)^2 and a=b−25. Keep κ=2+5/(6T), step 12T−1, and the output exponent unchanged. The source inequality is exactly
```
d a^n ≤ b^n.
```
This follows by dividing its positive sides by κ^(2n) and substituting 4(κ−1)/κ²=1−25/b. Thus the least allowable integer dimension is
```
N* = min { n≥2 : d a^n ≤ b^n }.
```
The predicate is monotone and exact cross-multiplication suffices. A convenient closed integer upper bound is max(2,ceil(7 b L/250)), L=floor(log₂d)+1, since d<2^L, log 2<7/10, and (1−25/b)^n≤exp(−25n/b). The rational log bound follows from the first four positive terms of exp(7/10). The closed upper bound is strictly below N₀ for every d≥3,T≥1: b≤289T² and 7·289/250<12.

| d | T | N* | old N₀ |
|--:|--:|--:|--:|
| 3 | 1 | 13 | 26 |
| 7 | 1 | 22 | 38 |
| 10 | 1 | 26 | 50 |
| 10 | 2 | 77 | 194 |
| 100 | 2 | 153 | 338 |
| 100 | 4 | 516 | 1346 |

For T fixed and d→∞, the ratio N*/N₀ tends to log 2 / (12T²·[−log(1−25/b)]). Letting T then grow, that ratio tends to 12 log 2/25, approximately 0.333. This is the dimension ratio, not a claim that the entire final height constant changes by only that ratio.

## Transport

In w546622, make n explicit with n≥2 and replace the original dimension in its hypothesis on admissibility, in the coefficient C(n,d,12T−1), and in the sole call to the binary growth family. The exponent arithmetic uses d,T,κ and the unchanged step only. In w730895, instantiate n=N* and replace the evaluation dimension in the outer w246411 assembly; the degree-two case and outer prefactor are unchanged. In the previously sharpened assembly, evaluate k=w002529(N*,d,12T−1) and its downstream B and U at this n before taking the same shear and prefactor. No modification to the formal statement of the generic admissibility or selection theorem is needed.

Source and renamed declarations were read; the proposed modified Lean source has not been built. This is an exact optimization of one formal chart bound, not a global shtuka construction.
