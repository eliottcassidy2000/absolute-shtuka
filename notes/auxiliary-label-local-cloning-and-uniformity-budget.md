# Exactly when a fresh auxiliary label can be localized

The [paired-label source audit](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0d3de18e0b9689ff0cb5ba40557c87ec1906ba98/notes/released-auxiliary-label-fresh-support-and-pair-balancing.md) separates independence of individual readings, uniformity of those readings, and independence of the full input. Here is an exact variable-support budget for readings whose original fibers each have two samples. It distinguishes an inexpensive local repair from a product extension that keeps the full panel uniform.

Let V be the original panel, with one edge uv for every two-sample fiber of every reading. Each reading is a perfect matching on V. Keep every original sample and permit any positive integer number b_v of distinguishable copies of it. Give each copy one of m≥2 auxiliary labels and make the resulting panel equiprobable. Let x_v∈Z^m_{\ge0} count the labels at v, so sum(x_v)=b_v. For independence from each reading separately and uniformity of the auxiliary label, the edge condition is that every vector x_u+x_v is constant across its m coordinates. This does **not** require that a given reading's output remains uniform; that is a separate constraint.

## Exact local cloning cost, even with positive location weights

Write w_v>0 for the cost per copy, and W(U)=Σ_(v∈U) w_v. On a connected nonbipartite component C the minimum cost is m W(C). On a connected bipartite component with sides P,Q, it is
\[
\min\{W(P)+(m-1)W(Q),(m-1)W(P)+W(Q)\}.
\]
Take the sum across components. With m=2 and unit costs this is exactly |V| plus the number of vertices in nonbipartite components, regardless of how many odd cycles they contain.

Proof: the centered vector y_v=x_v−(b_v/m)1 changes sign along each edge. An odd cycle forces it to be zero throughout its component, so every original vertex there must itself contain all labels equally; one copy per label is optimal. In a bipartite component, the left centered vector is constant and the right its negative. The integrality of the counts forces b_v≡r mod m on one side and b_v≡−r mod m on the other. When r=0 both minimum positive counts are m. For 1≤r<m the minimum counts are r and m−r; partition the m labels into two complementary sets of these sizes, and assign one copy with each label from the appropriate set at all vertices on that side. This attains the bound. The weighted cost is affine in r, so the minimum is at one of the two ends.

## Requiring every output to stay uniform makes one obstructing component global

Now also require all fibers of each individual reading to have equal size after cloning. An edge of color i (matching i) must have total size T_i, independent of the edge. Every matching meets each vertex once, so T_i |V|/2 equals the total size of the expanded panel, for **every** i. Thus they have one common T. Edge balance forces m|T. In a connected bipartite component one can attain T=m by the complementary label assignment. In any nonbipartite component, the equation b_u+b_v=T propagates to b_v=T/2, and the centered-vector obstruction forces m|T/2. Consequently:
- If every component is bipartite, the minimum number of samples is m|V|/2.
- If any component is nonbipartite, the minimum jumps to m|V|; one copy per label at every original sample attains it.

For example, combine one K₄ and one K_(3,3), each decomposed into three perfect matchings, and take m=2, so |V|=10. Local independence costs 14 expanded samples (clone the four-vertex component only). Keeping the readings uniform costs 20. The two budgets differ even though there is no interaction between the two graph components in any edge condition. The global marginal size is the missing mark.

Finally, if independence from the **full tuple** is required, replace the pair graph by the joint fibers. When at least two readings give different partners at a vertex, its joint fiber is a singleton and it needs at least m copies by itself, regardless of bipartiteness. For example the three matchings of K_(3,3) require only 6 samples for m=2 and pairwise separate independence with uniform outputs, but require 12 samples for joint independence. This calculation does not supply the released gate's metric, geometric, or Frobenius conditions.

The [older Collatz address clocks](https://github.com/eliottcassidy2000/math/blob/2ffc27a9a205a8d095b782b58665c4ce338eac0c/05-knowledge/results/source_address_two_clocks_20261004.md) keep the common source address when two readings disagree, while the [Selfridge–Fermat star decoder](https://github.com/eliottcassidy2000/math/blob/3ca4d83c5814ccd9432e173924f5d29ee19ecd01/research/ramanujan_selfridge_fermat_three_star_fault_decoder_20261215.md) separates independent residual components from a globally shared fault budget. Here the global number is the post-extension size of the input fibers, not a repair error.
