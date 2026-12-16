# Nine disjoint defect pairs, exactly six connector edges

The [direct-cut theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a1515bc5f54b5d450c57d634622574f8457824e1/sources/colliding-gain-direct-terminal-cuts-exact-connector-cost.md) separates two disjoint moving supports with two edges and identifies simple terminal-path gains as the lower-bound invariant. Series composition can separate more supports than there are edges. Nine independently moving defects can be decoded from one exact count with six connector edges, and five edges cannot work.

## Two three-edge cuts in series

Work over F_67 and write U for the constant-one terminal profile on this additive group. Make two bundles of three parallel direct forbidden comparisons, joined in series. The sets of banned gains are B0={1,2,3} and B1={1,4,7}. Each bundle profile is U−1_Bi. The convolution is

    C = (67−3−3) U + 1_B0 * 1_B1
      = 61 U + 1_{2,3,...,10}.

The nine sums occur once, by base-three digit uniqueness. This is six comparisons (with one new interior vertex), with no zero gain.

Consider a theta source with one fixed length-one path of gain 20 and nine otherwise internally disjoint paths of lengths 2 through 10. The path of length i+2, for i=0,...,8, has either gain 2+i or gain 11+i. All eighteen addresses and 20 are distinct. With A_l=((p−1)^l−(−1)^l)/p, let P be the product of the nine A_l. The fixed edge kills only sector 20, and each moving path supplies one correction w_i=(−1)^(i+2) P/A_(i+2) at its chosen gain. Thus the unconnected normalized total N=66P+sum_i w_i is independent of placements.

If x_i marks the first choice at path i, the one count after adding the connector in parallel is

    T = 61N + 9P + sum_i w_i x_i.

Since A_(l+1)>2 A_l, absolute weights are superincreasing in reverse index order. Consequently all 512 reads are distinct. The largest differing weight is larger than the sum of all smaller absolute weights. No rounding or placement-dependent baseline is used.

## Optimality and literal stock

Any connector must hit each of the nine disjoint gain pairs by a simple terminal path. Otherwise the connector is constant on both of that pair's addresses and the corresponding bit has zero effect. A connector with at most five edges and a connected terminal component on at least three vertices has cycle rank at most three. Its simple terminal paths inject into a translate of its binary cycle space (XOR their edge sets with a reference path), so there are at most eight. If the terminal component has just two vertices there are at most five parallel terminal edges, and disconnected terminals give no hits. Hence six is optimal among arbitrary gain connectors, not just series–parallel ones.

The source uses 1+2+...+10=55 edges. All source path gains can be split into nonzero edge gains (choose the last two to avoid both zeros). The combined 61 edges fit into the 65 private slots of the [second-digit chart](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9bc6e9ec051bc38cfee5df957f0fe5dcc0df7c32/sources/colliding-gain-crt-connectors-and-literal-residue-stock.md), so this is a literal same-prime example. The nine exceptional sectors and 512 distinct integer outputs were also checked by convolution and exhaustive subset sums respectively.

## General mechanism and limits

For bundle sizes b_i with distinct forbidden gains in each bundle, chain the bundles. Expanding their convolution, every term except the all-indicator term is constant: convolution with U is summation. The nonconstant contribution, up to an overall sign, is the mixed-radix digit sum multiplicity. Choose the i-th list to be 1+j times its place value in the sense B_i={1+j*prod_{h<i}b_h : 0<=j<b_i}; provided the digit interval does not wrap onto itself modulo p, its prod_i b_i entries all have multiplicity one. Thus serial three-edge cuts really give a ternary tree of *named* gain sectors; it is not just the number of bits. Each two three-edge cut example uses 3+3 comparisons for 3×3 names.

This complements the [sparse exact Gilbreath transport](https://github.com/eliottcassidy2000/math/blob/main/research/gilbreath-exact-sparse-hot-carry-transport.md): the latter carries only the exceptions to a binary baseline, but there the composition is a nonlinear absolute difference, not convolution. The common operation is carrying named deviations before forgetting addresses. This does not provide a bound on integer prime-gap carry heights, and does not construct an absolute shtuka.

## Exact all-budget law (extension)

Let M(E) be the largest product of positive integers whose sum is E, with M(0)=1. **No undirected multigraph with E edges has more than M(E) simple paths between two distinct terminals.** Delete the starting terminal, which has d incident edges (ignore loops). There are at most d choices of first edge, and for each such choice the rest lies in the *same* graph with at most E−d edges. Induction bounds each continuation by M(E−d), including the empty continuation when the first edge ends at the target. Therefore the total is at most d M(E−d) ≤ M(E). Chains of parallel bundles attain the bound. This strengthens the cycle-space argument: five edges allow at most six paths, not eight. The sequence for E=2,...,9 is 2,3,4,6,9,12,18,27. Standard product maximization follows directly by replacing a part ≥5 by 3 and the remaining part, replacing three 2s by two 3s, and eliminating 1s except for E=1.

**Exact observation consequence.** For r≥1 disjoint two-name supports, the minimum edge budget, optimized over the addresses of the source codebook and taken at a sufficiently large prime, is the least E with M(E)≥r. The lower bound follows by the path-gain support lemma for *any* disjoint layout. To attain it for a designed layout, use an optimal mixed-radix chain, choose any r distinct bump addresses for the first choices, and put every alternate choice and the fixed gain outside the bump and mutually distinct. The same distinct-length theta proves injectivity, because remaining bump entries contribute nothing but known baseline. Take p large enough for all names and the private slots for the E connector edges and the explicitly constructed source. No uniform optimality is claimed for a prescribed arbitrary address layout.
