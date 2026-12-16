# Exact residue prices on general marked winding graphs

The [parallel-path residue law](https://github.com/eliottcassidy2000/math/blob/7ff4acf7304e24b1865dca37b098335396ac6209/research/marked-winding-all-targets-eventual-residue-cost-and-sharp-onset.md) extends to arbitrary finite connected saturated scalar clock graphs, including connector costs. The key is to keep the **vertex as well as the residue** in the finite graph. No decomposition into independently accessible rings is used. This is a finite marked-graph result, not a cross-prime gluing statement. The distinction between residue and lifted return uses the [clock versus cokernel atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/period-vs-cokernel/README.md).

## At a marked vertex on a fastest cycle: exact onset

Let q be the positive minimum of length/winding over positive-winding simple directed cycles; it exists by saturation and cycle decomposition. Choose a minimizing cycle of winding a and length c, so q=c/a, and mark any vertex v of this cycle. For a directed edge u→w, choose integer label representatives λ in [0,M−1], and put
```
g(u,w) = (λ(u) + step(u,w) − λ(w))/M.
```
A closed walk sums its g-values to the integer winding. Form the quotient graph on (vertex, winding mod a), with each physical edge a transition and with integer reduced edge cost a−c·g. Individual costs can be negative, but every quotient circuit projects to a closed physical walk and has nonnegative reduced cost. Indeed, decompose it into simple directed circuits: each has length at least q times its signed winding, trivially when the latter is nonpositive. A zero-reduced-cost nonempty circuit necessarily has positive winding.

For r mod a, let (D_r,S_r) be the lexicographically least (reduced cost, signed winding) from (v,0) to (v,r). Saturation lets a closed walk based at v realize every winding: connect any winding generator to v and back as needed. The lexicographic optimum has a simple representative: removing a repeated quotient vertex removes a circuit of positive reduced cost or of zero reduced cost and positive winding, improving the pair. Hence its physical length is at most Na−1, where N is the vertex count, and |S_r|≤(Na−1)/M. These remain finite shortest-path computations even though some edge costs are negative.

For the minimum length L_v(k) of a walk based at v and winding k≡r mod a,
```
L_v(k) >= (c k + D_r)/a, with equality iff k >= S_r.
```
The lower bound and necessity follow by mapping the entire physical walk to the quotient. For sufficiency append (k−S_r)/a copies of the chosen optimal cycle, based at v. The connector walks are already charged in D_r since every quotient transition uses a physical edge. Thus the rooted formula includes the exact onset, not merely an eventual upper bound.

## If the starting vertex is free

Call a vertex critical if it lies on some minimizing positive cycle. For each critical vertex v pick one such cycle; write a_v for its winding and compute that vertex's residue correction as above. Let W be the maximum absolute simple-cycle winding, and write q=c_0/a_0 using any one critical cycle, with positive integers c_0,a_0 not necessarily reduced. A walk avoiding all critical vertices decomposes into simple circuits none of which attain the slope. For each positively winding circuit of winding w≤W, length minus q times w is at least 1/a_0, and hence at least w/(a_0 W). The other circuits have nonnegative excess. Since positive windings sum to at least k, the excess of such a walk is at least k/(a_0 W).

Set B=max D_(v,r)/a_v over the finitely many critical choices and residues, and S=max S_(v,r). At k≥S and k>a_0 W B, a cheapest walk must visit a critical vertex. Rotate it to start there. Consequently the unrooted cost above this explicit cutoff is
```
q k + min_(v critical) D_(v, k mod a_v) / a_v.
```
It is eventually affine on the residues modulo lcm_v(a_v). This is a valid period, not necessarily minimal. The proof neither suppresses overlaps nor pays a fictitious bridge on support that already connects.

## Exact bridge test and quadratic rooted onset

Use a pure positive a-ring of length Ma and a positive (a−1)-ring of length M(a−1)+2, with one forward/backward pair supplying the two extra steps. Connect their anchors by t≥1 zero-step edges. Start at the first anchor. For targets k≡1 mod a, the signed count y of the second ring satisfies y≡−1 mod a. For y≥0 the excess over Mk is at least 2y+2t; if y<0, it is at least (2M(a−1)+2)|y|+2t. Additional negative first-ring traversals only increase excess. The least possible reduced excess is therefore 2(a−1)+2t, attained first at y=a−1 and zero first-ring winding, namely k=(a−1)². It persists on that residue when positive first rings can be added. Earlier targets are feasible by saturation but cannot attain that excess. The coefficient 2t is the exact two-way physical bridge cost; it would disappear from a ring-only residue computation.
