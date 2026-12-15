# Project 04: the exact precision clock is a trie traversal

The [fixed-order slope-cylinder theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3f42aae6ed38395cb297ab696f8258b3ab40d6fc/notes/project04-disjoint-slope-cylinders-sharp-precision-schedule.md) gives the exact schedule for disjoint slope cylinders C_i. Each cylinder has digit depth d_i and pairwise shared prefix l_ij<min(d_i,d_j). It starts at k_1=d_1 and takes k_j=max(d_j, max_(i<j)(k_i+d_j-l_ij)). The [all-precision menu](https://github.com/eliottcassidy2000/math/blob/23c00bac2f3aeeb3abe955cec63fe9bd6ce929cc/research/project04_rank_two_all_precision_exact_menu_antichain_20261215.md) prices the number of primitive reads separately. The [residue-tree atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md) suggests charging precision to actual prefix edges. The following computes the best order and the exact penalty of every other order.

**Fixed order.** Write w(i,j)=d_j-l_ij for the directed downward cost. It satisfies the triangle inequality w(i,j)<=w(i,h)+w(h,j): d_h>=max(l_ih,l_hj) and the shared-prefix inequality gives l_ij>=min(l_ih,l_hj). Include the empty root of depth zero as t_0; its directed distance to leaf i is d_i. By repeated triangle inequality every skip in the displayed recurrence is bounded by the sum of consecutive steps. Conversely the consecutive step is included in the recurrence. Thus for order i_1,...,i_n,
```
k_j = d_(i_1) + sum_(h=2)^j [ d_(i_h) - l_(i_(h-1),i_h) ].
```
Only the last required cylinder matters for the next increment; no scanning of earlier tests is necessary.

**Free order.** Form the finite trie of all digit prefixes through the prescribed cylinder leaves. For each nonroot edge e let R_e be the number of runs of leaves below that edge in the chosen order. A step into a leaf contributes an edge iff the previous leaf did not lie below that edge (or the step starts at the root). Consequently
```
final precision = sum_e R_e
               = number of trie edges + sum_e (R_e-1).
```
Every edge must be entered at least once. Depth-first order makes the leaves below each edge consecutive and attains this lower bound. Thus the optimal final precision is **exactly the number of nonempty distinct required prefixes**, and all optimal orders are exactly those in which each prefix cluster is consecutive. The same traversal gives the attaining Project 04 coefficient rows by the fixed-order theorem; this uses no new hypothesis on lifts.

For instance, for depth-two leaves 00,01,10,11 the grouped order uses precisions 2,3,5,6, whereas 00,10,01,11 uses 2,4,6,8. The two extra digits are two repeated entries into a first-level cluster. For the cylinders t_j=pi^(j-1), d_j=j, j=2,...,L, the trie consists of a zero spine of length L-1 and L-1 one-step branches, so its edge count explains the earlier 2L-2 immediately.

The argument works with nonnegative edge weights as a statement about the abstract prefix walk; the actual DVR precision theorem here uses unit digit weights. It computes a sharp local schedule for an antichain, not a Lean build or a global comparison.
