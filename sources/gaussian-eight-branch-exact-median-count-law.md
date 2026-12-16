# The exact median pass-count law for eight Gaussian branches

The [Gaussian hypercube law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4c602c8c384b82aa54e772e0a5a8ef047951d365/sources/gaussian-branch-hypercube-all-pass-and-fourth-moment.md) gives the probability that every branch passes and the correction to the fourth factorial moment. For the three-dimensional branch cube, the **entire median count** K has distribution
```
K        0  1  2  3  4  5  6  7  8
48·P     1  1  4  7 22  7  4  1  1
```
In particular the count is exactly four on 11/24 of rungs, versus 35/128 for independent median tests. Eight frames all pass on 1/48, as before.

## Deleting one or two vertices exposes the other moments

Keep an induced set of either six or seven vertices of the 3-cube. It is connected and retains an edge in every direction (there are four edges in each direction, and deleting up to two vertices removes at most two). For an accepting interval of length λ≤1/2, the unique signed lifts of increments on these surviving edges force the lifted values to be affine on the surviving vertices. Integrate the available length λ minus their spread over the three signed-coordinate increments, as in the full cube argument.

In one orthant of the increments let t_i be their magnitudes. When both extremal cube vertices survive, the spread is Σt_i and that orthant contributes λ⁴/24. When one extremum is deleted, the reduction is the minimum of the magnitudes in the surviving neighbor directions. There are k=2 or 3 such directions when at most two vertices are deleted; a more distant surviving vertex cannot be closer than all those neighbors, since its flip set contains a surviving neighbor direction. Partition by which of the k magnitudes is smallest, and subtract its value m from the other k−1. The spread now contains (k−1)m plus the other free variables. The integral is k/(k−1) times λ⁴/24. If both extrema are deleted (the antipodal case), the spread is Σt_i−2 min(t_i); the same calculation gives a factor 3. There is no extra box constraint: a surviving edge for every coordinate already forces every t_i≤λ whenever the spread is at most λ.

One deleted vertex has two exceptional orthants, with k=3. It gives 9λ⁴/24. For two deleted vertices at Hamming distance one, four orthants are exceptional and k=2; the answer is 12λ⁴/24. At distance two there are again four, now with k=3, giving 10λ⁴/24. At distance three there are two double-extremum orthants, giving 12λ⁴/24. There are respectively 12,12,4 deleted pairs of the three distances. At λ=1/2 these formulas give E binom(K,7)=3/16 and E binom(K,6)=13/16. Since P(K=8)=1/48, they imply P(K=7)=1/48 and P(K=6)=1/12. Translation by a half-circle gives symmetry under K↔8−K. Finally the fourth-moment formula gives E binom(K,4)=37/8; together with total probability one, this fixes P(K=3)=7/48 and P(K=4)=22/48.

This is the empirical Haar law for the Gaussian angular model on synchronized rungs, not a claim about separately read or separately chosen branch families.
