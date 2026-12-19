# Exact individual-digit budget for unequal-depth cycle compatibility

The [cycle-period comparison](https://github.com/eliottcassidy2000/abstract-structures/blob/6f66f4e38e3e9c54a521b73ec90a828691d59135/abstract-concepts/dvr-cycle-period-and-higher-pullback-defect.md) reduces pullback coupling to marked cycle sums. Here we distinguish **reading individual physical-edge digits** from reading a precomputed cycle period.

Each edge e of a finite oriented graph reports b_e mod π^(h_e). Ask whether vertex potentials x exist with x_head−x_tail≡b_e at each reported depth. Fix base-π representatives for individual digits, and allow an adaptive audit to ask any one named edge digit. For each edge set
```
κ_e = max { t≥1 : e belongs to a cycle among edges of depth ≥t },
```
with empty maximum zero. The exact worst-case number of individual digit reads is **Σ_e κ_e**. The lower bound already holds on the all-zero report. Equivalently, sum the number of nonbridge edges through the depth filtration; bridges at a given level cost no read.

## Upper bound

Take a maximum-priority spanning forest by adding edges in decreasing depth whenever they join two components. For every non-tree edge e, all its forest-path edges have depth at least h_e. After choosing potentials that realize the forest reports exactly (using arbitrary integral lifts of its data), the remaining condition is the signed fundamental-cycle sum modulo π^(h_e). The path and the chord are members of that cycle at depth h_e, so every needed edge has κ at least h_e. Reading the first κ_e digits of every edge is therefore sufficient. This argument tolerates arbitrary ties in the chosen forest.

## Lower bound on the clean transcript

Fix any edge e and any digit position a with 0≤a<κ_e. If the audit on the all-zero transcript never reads it, change just that digit from zero to a unit digit, giving report π^a times a unit at e, and zero elsewhere. All observed answers remain zero. But a cycle in the subgraph at depth κ_e now has nonzero signed period modulo π^(κ_e), making the report impossible. This holds independently for every named pair (e,a), so even adaptive read order cannot save a digit on the clean transcript.

## The aggregate test is much smaller

The complete compatibility obstruction module is a direct sum of O/π^(h_e) over non-tree edges of the chosen maximum-priority forest. The map sends a report to its fundamental-cycle residues. Its kernel consists exactly of attainable reports by the upper-bound construction; it is onto since setting forest reports to zero makes each chord's value an independent period. Uniform independent reports therefore succeed with probability q^(−Σ_(non-tree e) h_e). A single length-L cycle at uniform depth h needs Lh physical digits, but its obstruction module is just O/π^h. This separates the requested observations, not the underlying solvability condition.

The [unequal-depth determinant ledger](https://github.com/eliottcassidy2000/absolute-shtuka/blob/076521e4395997735820174275709c6d07f8d7b3/research/hadamard-mixed-minor-ledger-asymmetric-pullbacks.md), [marked-read atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/weil-foundations.md), and [observer boundary catalog](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/hardy-cross-session-index.md) distinguish scalar lengths, coupled periods, and individually reported digits. This is an affine graph model over a DVR, not Frobenius descent.
