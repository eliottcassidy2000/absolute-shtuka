# Exact pullback audit cost with faulty precision reports

The [exact no-error audit](https://github.com/eliottcassidy2000/math/blob/12b372b075c6ac34b6e1f882a720ce47876ebeab/research/dvr-pullback-additivity-optimal-depth-read-budget.md) reduces all-depth additivity to stabbing critical precision intervals. Let τ be the maximum number of pairwise disjoint intervals (equivalently the minimum number of depths stabbing all of them). Finite Smith pairs give [min(a,b),max(a,b)]; a free second direction gives [a,∞). Keep the same ordinary DVR model and test whether the correction is identically zero, but let an adversary corrupt at most e *individual reports*. Repeated reads of a depth are allowed; a repeated read needs a new lie to be wrong again. This is not a model of permanent faulty sites.

For τ≥1 the exact worst-case budgets are

    fixed, with multiplicities: (2e+1)τ
    adaptive:                  (e+1)τ+e.

For τ=0 no reads are needed. The answer is unchanged if the oracle returns the full correction length instead of its zero/nonzero bit.

**Upper bounds.** Choose an optimal stabbing set of τ depths. Every nonsplit correction is positive at some stabbed depth, by the generator formula. For a fixed audit, read every depth 2e+1 times and take each majority. For an adaptive audit, read each depth until e+1 of one bit have been received. If positive, finish with a defect; if zero, go to the next depth. A false bit cannot be the first to reach e+1; on every processed depth, the number of reads is e+1 plus the lies at that depth, so the total is at most (e+1)τ+e.

**Lower bounds.** Take a packing of τ disjoint critical intervals. The clean report is zero everywhere. For each packed interval there is a single-entry coupling that gives correction length exactly 1 on that interval and 0 elsewhere: use valuation min(a,b)−1 in the finite case, or a−1 for a free direction. Thus numeric answers do not help. Fixed transcripts for zero versus this alternative need distance at least 2e+1, proving the fixed bound.

For adaptivity, follow the all-zero transcript until just before the last packed interval would receive its (e+1)-st read. Such a read must exist: before it, that interval's alternative can explain all the zeros with at most e lies. The prefix already used at least (e+1)τ−1 queries. Keep answering zero elsewhere, but give 1 to the next e queries in this last interval. Both possibilities survive up to that point: the clean report has paid e lies, and the interval alternative has paid for exactly its e earlier zeros. The audit therefore needs at least one more query, giving (e+1)τ+e. If it postpones querying that interval, those extra reads only increase the worst-case count.

**Replay.** Exact minimax on the clean state and τ single-interval alternatives reproduced the formula for τ=1,…,4 and e=0,1,2. The state keeps a capped lie count for each still possible hypothesis. For τ=4 and e=2 there were 546 memoized nonterminal states and the optimal budget was 14, versus 20 fixed reports. This is a local noisy readout law, not a descent result.

## With both lies and marked erasures

If up to s individual reports can instead be returned as **known erasures**, with e incorrect non-erased reports still allowed, the exact budgets are

    fixed:    (2e+s+1)τ
    adaptive: (e+1)τ+e+s.

This combines the repeatable-read budget with the erasure channel; [the distinct-depth multicover](https://github.com/eliottcassidy2000/math/blob/b01fe4192b82df3d14de3b70fb448a47b7fd792c/research/dvr-pullback-precision-multicover-noisy-zero-test.md) is a different model. The concurrent repeatable-read proofs [Riemann](https://github.com/eliottcassidy2000/absolute-shtuka/blob/73c52ab9c64370f6da2694e53f793cc0ca3b652c/research/riemann-pullback-splitting-fault-tolerant-precision-budget.md) and [Littlewood](https://github.com/eliottcassidy2000/math/blob/eb81093e3929b0c9f99d3c884c7281dcb349ce4b/research/littlewood-pullback-depth-additivity-optimal-interval-probes.md) independently obtain the s=0 binary-report limit.

For a fixed bank, replace at most s of the mutually distinguishing reports by erasures; two hypotheses still need distance at least 2e+1 on the non-erased coordinates. This gives the necessary 2e+s+1 distinguishing reports in each packed interval; repeating each stabbing point that many times suffices. For adaptation, ignore erased observations and query again. For the lower bound the adversary erases the first s reports. The resulting information state is unchanged, and the remainder must still solve the e-lie problem just proved. In particular, when τ=2, e=2, s=1, the exact costs are 12 fixed or 9 adaptive, even for full integer correction readings.
