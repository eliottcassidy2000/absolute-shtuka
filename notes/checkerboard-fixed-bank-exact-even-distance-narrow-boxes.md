# Exact canonical checkerboard banks up to distance twice the gap count

Use the [fixed checkerboard model](https://github.com/eliottcassidy2000/math/blob/7b3687ca054bb64f19b0eb93c8810a304dad19ce/research/absolute_shtuka_canonical_checkerboard_exact_fault_banks_20261215.md): an initial trusted read selects a checkerboard color on an M×M box. Each further fixed read cuts each coordinate at most once and returns the two side labels, which also determine its canonical residue on that color. Let g=M−1 be the number of gaps on each axis. Reads may repeat and may omit one or both cuts. The minimum n of additional reads to attain Hamming distance D is exactly
 
    D=2h:   n=hg+max(h, ceil(hg/(2h+1)))   for 1≤h≤g;
    D=2h+1: n=(h+1)g                      for 1≤h<g.

Distance D tolerates e wrong returned labels and f flagged erasures whenever 2e+f<D. The even formula includes the narrow range h≤g≤2h+1, where simply extrapolating the wide-box expression can be too optimistic. At g=8, distance eight takes **36** reads, not 35.

## Lower bounds, including a new narrow-box constraint

Represent a read as joining an x gap to a y gap, with a null endpoint when the cut is omitted. The distance criteria are the sums of degrees of consecutive gaps on either shore and all diagonal unions a_i+b_j−c_ij, as in the cited model. Here c_ij counts reads using both gaps i,j.

For odd D, below (h+1)g reads each shore has a gap of degree ≤h. That pair's diagonal distance is ≤2h. An (h+1)-regular simple bipartite graph gives the upper bound (e.g. h+1 cyclic matchings).

For even D, work below (h+1)g reads or the result is immediate. If one shore has a degree ≤h−1, all degrees in the other shore must be ≥h+1, contradiction. Thus n=hg+t and each shore has at least g−t degree-h gaps. No pair of degree-h gaps may have a read joining them; their union would lose at least one. On the opposite shore the higher degrees total at most (h+1)t, as the excess over the baseline is at most t. Hence h(g−t)≤(h+1)t.

**The second bound is t≥h.** Fix a degree-h gap i, which exists below (h+1)g. Sum its g diagonal distances over the other shore. Each read through i is counted g times; each read elsewhere can be counted at most once, even with null endpoints. Therefore the sum is at most gh+(n−h). Distance 2h requires the sum to be at least 2hg. Thus n≥hg+h. This argument uses the identity of a fixed gap across all diagonals, not just average distance over the whole box.

## Attaining the even formula

Let t be the larger lower bound for the excess and designate t high gaps per shore.

- **Wide, t>h:** use consecutive groups of h distinct indices in a repeated cyclic list of the t highs. Connect each of the g−t low vertices to one such group on the other shore, independently in both directions. Since 2t≤g and h(g−t)≤(h+1)t, each high presently has degree h or h+1. Match the deficient highs across the shores. Both shores have the same number deficient. Low degrees are h, high degrees h+1 and there are no low–low edges.
- **Narrow, t=h and g>h:** join every low to all h highs on the other shore, both ways. A high now has degree g−h. On the two high shores add a simple (2h+1−g)-regular graph, obtained from that many cyclic matchings. This degree is between zero and h because h+1≤g≤2h+1. The final degrees and no-low–low condition are the same as in the wide case.
- **Boundary, g=h:** take the complete bipartite graph and duplicate one perfect matching. Every degree is h+1 and each pair multiplicity is at most two, so every diagonal is at least 2h and consecutive gaps also pass.

The constructions have the stated read counts and pass the axis and diagonal conditions. The even construction was directly checked on 2,485 choices with 1≤h≤g≤70. The slice D>2g is not covered. This is a count of fixed returned-label reads after a trusted initial color; it does not claim the released comparison uses a translated diagnostic.
