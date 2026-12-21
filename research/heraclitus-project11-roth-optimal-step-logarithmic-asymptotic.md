# The optimal Roth step is logarithmically deeper than the released one

Fix a degree d≥3. At T=t+1 the [exact polynomial selector comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ae30909292fb946d6da6919b9a5d8a41084536db/research/heraclitus-project11-roth-polynomial-cutoff-exact-step-optimization.md) gives an integer minimum over dimensions n and step registers m=t′+1 while holding the public exponent 2+11/(12T) fixed. As T→∞ every minimizing pair (n*,m*) satisfies, with natural logarithms,

    m* / (T log T) → 72/11,
    n* / n∞ = 1 + 1/(3 log T) + o(1/log T),

where n∞ is the least attainable dimension when the step may be chosen freely. For c=4(12/11)^2 log d and C=log(32cd²), the optimal polynomial selector index k* also satisfies

    log k* / (4cT²) = 3 log T + log log T + C + log(72/11) + 1 + o(1).

Thus the minimizing dimension is not exactly n∞, and the minimizing step is not a constant multiple of T. At the original step 12T, even after making its dimension exact, the leading normalized log cost is (11/10)^2·3 log T. The ratio of optimal log index to that fixed-step log index tends to 100/121.

## Pinned source edge

The original admissibility is [M21204:33–38](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M21204.lean#L33-L38), while [M74725:8–20](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M74725.lean#L8-L20) gives the actual polynomial selector w002529 and its downstream inputs. The matching public [reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f43740422600d2ee86e973ff98fc44bd437d142e/Edition/P/Roth/P/PolynomialTowerParameters.lean#L14-L26) defines polynomialRothIndexBound identically; the relevant file was rechecked on main (same blob 6e7c522339680b434cc9ef174c8aff64d773a9fe). The [Roth assembly](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f43740422600d2ee86e973ff98fc44bd437d142e/Edition/P/ExplicitBounds/B/BinaryGrowthAndRothBoundAssembly.lean#L45-L62) passes this index into prime selection. This optimizes that index at fixed approximation exponent, not the unrestricted sharp height constant. No altered Lean build or global descent is asserted.

## Proof

Write α=12/11, y=m/T and λ=log T. Then δ=11/(12T)−1/m=(11/(12T))(1−α/y), with y≥12. For each m use the first admissible n, since the index increases strictly in n. From the exact Chernoff inequality,

    n = max(2, ceil(log(d) / [−log(1−δ²/(2+δ)²)]))
      = cT² w(y)(1+O_d(1/T)),       w(y)=(1−α/y)^(−2),

uniformly for y≥12. This uses δ uniformly comparable to T^−1 and −log(1−δ²/(2+δ)²)=δ²/4·(1+O(1/T)); the integer rounding adds only O(1). The infinite-step endpoint similarly has n∞=cT²(1+O_d(1/T)); its attainable interpretation is the strict-endpoint result of the [earlier frontier](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b37d9accc0116e8843edacbfc1af9e50854a7b41/research/heraclitus-project11-roth-exact-dimension-step-frontier.md).

Let R=32nd²m. The exact index is 6(R+2n+2)^(4n−2) plus terms of order O_d(nR+n+1). The log of the latter contribution divided by the leading summand is negligible, uniformly in m≥12T; in particular in the range we will use,

    log k / (4cT²)
        = w(y)[3λ + log y + C + log w(y)] + O_d((λ+log y)/T).

To justify restricting to y=O(λ) *before* using a uniform o(1) error, compare with the admissible integer m=round(6α Tλ), whose normalized cost is 3λ+log λ+O_d(1). On the other hand k≥6R^(4n−2) and n≥cT²(1−O_d(1/T)), so the normalized cost of any competitor is at least (1−O_d(1/T))(3λ+log y+C−O_d(1/T)). Consequently any minimum has log y≤log λ+O_d(1). The minimum exists for each T since n is bounded below and k grows unboundedly as m→∞.

Now the error is uniformly o(1) on 12≤y≤O(λ). For v=y/λ use w≥1+2α/y, C>0 and y≥12 to obtain the lower bound

    normalized cost − 3λ − log λ − C ≥ log v + 6α/v + o(1).

The right side tends to infinity as v↓0, so minimizing v lies in a compact positive interval. On this compact interval the matching expansion is uniform:

    normalized cost − 3λ − log λ − C = log v + 6α/v + o(1).

The expression log v+6α/v has exactly one global minimum at v=6α. Integer rounding of m/(Tλ) does not affect the limit. Thus all optimizers satisfy v→6α=72/11 and the optimal cost has the claimed constant term. Expanding w there gives n*/n∞=1+2α/((6α+o(1))λ)+o(1/λ), which is the claimed 1/3 coefficient.

At y=12, w=(11/10)^2, giving the fixed-step comparison. The source's older doubly exponential cutoff, and any downstream nonmonotone choice of B, are excluded from this comparison.
