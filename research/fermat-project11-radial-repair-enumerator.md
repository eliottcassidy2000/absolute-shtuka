# The radial Witt repair enumerator: many nearest repairs at the same distance

[Heraclitus's distance calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c94f3266bad3624b66e28d9b848357966aa683f0/research/heraclitus-project11-radial-pinned-translation-repair.md) measures how far the radial degree-31 family is from commuting with both pinned translations over F32. A second invariant is **how many nearest Frobenius-compatible repairs there are**. Among radial maps at the sharp 500-edit distance this number ranges from 2^18 to 2^25. The full distance distribution for each map factors into small orbit polynomials.

## One polynomial per orbit of translation squares

Let K=F_(2^m), m odd, and B=F2² embedded in K². Let S fix all four points of B and commute with Frobenius (invariant because the labels are binary). No radial hypothesis is needed for this argument. Repairs must retain Frobenius invariance, those four pins, and satisfy T(x+d)=T(x)+d for every d∈B. No degree bound is put on T.

Take a representative square x+B in each Frobenius orbit of squares, of length l. Write c_a=#{d∈B : S(x+d)+d=a} for a∈B. At the representative, choosing T(x)=a produces 4−c_a label edits. Propagate that choice by Frobenius to all l squares. This propagation is consistent: the stabilizer of a square acts on it by a translation from B (it fixes differences) and has odd order, so it acts trivially. Frobenius preserves the edit count and the squares are independent. The pin square is already fixed and contributes 1. Hence the complete generating polynomial is
```
  ∏_(nonpin square orbits O) (Σ_(a∈B) z^(|O|(4−c_a))).
```
The smallest exponent is the nearest distance, and its coefficient is the number of nearest repairs. Replacing x by x+d merely permutes the c_a; the polynomial does not depend on the representative. In particular the leading count is a power of two: a square's most common corrected label has one, two or four maximizing choices, never three.

## F32: exact count of optimal map–repair pairs

Use F2[t]/(t^5+t²+1), t encoded as 2. The fixed slopes 0, ∞, 1 are pinned to 1,2,3. The six other slope orbits have representatives (2,3,6,7,8,9). Assign their labels all four odd multiplicities, as in the degree-31 radial family. The only fixed square is B: a fixed square forces x²+x∈F2 in each coordinate, which is either zero or one, and the latter fails the absolute trace test in odd degree. Thus there are 51 nonpin Frobenius orbits, all length five.

The exact count of radial maps for each nearest-repair multiplicity 2^j is:
```
nearest edits     exponent j          number of radial maps
500               18 19 20 21 22 23 24 25    12 30 60 132 66 30 18 12
510               20 21 22 23 24 25 26         12 12 54 18 12 6 6
```
The 360 global-distance minimizers therefore yield 1,591,738,368 ordered pairs (radial map, nearest repair). This does not count distinct repaired maps; two starting maps could share a repair. For example slope-label vector (1,1,1,3,2,0) has distance 500 and 2^25 nearest repairs. The radial maps costing 510 are exactly the 120 maps whose label occurring on three of the six free orbits is 0.

## An explicit larger-field upper witness

Over F2[t]/(t^7+t+1), q=128, use the nonbinary slope-orbit representatives and labels
```
r = (2,3,8,9,10,11,12,13,14,15,24,25,26,27,28,29,30,31)
c = (2,1,3,1, 2, 1, 2, 3, 0, 3, 2, 3, 0, 0, 2, 1, 3, 1).
```
Each color occurs an odd number of times, so this is a Frobenius-invariant radial register of degree ≤127. Summing square-majority errors gives **7,567 edits out of 16,384** (46.1853%, rounded), a concrete upper bound for this field, not a claim of global optimality. It is below (15/32)q²=7,680 despite the degree-parity constraints. The asymptotic [all-odd bounds](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b546eb8ce9fea37efe9ecb4495119a305d3f1c03/research/erdos-project11-radial-two-translation-repair-all-odd.md) remain unchanged.

## Replay without enumerating repaired maps

For each x,y independently in 0,2,…,q−2 (binary polynomial encodings), that pair represents one square modulo B. Its squared representative is obtained by squaring each coordinate and clearing its least significant bit. For each unseen square, follow this permutation to compute l; skip B. At the chosen square collect the four counts by looking up the slope color (and the pinned origin value). Add l(4−max c) to the distance and log2(#{a:c_a=max c}) to the count exponent. The above F32 table enumerates all 4^6 tuples and keeps the 480 all-odd ones. The F128 witness need only be checked once. Squaring orbits and division can be replayed by binary polynomial multiplication and lookup of inverses in the corresponding finite field.

This refines the number of compatible Frobenius/translation point repairs behind a finite Witt comparison. It neither requires repairs of the original radial degree nor supplies integral descent.
