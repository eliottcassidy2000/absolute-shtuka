# Shared singleton and pair candidates: a syndrome-routing criterion

The [disjoint mixed-budget construction](https://github.com/eliottcassidy2000/math/blob/10a37faaa2a56e1ded1f5df3b0fcb2635bdaea33/research/split-witt-dyadic-mixed-lie-coset-continuation.md) separates candidate blocks into physical vertices. The following exact construction allows a shared shore and, more generally, unions of several blocks with singletons on either shore. A common syndrome is tied to a component, but injectivity inside that syndrome is a separate packing problem.

Let C be a binary [q,k,>=2t+1] linear code with syndrome group S. Consider vertex-disjoint bipartite blocks A_i×B_i whose shores have sizes powers of two. Protect all edges in those blocks against t lies, and suppose their edge counts sum to 2^k. Some or all individual vertices also occur as safe singleton candidates, with no lies left. Assign each block a nonzero syndrome s_i whose coset is untouched by all weight-<=t errors around C. If the s_i are distinct and every block with marked singletons on both shores can be assigned a nonzero binary prefix in the dyadic packing, then q fixed legal parities recover all these candidates. Blocks with singleton marks on only one shore require no prefix restriction.

## Construction

Pack the protected blocks into the message cube exactly as in the disjoint theorem. Inside block i give the two shores base messages (prefix,index_A,0) and (0,0,index_B), with the appropriate named slots. Encode those labels by the linear encoder. Add the same physical vector of syndrome s_i to *both* shores: every pair report cancels this common addition, so the protected codewords stay exactly the same. All marked singletons in this block now lie in syndrome s_i; their residual labels must be distinct within each coset.

Within either shore the residual labels are already distinct. Across the two shores, their affine coordinate sets can intersect at at most one label, because their direction spaces are disjoint. If a block has marked singletons on both shores, its prescribed nonzero prefix makes the two label sets disjoint. One-sided singleton marks need no such requirement at all.

Distinct untouched syndromes separate blocks. Inside a one-sided block, or a two-sided block subject to the stated nonzero-prefix condition, all safe singleton labels are distinct. The remaining safe disjoint blocks, if desired, can use the other untouched cosets independently. Thus the legal probes are just the q coordinate parities of these vertex labels; no query to determine the candidate type is needed.

## Exact example with shared vertices

Protect the eight edges of K_(4,2) with one lie, and also allow its four first-shore vertices as safe singleton candidates. A [7,3,3] code fills eight of sixteen syndromes with protected report balls. Choose one unused syndrome for a common shift on both shores; the four singleton labels there are distinct. To make seven checks provably necessary, also include an additional eight safe isolated singleton candidates, using any other untouched coset(s). Now six checks would need 68 leaves, whereas seven are realized by the same construction. The shared four singletons do not require new queries beyond the sharp volume threshold.

This is a sufficient shared-vertex construction, not a classification of general mixed branches. It makes the required incidence explicit: a common translation on a bipartite component is invisible to pair reads but visible to singleton reads.
