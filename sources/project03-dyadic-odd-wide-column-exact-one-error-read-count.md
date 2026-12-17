# Exact fixed one-error read count for wide dyadic–odd palettes

The [dyadic–odd height result](https://github.com/eliottcassidy2000/math/blob/98c4e64e880293b4beeb6719f2f40fea30039f51/research/project03-affine-one-wrong-coefficient-height-two-factor-families.md) determines the minimum coefficient height. Here all distinct gate masks may be used without a height constraint, and the cost is the number of fixed reads correcting one wrong reply (distance at least 3).

At modulus M=2^k q with k≥2 and q odd prime, let m=3·2^(k−2) be the number of bottom dyadic sister pairs (panels) and b=q+1 the number of columns. Put t=b/2. In the whole range t≥m/3 the optimum is **2mb+b+E**, where
```
t ≥ m            : E=0
2m/3 ≤ t < m     : E=1
m/3 ≤ t < 2m/3   : E=2.
```
Thus the [mod-12 count](https://github.com/eliottcassidy2000/abstract-structures/blob/13941489ba51b79cc2b8af91aa536a49556e9b0a/research/project03-mod12-projective-fixed-no-reread-distance-spectrum.md) 29 follows without a panel-mask census. For k=3, the counts at q=3,5,7,11 are respectively 54,80,105,156. This does not claim these counts at the minimum possible coefficient height.

## A panel costs at least 2b, and equality has two weak columns

Suppose s of the b pure column gates are read. For one bottom sister pair, count only its two available pure leaf gates, its panel-times-column gates, and its individual cell gates. Ancestor gates and the pure panel gate cannot distinguish anything within the vertical or horizontal pairs used in the following bound.

At least one pure leaf gate must be read: sisters at a fixed column have just two individual cell gates as alternatives. If only one pure leaf is read, both cells at each column are forced. Among the b−s columns without a pure column gate, at most one can lack a panel-times-column gate, since two such columns would have distance two in one row. The total local cost is therefore ≥3b−s (and >2b if s=b).

If both pure leaves are read, each column needs at least one cell. For a horizontal pair in either row, distance is the sum of its two local column contributions, where a contribution is the sum of a pure column bit, a panel-times-column bit, and the row's own cell bit. Hence each row has at most one column with contribution below two. To make both contributions two or more costs at least two local gates in a column with pure bit, and three without. Each exceptional row–column slot can save at most one from that baseline: directly use the vertical requirement of at least one cell, and check whether zero, one, or two contributions are exceptional. This proves the same lower bound 3b−s, after including the two pure leaves.

At equality with s=b, each row has exactly one exceptional column. They are distinct: two exceptions in one column would require both cells and the pair-times-column bit to be off, contrary to the vertical requirement. In those two columns there is a state of panel-local weight one; all others have panel-local weight at least two. Call the two columns weak. The profile refers to the base cost 2b only; a pure panel gate, if bought, is a separate repair.

## The exact price of joining panels

Summing the local floor and adding the s pure column gates gives 2mb+b+(m−1)(b−s). Since m≥3, one cannot improve on the claimed answer by omitting any pure column. With all column reads, zero extra gates can work only if all m pairs of weak columns are disjoint, so t≥m.

If there is just one extra gate and t<m, it has three possible effects:
- Paying excess inside one bottom panel can remove at most that panel from the weak-column test. The other m−1 panels still require disjoint pairs, so t≥m−1.
- An ancestor-times-column repair splits the allowed weak panels into two groups in just one column. Thus total capacity for weak entries is at most b+1, but there are 2m>b+1.
- A pure dyadic cylinder (including a pure bottom panel) splits the panels into two groups; each can use at most t panels with disjoint weak pairs. Every proper such cylinder contains at most m/3 panels, because the first dyadic level has three equal branches. The larger group consequently needs t≥2m/3.

The first alternative also needs t≥2m/3, since m≥3. This proves the lower bounds.

For the matching construction always read every pure row and every pure column. On each row omit exactly one cell gate; choose distinct omission columns for the two sisters. For t≥m choose all weak pairs disjoint. For 2m/3≤t<m read the pure gate for one of the three top branches, allowing disjoint weak pairs within each of the two groups. For m/3≤t<2m/3 read the pure gates for two top branches, forming three groups. Pairs in the same row or same sister panel already have distance at least three. Different rows and columns differ in four pure gates. Two states in different panels and the same column have either enough row/cell reads already, or both are weak there and a chosen branch gate distinguishes them. This verifies the full joined code.

The branch constraint, rather than a count of columns alone, creates the intermediate two-gate region. This is an optimal read count for abstract product masks on a designated direction, not a claim about the Lean rotation or absolute-shtuka descent.

## Closing the narrow-column regime: exact answer for every k and q

Let B=m/3 be the number of bottom panels in one top branch. The formula extends to t<B with
```
E = m / (largest power of 2 at most t) − 1.
```
The read-count problem reduces exactly to cutting a weighted tree, which explains both branches of the formula.

To see this without assuming a special form of an optimal bank, start from its counted local panel costs. If a pure column is absent, the lower bound is at least the baseline plus m−1. Buying a pure panel gate on all but one panel always permits that baseline plus m−1, so a bank omitting pure columns cannot improve the final answer. With all pure columns, a panel costing more than 2b can be assigned one pure panel gate for at most its excess; this separates it from every other panel. Replace every extra mixed ancestor-times-column gate by its pure dyadic cylinder. For two zero-excess panels weak in the same column, any original separator outside their local banks had to be one of these ancestor cylinders active on that column; replacing it by its pure version retains that distinction. Discard duplicate marks. Thus with no more than the original excess, pure dyadic marks partition the panels into signature classes of size at most t. Conversely, from any such pure marks assign disjoint pairs of weak columns inside each class and use the earlier construction. It follows that the optimal excess is exactly the minimum such number of pure cylinder marks.

A cylinder mark amounts to cutting the edge above its node. Signature classes are precisely the panel leaves in the connected components of the resulting forest. Give every bottom panel weight one and all internal nodes weight zero. To minimize cuts with every component's weight bounded by t, solve child subtrees lexicographically: minimize internal cuts, then minimize the weight still attached to the child root. This reduction is safe. If a competing child solution uses more internal cuts, substitute its minimum-cut solution and cut the parent edge if it was not already cut. The extra edge costs at most the savings, yields a legal separate child component, and cannot increase the parent's attached weight. With the same cut count the least residual weight is always best. At a parent, cut the largest child residual weights first until the sum fits, giving the least cut count and then the least residual. These statements by induction also apply to unequal nonnegative node weights at most t.

In each complete binary branch the equal residuals double until the next doubling would exceed t. If t<B, write s for the largest power of two at most t. After reaching s, each higher binary node cuts one child and passes s on. Each top branch costs B/s−1 internal cuts; the three-way root must cut two more children, giving m/s−1. If t≥B, each branch reaches the root with no internal cuts and weight B, so cut exactly 3−min(3,floor(t/B)) branches. This gives the earlier wide-column result and the new narrow one. An independent residual-state dynamic program (without the greedy rule) checked the formula on 388 depth/capacity combinations through k=8.
