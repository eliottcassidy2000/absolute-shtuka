# Keeping the same rank-two anchor at two primes

The [single-prime repair](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e8a9041be4b912a14e41f0cc909533a46ceaf741/sources/hadamard-project-zeros-rank-two-anchor-costs.md) measures the missing digit of a marked ordinary rank-two lattice by adding a named integral row (1,c). Instead of choosing unrelated local rows, use the **same integer c** at all primes, with |c|≤H. This gives an exact extra height/overlap constraint. It is an ordinary lattice model, not an arithmetic Frobenius or a source-level operation.

## Without a height cap

Suppose at each prime the candidate unknown direction inhabits a known finite shell in one marked common coordinate, and only unit anchors are allowed. The minimum number of shared fixed anchors equals the maximum of the separate minima. The lower bound is local. For the upper bound pad smaller local banks with repetitions and glue their ith anchors by CRT at their specified prime powers. For feedback, run the local optimal decision trees in parallel, glue the next query by CRT, and pad completed primes. The same maximum rule is exact: for the lower bound fix all other unknowns and simulate their answers at no cost. Shared anchors therefore have no query-price penalty if their height is uncontrolled.

## Exact fixed-bank flow at bounded height, for two primes

At each prime partition the candidate leaves into parents at the penultimate depth. In every parent at least all but one child must be probed, exactly as in the one-prime fixed-bank result. Projections outside the shell earn no local credit but are permitted when units. Form a bipartite graph of residue classes at the two prime-power moduli. Put an edge between residues if their centered CRT class has a representative of absolute value ≤H. Multiple representatives on one edge offer no extra distinction.

The following integral min-cost flow computes the minimum bank. Give each allowed CRT edge capacity 1 and cost 1. On the left let the source feed each parent through a quota edge whose lower bound is its number of children minus one; a parent may feed each of its residue edges through a unit-capacity arc to the corresponding residue node. In addition let the source feed any left residue directly with no quota credit. On the right reflect this construction from residues through quota parents to the sink. Give all non-CRT edges cost zero, and close the flow with an unpriced sink-to-source edge. Each CRT edge carrying flow selects one physical integer row.

For correctness, a quota unit certificates a distinct residue, because each residue can receive at most one unit through its parent. Conversely any distinguishing bank can designate one selected edge per distinct residue as that parent's credit at each side independently; extra selections use bypass arcs. Integral network flow therefore gives the exact price and a cut certificate at infeasible height. Counting just the scalar moduli loses this quota overlap. This argument does not extend the min-cost flow claim to three or more primes, where an integer row is a hyperedge.

## A strict height penalty

At the dyadic prime let the shell be 3 mod 4 through depth 4, with leaves 3,7,11,15 mod 16 and parent pairs {3,11}, {7,15}. At the ternary prime use the shell 2 mod 3 through depth 2, with leaves 2,5,8 mod 9 and one parent. Both local query minima are two.

At height 5 the fixed bank {-1,5,-5} works and no bank is possible below height 5. For every height below 11, the only permitted anchor in the dyadic parent {3,11} is −5; it is outside the ternary shell. Thus a two-anchor bank is impossible at these heights. At height 11, {-1,11} hits distinct ternary leaves and both dyadic parents. Hence the fewest shared reads equals the local maximum only once the height rises from 5 to 11. All cases replayed by directly enumerating the two residue masks of each unit anchor.
