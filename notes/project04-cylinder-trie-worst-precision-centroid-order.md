# The worst precision order is a centroid shuffle

The [sharp cylinder schedule](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9e028f63b868d85a8ac01991945ca01ea42e927f/notes/project04-disjoint-slope-cylinders-sharp-precision-schedule.md) identifies a test order's maximum precision with half the length of its root-to-root tree tour. The [per-edge formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e9046120edc5b97fae640a10b4c199a47ac2d09d/notes/project04-cylinder-trie-precision.md) prices a prefix edge by the number of separate runs of its descendant leaves. Here is the exact largest precision among all test orders on **one given trie**.

Let n be the number of disjoint cylinders and m_e the number of their leaves below edge e in the pointed prefix tree. Then
```
min_order k = |edges|,
max_order k = Σ_e min(m_e, n+1−m_e).
```
Every edge can attain its individual maximum **simultaneously**. The +1 term is the root token marking the beginning and end of the schedule; treating the leaves alone as a circular order would miss it.

## Constructing a worst order

Put one token at every test leaf and one at the root, N=n+1 in all. A cyclic tour through the tokens, rotated to start at the root token, gives a test order. For an edge whose two sides hold m and N−m tokens, each crossing must have an endpoint on the smaller side, and each token has two incident tour steps. Hence half its crossings are at most min(m,N−m).

Choose a token-weighted centroid vertex: every component obtained by deleting it has at most N/2 tokens. Such a vertex exists by repeatedly moving into a component with more than half the tokens; the move cannot reverse and the tree is finite. Give the tokens from each component one color, treating any token at the centroid as its own color. Arrange the colors cyclically so consecutive tokens have different colors. This is always possible: put the M tokens of a largest color around the circle as separators, distribute the other colors consecutively across the M gaps in round-robin order, and concatenate within each gap. Each remaining color occurs at most M times, so never repeats within a gap; there are at least M remaining tokens, so every gap is filled.

For every tree edge, its component away from the centroid lies wholly inside one centroid color and contains at most N/2 tokens. None of its tokens are consecutive in the tour. Hence that edge is crossed twice for each token on its smaller side. This attains the full sum. Conversely, any worst tour must make a smaller-side token set independent in the cycle for every edge, since it must individually saturate each bound. The same proof applies to positive edge lengths by weighting the per-edge answers.

## How large can the ordering penalty be?

The ratio between largest and smallest precision on any n-leaf trie is at most floor((n+1)/2). This bound is asymptotically sharp for fixed n and a fixed residue alphabet of size ≥2 as the maximum depth grows: put floor((n+1)/2) leaves under a common very long stem and split them only near its tip; keep the remaining leaves in another root branch. Every edge of the long stem has the maximal multiplier, and the short part of the trie has bounded cost. Random order is less extreme but still spends, edge by edge, at least N/(2(N−1)) of the worst cost, since its mean m(N−m)/(N−1) divided by min(m,N−m) is max(m,N−m)/(N−1).

The construction separates local tree geometry from test order: depth-first minimizes recrossing; a centroid shuffle maximizes it. This prices the local rank-two Smith schedule only, not a Lean rebuild or global descent.
