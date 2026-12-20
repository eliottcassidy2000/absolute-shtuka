# Exact finite compression for all-pairs cactus price distortion

Consider one cycle with active read levels indexed by i and positive edge costs w_(i,e). Impose the [all-pairs distortion constraint](https://github.com/eliottcassidy2000/math/blob/553ce9e455aa4546bbb3aef33a9a095736012185/research/project11-cactus-all-pairs-distortion-cyclic-price-witness.md): all cross-ratios w_(i,e)w_(j,f)/(w_(i,f)w_(j,e)) are at most K. The common cost is the cheapest single edge summed over all active levels; the separate cost sums the minimum at each level. Then **the sharp ratio for any numbers of levels and edges depends only on their minimum m**. It has the following exact, compact m-by-m optimization:

    max_(T,μ) min_e Σ_i μ_i T_(i,e),
    μ_i≥0, Σ_i μ_i=1,
    T_ii=1, 1≤T_ij≤K,
    T_(i,e)T_(j,f) ≤ K T_(i,f)T_(j,e) for all i,j,e,f.

This reduces price schedules of unbounded depth on a fixed cycle to one row for each named cheapest edge. In fact each concrete schedule can be compressed *exactly* to one row per cheapest edge without changing either cost or the distortion bound, even when keeping all available edges.

## Exact compression

Choose one cheapest edge e(i) at each active level. Write a_i=w_(i,e(i)) and normalize row i by a_i, forming t_(i,e). Its normalized weight in the total separate cost is a_i/Σ_j a_j. Group the rows by their named cheapest edge. For each group, average its t rows using those weights renormalized to sum to one. Give the new row the sum of the a_i in that group as its multiplier.

The column sums in the original price units are exactly preserved. The grouped row still has minimum one at its named edge, since all its entries are at least one and all source rows have one there. Thus its multiplier contributes exactly the same sum to the separate cost. Finally, the cross-ratio inequality survives averaging: for groups I,J, multiply the bound on each pair of constituent rows by the product distribution of the averaging weights and sum over i in I,j in J. Each side factors as a product of two entries of the grouped rows. This works even when several source rows tie at their cheapest edge; choose one consistently for the grouping.

For the supremum, discard any columns never named as cheapest. This can only raise the common cost. The remaining matrix is square, with the diagonal one after relabeling; its entries are ≤K by the constraint using the two diagonals. If its size is below m, pad by copying a row and its matching column while splitting its weight; this leaves the ratio and all constraints unchanged. Conversely any feasible square instance is a price schedule: multiply the normalized rows by μ, ignoring empty rows, and use their columns as edges. If a prescribed larger depth is wanted, duplicate a level splitting its price; if more edges are wanted, duplicate an edge column. Zero μ can also be approximated by positive weights, so the compact maximum is the sharp supremum with strict positivity. The expressions are unchanged by the total separate-cost normalization. On a cactus each cycle compresses separately.

## Exact two-class consequence at arbitrary depth

A schedule with only two named cheapest edges obeys the sharp factor (1+√K)/2, even if it charges arbitrarily many levels. For two normalized rows write T=[[1,a],[b,1]], so a,b≥1 and ab≤K. Optimizing their relative weights makes the premium above one equal to (a−1)(b−1)/(a+b−2) when a+b>2. At fixed product ab, this decreases as a+b increases (write the numerator as ab+1−(a+b)); hence choose a=b=√(ab), and then take ab=K. An extra unnamed edge, if the simple cycle needs it, can be a duplicate column. Thus the cyclic price examples that exceed the two-read constant necessarily require at least three different cheapest edges, not just more charged levels.

The square optimization leaves the general sharp formula for m≥3 unresolved; it is an exact finite reduction rather than a new integral descent statement.
