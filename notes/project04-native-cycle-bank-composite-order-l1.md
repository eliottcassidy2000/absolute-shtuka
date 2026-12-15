# Composite-order native banks have the same optimal L1 decoder

The [prime-order threshold L1 decoder](https://github.com/eliottcassidy2000/math/blob/477740ad6e3736421564c76badf58ab4a94a2c2c/research/project04-native-cycle-bank-optimal-l1-fault-decoder.md) works on every cycle power C_g^k of native distance h=2k with 4<=h<g. Its only use of primality was to show that cuts with both shores of size at least two have size at least 2h-2.

For g>=2k+3, [Vasilev, Theorem 1](https://arxiv.org/html/2601.06912v1) gives a cut-minimizing interval of each size. For smaller shore 2<=m<=g/2, the interval cut is m(2k-m+1) up to m=k+1, and k(k+1) afterwards. Both are at least 4k-2. The complete graph at g=2k+1 satisfies the cut bound directly. At g=2k+2 the graph is complete minus a perfect matching, whose cut is at least m(g-m-1)>=2g-6=4k-2; the inequality follows from (m-2)(g-m-3)>=0. This separately covers the two dense endpoints.

The threshold-coarea and weighted-cut argument therefore guarantees L1 recovery for all even distances in this family when 2e+s<h. No arithmetic-coefficient error model or global descent is asserted.