# Correction: ancestor–column gates beat the bottom-panel count

The first version of this note applied the mod-12 panel floor to deeper dyadic trees. That argument is invalid: a gate that tests a dyadic ancestor **and** an odd column does distinguish horizontal pairs inside every bottom panel below that ancestor. The derived wider- and narrower-column count formulas are withdrawn for depth k>2. The [mod-12 fixed count](https://github.com/eliottcassidy2000/abstract-structures/blob/13941489ba51b79cc2b8af91aa536a49556e9b0a/research/project03-mod12-projective-fixed-no-reread-distance-spectrum.md) and [mod-4 times odd prime theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/584090591e603c6c7b249289bd53f232f587eccb/research/project03-one-error-mod-four-times-odd-prime-sharp-height-and-budget.md) are unaffected: at depth two the only strict ancestor of a bottom panel is the root, which is already included among pure column gates.

## A direct counterexample at modulus 48

For modulus 2^k q, with k≥3 and q odd prime, write m=3·2^(k−2) for the number of dyadic sister panels and b=q+1 for the shallow columns. An unrestricted fixed bank of size m(b+3)+4b−3 attains distance three:

- Read every pure row and every pure column.
- Read the product of each of the three depth-one dyadic branches with each column.
- In each bottom panel and column, read exactly one of its two cell gates.
- In each of the three branches, read the pure gate for every bottom panel except one.

Two states with different rows and columns differ on four pure readings. In the same row but distinct columns, the two pure column reads and two branch-times-column reads give four. Sisters in the same column differ on both pure rows and the chosen cell. States in different panels but in the same column get two pure row differences; if their branches differ, a branch-times-column reading separates them, and if their branches agree, at least one panel is selected by the last bank. This exhausts all pairs.

At modulus 48, m=12 and b=4, giving **97 reads**, below the original claimed minimum 105. This is an upper bound, not an optimality claim. The safe reduction to pure cylinder cuts applies only if the ancestor-times-column probes are absent; treating those gates as extra after a bottom-panel floor fails. Their shared horizontal contribution is the next variable a lower bound must price. The [sharp coefficient height](https://github.com/eliottcassidy2000/math/blob/98c4e64e880293b4beeb6719f2f40fea30039f51/research/project03-affine-one-wrong-coefficient-height-two-factor-families.md) concerns a separate optimization and is unaffected.

## An asymptotically sharp replacement

Every bank has at least **m(b+3)−1** reads. To see this, count only pure row gates and individual cell gates inside each panel. If both pure rows are read, the sister comparisons force at least one cell in each column, costing at least b+2. If only one pure row is read, both cells in every column are required, costing 2b+1>b+2. Neither pure row is impossible. Let m_0 be the number of panels paying exactly b+2 for those gates; the others therefore cost at least one extra each. In a minimum-cost panel, at every column exactly one state has only its pure row bit among these gates. Fix one column and choose that weak state in each of the m_0 panels. Two such states from different panels have distance exactly two on the already charged row and cell gates. Hence the remaining readouts on that column must distinguish their panel labels. All reads that can do so form a laminar family of dyadic cylinders, and a family of L such sets has at most L+1 signatures. Thus at least m_0−1 further gates are needed whenever m_0>0. Adding the charges gives the lower bound (also valid when m_0=0).

Consequently for every fixed odd q the optimal fixed read count is **m(b+3)+O(b)** as k grows, with the explicit interval [m(b+3)−1, m(b+3)+4b−3]. At modulus 48 this is [83,97]. This closes the leading count, not the finite gap or the joint minimum-height problem.
