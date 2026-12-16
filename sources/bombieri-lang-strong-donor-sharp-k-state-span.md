# Exact alphabet span for k distinct states in strong donor tournaments

The [two-state alphabet threshold](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a00c235ef1b637168d721156d0eb135c4b2ef102/sources/bombieri-lang-strong-donor-sharp-alphabet-span.md) extends to every k≥2. Over strongly connected full tournaments on at least four vertices with k distinct rational scalar values in z_j=B(z_i+ε_ij), integer labels ε, and B≥3, the least possible span of the labels is **B(k−1)+1**. For k=2 this remains attainable on every orientation. For k≥3 the construction below gives existence, not attainment on every fixed orientation.

A transitive triangle and the incoming-edge congruence from the two-state proof show that scalar differences are multiples of B. Subtract the smallest scalar and divide those differences by B; write x_i for the resulting integer levels, with min x_i=0 and max x_i=D≥k−1. Every label equals a common q plus
```
d(i,j) = x_j − B x_i.
```
Strong connectivity forces an arrow out of the minimum-level set and an arrow out of the maximum-level set, crossing those respective cuts. The first has d≥1 and the second has d≤−(B−1)D−1.

Now take one edge between a level-zero and a level-D vertex. If it runs upward, it gives d=D, so the range from it to the arrow leaving the maximum-level set is at least BD+1. If the edge runs downward, it gives d=−BD, so the range to the arrow leaving the minimum-level set is again at least BD+1. This proves the lower bound, even if some levels are skipped or repeated.

For k≥4, take one vertex per level 0,…,D=k−1. Orient consecutive edges down, and every nonconsecutive edge up. The cycle 0→D→D−1→⋯→0 proves strong connectivity. A descending consecutive edge has d=−(B−1)i−1 for tail i, with minimum −(B−1)D−1. An ascending edge i→j has d=j−Bi, at most D and at least −(B−1)(D−2)+2. Thus the span is exactly BD+1. For k=3 use the same cycle on 0,1,2 and duplicate any one vertex, copying its contacts and orienting the edge within its duplicated level arbitrarily. Strong connectivity persists and the added label d=−(B−1)i does not extend the range. For k=2 the known two-state construction works on any strongly connected tournament of order ≥4. Translating q makes the smallest label zero with no change to the span and gives actual rational scalars.

This is a full constant-gain affine chart, not a claim that the enlarged labels pass the original small coefficient gate.
