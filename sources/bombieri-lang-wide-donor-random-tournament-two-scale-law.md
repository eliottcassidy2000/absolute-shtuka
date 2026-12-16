# The first two rare donor sectors on a random tournament

Use the [wide-alphabet component-gap law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3014b433bce84e5ce1d3573e036d577447546802/sources/bombieri-lang-wide-alphabet-unipotent-component-gap-law.md). Fix alphabet width m, base B, p|(B−1), h=v_p(B−1), and precision k with p^min(k,h)≥3m. Put P=1 up to precision h, P=p^(k−h) afterward, and C=1 exactly on the cyclic boundary k≤h and p^k=3m (zero otherwise). For a uniform labeled n-vertex tournament let N count admitted arc labelings, not scalar lifts. Put F=⌊m/P⌋ and J=Σ_(j≥1,Pj<m)(m−Pj). Then
```
E N = 1 + 2mn·2^(−(n−1))
      + 2 binom(n,2) F·2^(−(2n−4))
      + n(n−1)[binom(m,2)+2J+C]·2^(−(2n−3))
      + O_m(n³ 2^(−3n)).
```
The expectation of the scalar lift count is this times p^min(k,h). Once P>m the width-two interior split and both single-sided three-height sectors disappear, while the honest source-plus-sink term remains.

**Proof.** Assign normalized heights to all vertices, with occupied block sizes n₁,…,n_j. Arcs between different heights are forced forward, while arcs inside a height are arbitrary. This event has probability 2^(-Σ_(a<b)n_a n_b). The gap between consecutive occupied heights must be a P-multiple except next to an extreme singleton. Normalized height assignments are distinct arc labelings, since every pair is compared. Consecutive strongly connected components inside the same height have gap zero, so one does not need to know the internal strong decomposition to count this event.

The constant height contributes 1. A singleton outside the main block can be either pure endpoint, giving 2mn and n−1 forced arcs. Two outsiders in the same height block give a P-multiple gap and 2(n−2) forced arcs; there are two choices of side and binom(n,2) choices of the outsiders. Two separate singleton heights cost 2n−3 forced arcs. If they flank the large block, the two positive gaps just sum to at most m, giving binom(m,2). If both are on the same side, one gap must be a P-multiple, giving J on either side. In these cases choose the singleton order in n(n−1) ways. The cyclic boundary's leading three-shore partitions also have sizes (1,1,n−2) and n(n−1) choices after dividing by cyclic rotation. Their uniqueness per board is part of the gap law.

For the error let j be the number of vertices outside the largest block. For 3≤j≤n/4, there are at most O_m(binom(n,j)(m+3)^j) assignments and at least j(n−j) forced arcs. Ratios of successive majorants are at most n(m+3)2^(−n/2+1), so j=3 bounds the sum up to a constant. For j>n/4, the inequality Σn_i²≤n·max n_i bounds the number of forced arcs below by n²/8, and the crude (m+3)^n total configurations is enough. This argument applies to both ordered and cyclic sectors.

Archive parallels: [odd/even marked colimits](https://github.com/eliottcassidy2000/abstract-structures/blob/main/staircase-moments/odd-even-radical-and-marked-colimits.md) separate endpoints from interior; [regular-fan variance](https://github.com/eliottcassidy2000/abstract-structures/blob/main/staircase-moments/regular-fan-variance-doubly-regular.md) keeps named incidence events; [composite padding moment ranks](https://github.com/eliottcassidy2000/abstract-structures/blob/main/staircase-moments/composite-padding-exact-moment-ranks-through-4095.md) distinguishes the first new nonconstant scales. This is a bounded affine-chart statistic, not a descent theorem.
