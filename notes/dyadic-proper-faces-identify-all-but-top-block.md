# Proper-face graphs leave exactly one freely assignable block in a fixed chart

The [proper-face obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2e3ed12a423756e50f2adbacddfb950bce51970a/notes/dyadic-mixed-taylor-proper-face-obstruction.md) exhibits a missing digit in the full comparison of k commuting constant lift directions. One can prescribe that missing digit as **any** linear map from the marked summand to a chosen output summand, keeping the ambient chart, every proper-face graph, and the nilpotence constraints fixed. In this model the mixed coefficient is a genuinely independent matrix register, of dimension rank(L)·rank(W), not merely a counterexample bit.

Fix a free marked summand V_0=L, intermediary copies V_1,…,V_(k−1) of L, and output summand W. For any integral map M:L→W, let J_M be the shift along the V_i until the last edge, which is M:V_(k−1)→W. It is zero on W. Use the **same** matrix N_M=(1/2)log(I+2J_M) in every coordinate direction, with shifts 2. The coefficients of that finite logarithm are integral, since ν₂(2^(j−1)/j)≥0. The coordinate matrices commute, so integrability and nilpotent curvature hold directly.

For a face with s active directions the transport on L is
```
(I+2J_M)^s|_L = I_L + Σ_{j=1}^{min(s,k−1)} binom(s,j)2^j I_{L→V_j}
                    + 2^k binom(s,k) M_{L→W}.
```
The L block is the identity, so this is also the graph formula with its leading identity removed. Every proper face s<k is independent of M. The full face s=k changes by exactly 2^k M in the W block. In particular, taking k≥2 and varying M with independently arbitrary mod-two entries gives precisely 2^(rank(L)·rank(W)) distinct full-face graph readings on the same fixed proper data.

Thus any universal summary that must distinguish these full graphs, even only modulo 2^(k+1), needs at least rank(L)·rank(W) additional binary bits in the worst case. The named block of the squarefree mixed coefficient supplies exactly that many bits for this family. No claim is made about how many bits a general nonconstant connection needs, whether the formal source includes this register, or global descent.
