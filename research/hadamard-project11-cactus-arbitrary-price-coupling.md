# With arbitrary edge-by-level prices, even one cycle has an unbounded gluing premium

The [sharp proportional-price bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/59f44c87c1144ed20acbb139ad08564730945fcb/research/hadamard-project11-two-level-premium-unequal-level-prices.md) does not extend to unrelated prices by edge and level. Here is an exact certificate for any finite cactus, at any finite sequence of nested abelian quotient levels.

For a simple cycle C, let j(C) be its first priced level at which the total oriented gain is nonzero. If it never fails, its contribution is zero. Give edge e a positive price w(e,j) at level j. Then the cycle's common optimum and separate optimum respectively are

    min over e in C of sum_(j≥j(C)) w(e,j),
    sum_(j≥j(C)) min over e in C of w(e,j).

Total costs are the sums of these formulas across all simple cycles. Bridges contribute zero.

Indeed at the first failing level some edge error must be nonzero because the oriented sum of edge errors is the gain. That same edge fails at every finer level, so its entire tail cost is a lower bound. Attain the minimum by putting the full cycle gain on just the minimizing edge and keeping all others exact. The oriented gain has zero image at all earlier priced levels. To realize these assignments simultaneously, remove the chosen edge of each simple cycle of the cactus and integrate the exact labels on the remaining spanning forest. Each removed edge then has precisely its own cycle error. This also proves the separate formula level by level. No group splitting is required.

For the smallest simple example, use a triangle with odd total gain in Z/4 and charge mod 2 and mod 4. The two prices on its edges are (1,M), (M,1), (M,M), with M≥1. The common optimum is M+1 and the separate optimum is 2, so there is no finite universal ratio. A triangle is enough: nonproportional prices invalidate the no-premium cactus statement even before a theta or any overlap of cycles appears.

More generally equality holds on a cactus if and only if *each cycle has one edge minimizing the price at every level where that cycle fails*. This is the exact compatibility test replacing the proportional-price condition. It is a gain-graph model, not integral descent.
