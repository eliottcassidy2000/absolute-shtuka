# Integral precommitted deletions force a signed reciprocal graph

The [binary projective-direction reduction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fdc0b723b91e82966cb25fdb5b78ffda1defac71/sources/witt-rank-four-three-precommitted-erasures-impossible.md) works with a support digraph after reduction at two. For a nonsymmetric integral lift it is useful to retain a second graph, consisting of pairs whose reciprocal entries are *both nonzero as integers*. The binary graph forgets all these reciprocal pairs. There are exact local rules for this hidden graph, independent of the number of names.

Let P be an integral idempotent of rank r. The precommitted guarantee for one, two or three deletions requires det((I−P)[J,J]) in {−1,1} for all corresponding subsets J. Put s_i=1−P_ii in {−1,1}; call those vertices positive and negative. There are r/2 negative vertices, by trace. Let i~j denote P_ij P_ji≠0.

## Two deletions: balanced neighbourhood, even components

The two-name principal determinant is s_i s_j−P_ij P_ji. It can be a unit only when the product is zero or 2s_i s_j. For the latter case this gives exactly the reciprocal edges. Idempotency at the diagonal gives
```
∑_(j~i) P_ij P_ji = P_ii−P_ii²,
and therefore   ∑_(j~i) s_j = 0 for s_i=+1, or 1 for s_i=−1.
```
So a positive vertex has equally many positive and negative reciprocal neighbours, and a negative vertex has one more positive than negative neighbour. In any connected component of the reciprocal graph, write e_{++}, e_{+-}, e_{--} for the edge counts and v_- for the negative vertices. Summing these two equations gives
```
e_{+-}=2e_{++}=2e_{--}+v_- .
```
In particular each component has an even number of negatives, and e_{++}−e_{--}=v_-/2. This refines the global divisibility of rank by four. At rank eight, the four negative vertices must lie in one reciprocal component or in two components containing two each. The [known rank-four integral lift](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1ac091359540be57489bb343df997187b6923308/sources/riemann-witt-mod-two-precommitted-erasure-cyclic-trace-construction.md) has a three-edge path from negative to negative as its entire nontrivial reciprocal graph.

## Three deletions: force chords and filter reciprocal triangles

For a triple with E reciprocal edges, put
```
u = (s_i s_j s_k) P_ij P_jk P_ki,
v = (s_i s_j s_k) P_ik P_kj P_ji.
```
The normalized principal determinant is 1−2E−u−v. Its being a unit is equivalent to u+v in {−2E,2−2E}. Two consequences are useful for rejecting proposed lifts before full matrix factorization:

- If a triple has **two** reciprocal edges, the third pair cannot have both entries zero. Otherwise u+v=0, not in {−4,−2}. Every distance-two reciprocal pair therefore has a directed chord in the *integer* matrix. Its chord need not be reciprocal or survive reduction at two.
- If a triple has **three** reciprocal edges, then uv=8. The only integer choices compatible with u+v in {−6,−4} are {u,v}={−2,−4}. In particular the normalized deletion determinant on that triangle must be +1, not −1.

These tests use principal minors and idempotency only. They neither construct nor exclude a nonsymmetric integral rank-eight bank for three deletions, and do not identify the Lean frame.