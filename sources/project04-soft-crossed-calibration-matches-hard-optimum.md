# Project 04: subtree balancing makes soft crossed calibrations attain the hard optimum

The [hard calibration graph theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/09cef7458aa4ba2ce4797f27276208bc34d4a6a9/sources/project04-phase-calibration-graph-exact-distance.md) treats trusted links, and [the path design](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c822cfc24b60c1e557f7366c6575e3be4d6c5f13/sources/project04-soft-calibration-prime-phase-exact-partition-all-sizes.md) shows that in a freely chosen prime graph hard and soft optima agree. In fact **for any fixed graph of arbitrary partial precisions, the optimal soft and hard distances coincide once the physical masks can be chosen**. An individual choice of masks can still distinguish the two. This result is in the finite phase model.

Let d be the marked cyclic order. Chart i sees order D_i|d, with n_i≤D_i named, distinct character labels to choose. Reports in the chart have phase u j+a_i modulo D_i for sheet u mod d and freely varying chart gauge a_i. A soft link ij reports a_i−a_j modulo c_ij, where c_ij divides gcd(D_i,D_j); each wrong link costs a single substitution, like any other report. For a prime q|d define its active graph by keeping vertices which see the full q-power of d and edges whose c_ij contains that power. For a component C of this graph write T_C=Σ_(i∈C)n_i. Then the optimal distance is exactly

    min_(prime q|d) Σ_(active components C at q)
                          [T_C − ceil(T_C/q)].

The worst case correction threshold for e erasures and t substitutions is e+2t<distance, counting both chart and link reports in the same pool. A graph need not contain a spanning path.

## The balance needed is on subtrees, not on all cut components

Fix q and root a spanning tree of one of its active components. Visit vertices in depth-first preorder. Assign chart i a run of n_i successive labels modulo q on one running clock, so **every rooted subtree** has nearly equal bucket counts. In each subtree v let A_v(r) count reports in phase bucket r, so |A_v(r)−A_v(s)|≤1 for any r,s. If node i picks a bucket b_i, let a_i(r) for this paragraph denote that node's local bucket count, not the phase gauge. Then the number of matched chart reports in this component obeys the exact telescoping formula

    Σ_i a_i(b_i) = A_root(b_root)
               + Σ_(parent i, child j) [A_j(b_j) − A_j(b_i)].

An edge with equal buckets contributes zero on the right. An edge with different buckets contributes at most one, and is a mismatched soft calibration report. Thus the tree formula charges every possible extra match to a distinct faulty edge. The total of matched chart reports less mismatched links is at most ceil(T_C/q); a constant bucket attains equality.

For a prime-order sheet displacement, phase differences at active charts either specify one bucket modulo q or match no chart reports. If a difference matches no bucket, replace its class by one default bucket. Use the same default for all such values. This only increases chart matches and cannot cause any formerly matched full-precision edge to cross buckets: equality of the original relative gauges modulo the full q-power forces the same bucket or the same default at both endpoints. Thus the bound holds for arbitrary original gauges. Weak links and reports at inactive charts can be omitted in the lower bound. For equality choose a constant most populous bucket in each active component, with zero other primary coordinates. Weak edges and inactive charts then match automatically since the chosen q-order changes vanish at lower q-precisions.

## Simultaneous masks and all displacements

Use a potentially different rooted forest and preorder for each prime. In chart i label its jth slot by j plus the starting offset from that prime's run, modulo the relevant primary power of D_i. For inactive primary factors use offset zero. CRT gives a single label for each slot, and distinct slot indices cannot collide modulo D_i. Thus one physical bank realizes the tree balance at all primes simultaneously.

It suffices to minimize over prime-order displacements: multiply any nonzero displacement and the relative gauge vector by a common integer that leaves a prime-order displacement. Every existing match in a chart or edge is still a match. The correction criterion follows from the two-word distance argument with known erasures. Conversely a prime attaining the minimum and constant gauges on its components give an upper bound for *any* masks by pigeonhole. This proves the exact optimum for both the hard and soft models.

For the local tree inequality, direct minimization over all phase assignments agreed in 4,500 small cases with 2 to 7 colors, depth-first trees of up to five charts, and a range of slot counts including bucket multiplicities. The argument itself does not enumerate graphs and works when the prime-specific components cross. It supplies a design theorem for marked finite reports, not a height-controlled arithmetic realization of the calibration edges.
