# Exact carry-reallocation debt for two crossing weight orders

The [chain criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ae008973dbe223e62734bbbe116a7b2c0060207a/notes/project11-carry-reallocation-chain-criterion.md) says that one ordered family of threshold sets always admits the intended carry reallocation, while two crossing threshold sets can fail. For a given product with **two** weight orders the amount of failure is exactly computable. This is the same type of cut certificate as the [affine-line atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/affine-line-torsion-gluing/README.md), but on a different graph and for a different task.

In the original notation let \(M=PC\) be the multiset of ordinary variable factors to split into an old contribution \(L\) and a multiplier contribution \(R\). Let \(a\) be the old-address measure. The original multiplier budget for these factors is \(s=\lceil b(V)\rceil\), with \(V\) the variable labels and \(b\) the multiplier address. Let \(\mathcal S,\mathcal T\) be the chains of threshold sets for the two orders, each augmented with \(V,\varnothing\); put \(c(U)=\lfloor a(U)\rfloor\). Every absorbed old factor has to satisfy all these capacities: \(L(U)\le c(U)\).

**Exact formula.** The largest possible size of \(L\), keeping multiplicities and actual variable labels, is
\[
 H=\min_{S\in\mathcal S,\ T\in\mathcal T}
        \big\{c(S)+c(T)+M\big(V\setminus(S\cup T)\big)\big\}.
\]
Thus the least additional ordinary multiplier allowance for this product is exactly \(\max(0,M(V)-H-s)\). When positive, one pair of named thresholds certifies the deficit. The formula and a witnessing split are for a specified product, not a proof that an old stage actually realizes its proposed coefficients.

**Proof via an integral flow.** Draw the first chain as a path directed from its root \(V\) to smaller thresholds, with a source edge into \(V\), and capacity \(c(S)\) on the edge entering each nonempty threshold \(S\). A variable is attached to the smallest chain node containing it. Draw the second chain reversed and directed to a sink, with capacity \(c(T)\) on the edge leaving each threshold \(T\). For each variable \(i\), draw one left-to-right arc between its two attaching nodes, with capacity \(M_i\); omit the empty nodes. A path along the left chain, through this arc, and up the right chain uses precisely the capacities for thresholds containing \(i\). Integral flow therefore corresponds exactly to integer allocations \(L_i\le M_i\).

In a minimum cut the left path can be taken to have a source-side prefix. If it switches sides more than once, move all nodes after its first switch to the sink side: this retains the first cut edge, cannot add new left cut edges, and can only remove crossing-arc charges. Symmetrically, on the right path examined backwards from the sink, keep only its sink-side prefix. The first left threshold outside the source side is \(S\), and the first right threshold outside the sink side is \(T\); a missing switch costs \(c(\varnothing)=0\). The crossing arcs charged are exactly those labeled outside \(S\cup T\). This proves the formula by max-flow/min-cut and recovers a legal allocation, not just its degree.

## Why three orders really differ

Add the three threshold sets \(\{x,y\},\{y,z\},\{x,z\}\), one per chain along with \(V,\varnothing\). Use scale \(\delta=p^{n-1}\) with \(\delta>3\); give each label old residue \((\delta-1)/\delta\) and multiplier residue \(1/\delta\). These are genuine head wraps with target address zero and \(M=xyz\) for \(P=1\). The pair capacities are all one, the full capacity is two, and \(s=1\). At most one factor can be absorbed integrally, so one unit of additional multiplier budget is necessary. Yet the naive three-threshold version of the formula gives two: no union bound using one threshold from each chain sees the obstruction. Even the fractional split \(L_x=L_y=L_z=1/2\) can absorb more than the actual integer optimum.

Thus two crossing orders admit an exact named min-cut test, but three orders cannot in general be priced by the corresponding union formula. This does not claim that the full three-cut Witt vanishing comparison fails.
