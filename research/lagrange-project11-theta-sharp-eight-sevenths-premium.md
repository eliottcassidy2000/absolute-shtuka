# The theta selector has a sharp 8/7 mixed-precision premium

**Exact.** A three-path theta with arbitrary positive edge prices and arbitrary depth over a DVR satisfies
```
common-potential digit cost ≤ (8/7) × independently optimized digit cost.
```
The ratio is sharp over every residue-field size and at every depth at least two. Equality (for positive separate cost) forces the cheapest path prices in the close pair to be equal, the third path price to be 3/2 times either, and the two post-fork precision bands to have equal lengths. The result concerns the selector gain-graph model, not an assertion of integral descent.

Use the [coherence-versus-cost atlas, A06](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) and [Euclid's theta residue-tree rule](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6f582d67f7704b6eabfa48ebf9cfd1f6be751b71/research/euclid-project11-theta-minimal-mixed-depth-obstruction.md). In particular the 7→8 example is extremal, not merely a first gap.

## Exact gap, including all price regimes

Collapse each path to its total label and its minimum edge price. For fixed terminal difference the full error can be paid on a cheapest edge. Direction reversals are handled in the signed path sum. A common initial precision band, where all labels agree, contributes zero to both costs. If the labels never produce a two-versus-one split followed by a split inside the pair, single-level maxima have a common chain and there is no gap.

Otherwise let v>0 be the number of precision levels on which a pair agrees and the third label is separate; let w>0 be the remaining number of levels after all three split. Denote the weights of the close pair by a≥b, their sum by A, and the singleton's weight by c. If c≤a or c≥A the optima nest, so the gap is zero. In the only nontrivial regime a<c<A one gets
```
separate cost = vc+wA,
common cost − separate cost = min(v(A−c), w(c−a)).
```
Indeed separate maxima use the pair at the first band and singleton at the second. Insisting on the singleton costs v(A−c), and insisting on the pair costs w(c−a). A terminal residue not among the three totals cannot improve: a deepest matching label supplies at least as much matched mass at every level.

## Sharp ratio and equality

For fixed v,w,A,c the ratio is nonincreasing in a, so optimize at a=b=A/2. With A fixed, the quotient of the gap by vc+wA is strictly increasing in c until v(A−c)=w(c−A/2), then strictly decreasing. Consequently the sharp ratio for these band lengths is
```
1 + vw/(2v²+3vw+2w²),
```
attained with c/A=(v+w/2)/(v+w). Since v²+w²≥2vw, the uniform maximum is 8/7 with equality iff v=w, in which case c=3A/4 and a=b=A/2. Arbitrary positive integer band lengths admit integer prices a=b=v+w and c=2v+w. For example choose totals 0, π^(h−w), π^(h−v−w) in O/π^h for h≥v+w. These labels realize the two bands even when the residue field has just two elements. The instance over Z/4 gives 7 and 8. Extra common levels of agreement do not change that ratio.

If every block of a graph is a bridge, cycle, or theta, the same sharp 8/7 upper bound holds for the entire graph. Both objectives split over blocks because potentials on two blocks attached at a cut vertex can be aligned by adding an independent constant to one block; use the block-cut forest to do this for all blocks. Bridges and cycles have ratio 1 by concentration on a cheapest edge. This extension does not bound general blocks containing interacting thetas.

## Replay

For depths 2 through 7, all binary rooted three-label split locations and prices 1≤b≤a≤8, 1≤c≤12, independently checked 24,192 exact conventions by evaluating the three possible terminal differences at every layer. Both the additive formula and 7×common≤8×separate hold in each check. The proof above works at all depths and prices and does not rely on the enumeration.
