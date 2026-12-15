# Sharp separate precision guards for raw Ferrers reads

The [field-rank theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bfc7ad1f38045594ec91cdf5cd5a847f7bcc51e4/sources/heraclitus-project11-ferrers-confluent-rank-and-diagonal-charts-20261215.md) and the [largest uniform Smith loss](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5bb9f4841e2e52ab65161656f6645eeef63ccbd6/sources/confluent-ferrers-exact-integral-precision.md) address different questions. Here we price the raw reads **separately**, without scaling a derivative or demanding the same precision from every row.

Work over a DVR with uniformizer π and integral Hasse rows. Take the square packet on one finite coordinate downset D, using Newton coefficients on this same D. Its matrix M is integral and invertible over the fraction field by the Newton triangular calculation. For a row j write
```
t_j = - min_e v((M^{-1})_(e,j)).
```
Zeros have valuation +∞, and t_j≥0 because M is integral. The minimal independent read depths h_j sufficient to recover **all** coefficients modulo π^s, s≥1, are precisely
```
h_j ≥ s+t_j    for every named row j.
```
No other deeper rows can substitute for failure of that inequality. In fact the least valuation, across all vectors of coefficient ambiguities and all their coordinates, is exactly min_j max(0,h_j−t_j). To see the lower bound, a perturbation of the readings lies in the direct sum of π^h_j ideals. If all h_j≥t_j, invert it and use the individual column valuations. If some is smaller, integrality itself gives the lower bound zero. For attainment take just row j's change equal to π^max(h_j,t_j), with all other rows unchanged. Its inverse is an integral witness with exactly the stated minimum coordinate valuation. If every h_j≥t_j, the sharper error valuation for a specific coefficient e is exactly min_j [h_j+v((M^{-1})_(e,j))], by the same single-row argument. Without that hypothesis integrality can couple the chosen row changes, so this last simpler coefficientwise formula is not asserted.

## Compute the named losses without filling the staircase

Let M_i be the square one-axis Newton matrix, using a long enough prefix. Then the inverse on D has entries ∏_i (M_i^{-1})_(e_i,j_i) for j≤e, and zero otherwise. In the multiplication check the intermediate indices lie in [j,e]; that entire interval is still in D. Thus each named loss is obtained from a specific column of the one-axis inverses by the max of the sum of their deficits over e∈D above j. With **distinct nodes and ordinary point evaluations**, the coefficient of the top Newton term on the prefix through e_i, applied to value j_i, is the leading coefficient of its Lagrange polynomial:
```
 (M_i^{-1})_(e_i,j_i) = 1 / ∏_(k≤e_i, k≠j_i) (a_i(j_i)−a_i(k)).
```
It follows that the sum of losses increases coordinatewise, so for each j it suffices to maximize over the actual corners above j. With repeated nodes the raw inverse formula still works but this ordinary Lagrange product is not valid.

For example at the p-adic nodes (0,1,p) the three losses are (1,0,1); exact coefficients mod p need precisions (2,1,2), saving one digit versus the uniform guard. A one-axis raw Hasse packet at (0,p,0) instead has inverse-column losses (2,2,1). The forward matrix has Smith exponents (0,0,2), so knowing just the maximum is not enough to place the guard. This is distinct from the [scaled greedy confluent theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ee2fc33c82b774347554d1880f609d621b5ae852/sources/project11-greedy-scaled-confluent-ferrers-smith.md): we did not change any observation to normalize its valuation.

The [residue-tree atlas](https://github.com/eliottcassidy2000/math/commit/e89af5ec9fe113a652735599f5f2b884fe56a005) motivates locating collision cost, the [rooted graph read](https://github.com/eliottcassidy2000/math/commit/4a4913a5531c24b8aa9029a97034142a98e39cfb) keeps the identity of a reading, and the [actual prime carry test](https://github.com/eliottcassidy2000/math/blob/4971ca816d0dc5af9ee8c3b280ce77df481b27be/research/gilbreath-prime-tape-live-packet-carry-test.md) likewise distinguishes one indispensable named read from a count of possible reads. None supplies the actual joint marked Lean chart. The formula is for a square Ferrers bank; with surplus reads there can be genuine substitution, and the single-row lower-bound argument is then not applicable.
