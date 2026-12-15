# Three coherent tournament charts pass every pair test but fail to glue

Two charts may agree on every direction they share without there being any single choice of switches and seeds that makes three charts agree at once. The smallest example uses the three nonzero directions of a binary two-plane. All three charts can be realized as trims of maximal quaternionic charts on the binary three-cube.

## The four-vertex calculation

Write the plane as {0,a,b,c=a+b}. For a chart that measures the indicated direction write its oriented edge sign as A(x,h). Define the three opposite-edge products
`p_a=A(0,a)A(b,a), p_b=A(0,b)A(a,b), p_c=A(0,c)A(a,c)`.
The second sign uses the displayed starting vertex, not an arbitrary ordering of the opposite edge. Any vertex switch multiplies all the available p's by the same factor: the product of the four vertex signs. Orientation seed changes do not change a p.

If a chart is constructed from the bilinear form e with square mark q(h)=e(h,h), then
`p_a=(-1)^e(b,a), p_b=(-1)^e(a,b), p_c=(-1)^e(a,c)`.
Thus the following two-direction invariants depend only on the square mark:
- chart measuring a,c: `p_a p_c=(-1)^(1+q(b))`;
- chart measuring a,b: `p_a p_b=(-1)^q(c)`;
- chart measuring b,c: `p_b p_c=(-1)^q(a)`.

In the first equality the 1 matters: its second opposite edge is directed from a, not from b. These formulas hold for general coherent signed lifts too, using the commutator square identity or choosing the bilinear representative. For the example below the explicit bilinear realization suffices.

Now take plane marks q₁(x,y)=x, q₂(x,y)=x+y, q₃(x,y)=y, with a=(1,0), b=(0,1). Chart 1 sees a,c, chart 2 sees a,b, and chart 3 sees b,c. Pairwise gluing is possible: every pair shares just one direction, on whose one-dimensional span the squares agree. But the three pair-products prescribed above are −1,+1,+1. If they arose from one table their product would be +1, as each p appears twice. This proves failure even under arbitrary vertex switching. Removing one shared direction from one of its charts suffices: the graph of shared directions between charts becomes a path, so the pairwise agreements can be imposed successively without changing an earlier match.

For maximal local carriers introduce coordinate z and replace each q_i by the nonzero-indicator of the pair (q_i(x,y),z), i.e. q_i+z+q_i z. These are three distinct anisotropic two-plane quotients on F₂³, each with maximal six-direction support. Trim each to its two named directions in the z=0 plane. The obstruction is already present on the four vertices at z=0 and is not repairable by switches elsewhere.

## Exact plane criterion

With freely chosen orientation seeds, each chart contributes a prescribed product p_h p_k for every pair of measured directions in this plane. Regard these products as labels on edges of a graph whose vertices are the three named directions, keeping parallel edge labels. The charts glue iff every closed walk in this graph has product +1. Necessity follows from one common p-vector. Conversely solve for that vector by propagation in each component; a chart's individual p-vector differs from the solution by only one common sign. Set the switch parity on the four vertices to correct that sign, then choose the orientation seed independently per direction to match the first edge. Its opposite edge follows from the common p. No such sufficiency is asserted for fixed orientation seeds, which can preserve additional cycle invariants.

This adds a composition obstruction to the [two-chart span test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6dd3c63dcd204ce56e8fbdadcb353fd4ce2afaa2/notes/quaternionic-tournament-chart-agreement-square-class-obstruction.md). It does not contradict the [optimal trimmed cover with disjoint direction supports](https://github.com/eliottcassidy2000/math/blob/a187f161af716d57bd1cb340735d05df6348035a/research/chowla_quaternionic_maximal_tournament_chart_overlap_20261215.md), which deliberately avoids this cycle. The comparison is on a finite binary address cube, not a construction of an absolute shtuka or an arithmetic Chowla estimate.
