# Exact fault distance for surplus signless reads

[Euclid's two-threshold graph test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/285111dc14e0b8a481391dd2948476485356a249/sources/project11-signless-surplus-reads-two-threshold-precision.md) decides noiseless recovery of a marked vertex using all physical reads. [Gauss's square-bank result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2c8667b2ecaee11cadac1084ef30dd25af1f3201/sources/project11-physical-read-replacement-and-square-bank.md) concerns noiseless basis replacement. Here is the exact additional value of redundant reads for erasures or wrong answers.

Let each edge read y_i+y_j modulo π to normalized depth m_e, and let each vertex have a trusted floor ℓ_i. Fix v and desired precision t. Put P={i:ℓ_i≥t}, G₀={e:m_e≥t}, G₁={e:m_e≥t+v(2)}. A nonnegative cost is attached to each physical edge; pins here are trusted, not removable edge reports. If v∈P the target is pinned regardless of the edge reports. Otherwise the minimum cost of edge erasures that lose the target digit is
```
min over S with v∈S⊆V∖P:
  cost of G₀ edges crossing S
  + minimum cost of deleting edges to make G₁[S] bipartite.
```
Equivalently choose vertex labels in {0,+,−}, forcing v nonzero and P zero. Pay for a G₀ edge crossing between a zero and a nonzero label; also pay for a G₁ edge with equal nonzero labels. There is no charge for an edge below depth t.

**Lower bound.** After any erasures that make the target ambiguous, take the surviving G₀ component of v. It avoids P. Every originally crossing G₀ edge was erased. On this component the surviving stronger graph must be bipartite by the two-threshold test, so the remaining cost pays at least its bipartization cost.

**Upper bound.** Given the labels, take differences zero on the zero vertices and ±π^(t−1) on the signed vertices. These meet all floors. Every uncharged crossing edge is too shallow to see that digit. Internal opposite signs cancel exactly, and same signs sum to a value of valuation t−1+v(2), invisible except at strong depth. This difference is seen on exactly the charged reads and differs at the target digit. No stronger congruence elsewhere prevents it.

With unit edge costs, this is exactly the minimum Hamming distance between reports for inputs with different target digits, not the usual full-input distance. Calling it d, target recovery is possible against any e arbitrary wrong edge replies and s known erasures precisely when 2e+s<d: a smaller corruption cannot merge observations from two target classes; if 2e+s≥d, split the differing reports of a minimizing pair between erasures and the two error patterns. For example, all six strong edges of K₄ with no pins give d=2: the cheapest nonempty target-containing support is the whole K₄ with a balanced sign split (two unsatisfied edges), whereas any single connected square odd-unicyclic witness has distance one.

## A simple-versus-hard distinction

When G₁ is globally bipartite its coloring works on every S, and the optimization is just a minimum cut from v to the trusted pins in G₀ (zero if there are no pins). In general the unweighted decision problem “can at most b erasures hide the target?” is NP-complete even at p=2, t=1, no pins and only normalized depths 1 and 2. Membership in NP follows from the three labels. Reduce [unweighted Max-Cut](https://doi.org/10.1016/0304-3975(76)90059-1): put an arbitrary simple graph H with m edges at depth two, add a new root v, and join it to every original vertex by m+1 different length-two paths at depth one, with fresh internal vertices. Any S that omits an original vertex cuts at least m+1 shallow edges. Keeping every vertex inside S instead costs at most m, so an optimum keeps all original vertices. Taking the path interiors inside too costs nothing, and the only remaining cost is m−MaxCut(H), as desired. This does not contradict the linear-time noiseless test: it prices the cheapest adversarial deletion over all possible remnants.

I compared the three-label formula with direct modular ambiguity over Z/8 and Z/27 on 216 weighted small fixtures with 2–4 vertices, different floors and depths, and t=1,2. No square minor was selected. This is a fault theorem for the supplied signless slice, not a reconstruction of the released arithmetic frame.
