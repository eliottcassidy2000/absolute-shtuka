# The exact eight-symbol score on the mod-four marked circuit

The [mixed-precision entropy example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4a639b7be584b21aa7d08723f44bb5f419136d4e/sources/ulam-mixed-precision-common-prefix-subgroup-polygon.md) reaches 6.5 weighted bits at entropy three using ten outcomes. With **at most eight outcomes**, the actual optimum is **6**, not merely strictly below 6.5. In fact the sharp K-symbol score is 4+K/4 for every integer 4≤K≤16. There is no separate entropy assumption in this alphabet theorem. This is a larger companion to the [two-symbol atlas test](https://github.com/eliottcassidy2000/abstract-structures/blob/39097efb5d176b52c96dd9c3e1204c2ba8cfd8ec/abstract-concepts/two-symbol-mixed-precision-frontier.md); neither test supplies the marked Lean frame.

Let X,Y be independent uniform in Z/4; the three full marks are X,Y,Z=X+Y with weight 1, and the fourth is X mod 2 with weight 2. The complete weighted entropy is eight bits. Mutual information of each mark with the report is convex in the encoder channel by log-sum. Every channel with K outputs is a mixture of deterministic maps into those K outputs, so it is enough to bound deterministic partitions.

## A cell-size inequality

In a nonempty cell C of size s the conditional input is uniform. Any two of X,Y,Z determine the input. For s≥4, subadditivity for the three pairs gives

    s [H(X|C)+H(Y|C)+H(Z|C)] ≥ (3/2)s log₂(s) ≥ 4(s−1).

The second inequality is equality at four and strict above four by differentiating; its left minus right has positive derivative for s≥4. For s=3, if one mark is constant the other two are injective, costing 6 log₂ 3>8. Otherwise each marginal has weighted entropy at least 3 log₂ 3−2 (the least nonconstant count pattern is 2+1), so the sum costs at least 9 log₂ 3−6>8. For s=2, at least two marks differ, costing at least four. The singleton case is zero. Thus the displayed bound holds for **every** cell, even a noncoset. The parity mark can only add loss.

Summing over the cells of a K'-symbol partition gives total weighted loss at least 4(16−K')/16, hence score at most 4+K/4 for K'≤K. The same proof works with X,Y in any finite abelian group and any extra nonnegative-weight marks; the forced loss is 4(1−K/|G|²) for the full circuit alone.

## Attainment and the equality cells

Start with the four cosets of 2G in G=(Z/4)², i.e. both low bits as the report. Each four-point cell has all three full marks uniform on two values, and the parity mark is constant. Split a four-point cell into a pair of pairs by fixing X within that cell, then split either pair into singletons. Every refinement adds one symbol; each cell still attains the size bound and keeps parity constant. This gives all K from 4 through 16. At K=8 choose eight two-point cells (for example report X and Y mod 2), so entropy is exactly three as well.

A deterministic optimum in this range has exactly K nonempty cells. Each is a singleton, a two-point cell sharing one full mark and with equal X parity, or a whole low-bit coset. Indeed size 3 and sizes above 4 have strict deficit; at size 2 the stated conditions exactly give equality. At size 4 all three pair inequalities must be sharp, forcing pairwise conditional independence. The [coset-box theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/67e7ad40adbaeaa3b4f14ab79973e2a133d9cb30/sources/ulam-circuit-entropy-equality-coset-fibers.md) gives a box of two cosets of one order-two subgroup of Z/4, necessarily {0,2}.

The same construction attains the general cell-size bound for any even-order finite abelian group in the range |G|²/4≤K≤|G|² when additional marks are constant on the selected H×H cosets, for a fixed order-two subgroup H. The argument relies on the named full sum as a third read; replacing it by a shorter digit need not preserve pairwise determination.
