# The integral frame hidden by cross-ratios in a colliding projective chart

**Source and scope.** The released Lean file [M42001, lines 12–82](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-02/src/P/M42001.lean#L12-L82) fixes three marked rational points in a genus-zero field chart, choosing the coordinate with marks at 0,1,∞. This note is an exact finite integral refinement, not a claim that this local orbit theorem appears in the release or proves an absolute shtuka. It uses the same marked-vs-merged distinction as the [bucket Möbius comparison](https://github.com/eliottcassidy2000/abstract-structures/blob/8b24607322edcaa9008bc5a2459c9060819f4005/abstract-concepts/gilbreath-all-order-bucket-mobius-and-permanent-fourth-interaction.md).

Let n>s≥1 and fix two marked points 0 and p^s on P¹(Z/p^n). Every additional point in their common residue disk at depth s is p^s y_i with y_i in R=Z/p^r, r=n−s. (Any colliding distinguished pair of exact separation s can first be put in this form by an integral projective map.) Use the coordinate t_i=[y_i:1−y_i] on P¹(R).

## Exact stabilizer and orbit ledger

Every stabilizer of the first two marks induces multiplication t_i ↦ u t_i with a single common u∈1+p^s R, and every such u is realized. Indeed the matrix fixing 0 can be scaled to [[a,0],[c,1]], where a≡1+p^s c mod p^(n−s) follows from fixing p^s. Thus y↦ay/(1+p^s c y), and cancellation in y/(1−y) gives multiplication by a. Conversely choose c and a=1+p^s c.

For each t_i use the ordinary coordinate h_i=t_i if not at infinity modulo p, and its reciprocal otherwise. The chart choice ε_i=+1 or −1 is preserved. Let d_i=v_p(h_i) capped at r. If d_i<r, take w_i=(h_i/p^d_i)^{ε_i}, a unit known modulo p^(r−d_i). This makes every w_i transform by the same factor u. Pick an index j of largest visible precision e_j=r−d_j, breaking ties by the label. Then a complete named orbit invariant is:

1. every chart choice and d_i;
2. w_j modulo p^min(s,e_j);
3. every w_i/w_j modulo p^e_i for e_i=r−d_i>0.

If there is no visible unit part there is no pivot. To prove the converse, matching ratios say that the unique proposed factor modulo p^e_j is w'_j/w_j; matching the low pivot residue is exactly the condition that this factor extends to 1+p^s R. The stabilizer action is then realized by the matrix above. All operations use the *same* marked chart. This gives a gain-matrix version of the tournament ledger: ordinary pairwise ratios form a multiplicative comparison graph, a spanning tree suffices to carry them at compatible precisions, and the pivot's low digits are the sole common-scale mark that the pairwise data do not see. At p=2 some unit parts appear later; the same precision rule applies.

For four named points with every pair of original marks at valuation s, the blown-up coordinates are 0,1,z,w with z,w,z−1,w−1,z−w units. For p≥5 the exact orbit count is
```
(p−2)(p−3) p^(r+min(s,r)−2).
```
The labelled (z,w) count is (p−2)(p−3)p^(2r−2), and the effective action of size p^(r−min(s,r)) is free since t_z is a unit. The rational-style cross-ratio t_w/t_z carries the relational coordinate, but leaves an entire principal-unit ledger: for fixed cross-ratio with nonzero value other than 1 modulo p there are (p−3)p^(min(s,r)−1) orbits. One loses precisely the low pivot residue, not another independent cross-ratio.

**Example.** At p=5, s=2, n=5 compare the marked quadruples (0,25,50,75) and (0,25,175,−175). Their blown-up pairs (2,3) and (7,−7) both have t_w/t_z=3/4 exactly, and every pair has original valuation two. The pivot residues t_z modulo 25 are different: −2≡23, and −7/6≡3. Thus they agree on the full rational cross-ratio and all six collision valuations, yet cannot be carried to each other modulo 5^5 by an integral projective map. The field comparison in M42001 is not an integral comparison unless this extra scale mark is carried.
