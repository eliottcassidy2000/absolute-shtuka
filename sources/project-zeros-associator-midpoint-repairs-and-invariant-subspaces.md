# Project Zeros: all optimal associator repairs, and the first four-view obstruction

Start from [Heraclitus's three-subspace associator](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7533f81301a7aa60cc46d5f56a6efe449182c9bf/sources/heraclitus-project-zeros-exact-three-subspace-associator.md). Its three middle steps have common pairwise intersection B, a common pairwise span H, and relative dimension δ. Modulo B one may identify H/B with K⊕K, dim K=δ, where the three steps are the horizontal, the vertical, and the diagonal. The two outer filtration steps are held fixed. In this model the original squared filtration reading is the subspace distance
```
dist(X,Y)=dim X+dim Y−2 dim(X∩Y).
```

## Three views: every minimax repair

The least worst-case squared distance to a single middle step is exactly δ. Every minimizer is the preimage, inside H, of
```
D⊕D ⊂ K⊕K, for an arbitrary subspace D⊂K.
```
The two comparable repairs B and H are the extremes D=0,K. Thus the optimal step ranks are exactly dim B+2j for 0≤j≤δ. In particular, preserving the original middle rank dim B+δ is possible **iff δ is even**. For odd δ, the sharp rank-preserving error is δ+1.

Proof: the triangle inequality with any pair of original middles forces worst cost at least δ. If a repair R attains it, equality holds on every triangle through R and a pair X,Y. More explicitly,
```
dist(X,R)+dist(R,Y)−dist(X,Y)
 =2[dim R−dim((R∩X)+(R∩Y))]
  +2[dim(X∩Y)−dim(R∩X∩Y)].
```
Thus B⊂R⊂H and R is the sum of its intersections with either pair. After quotienting by B, let m=dim R. Each of the three intersections has dimension at least m/2; any two sum directly, so all have dimension exactly m/2. Horizontal and vertical decomposition gives R=D₁⊕D₂. Its diagonal intersection has dimension dim(D₁∩D₂)=m/2, forcing D₁=D₂. Conversely D⊕D gives distance δ to each. If δ is odd and ranks must match, squared distance is even, giving the lower bound δ+1. On a (δ−1)-dimensional subspace take the optimal same-rank center, and on the remaining coordinate plane take the horizontal line. Its worst extra cost is two, proving attainment.

## Four or more views: a common invariant subspace replaces just parity

Keep horizontal, vertical and diagonal, and add graphs Γ(T_j) of endomorphisms T_j of K. If the T_j, T_j−I, and pairwise T_j−T_i are invertible, all the given middle steps still have identical pairwise distance 2δ. Yet the radius-δ centers are exactly D⊕D with **T_j(D)=D for each j**. In fact the intersection with Γ(T_j) has dimension dim{v in D:T_jv in D}; it reaches dim D exactly when the named transport preserves D. So rank-preserving optimal repair requires a common invariant subspace of dimension δ/2, not merely even δ.

The smallest explicit even example is K=Q² and T=[[0,2],[1,0]], with characteristic polynomial x²−2. The four middle steps have identical ranks and identical pairwise distances four. The unrestricted minimax cost is two, but **every rank-two** common repair costs at least four. Irreducibility excludes an invariant rational line, and four is an upper bound on distances between any two two-dimensional subspaces. Over Q(√2), such an eigenline exists and the rank-preserving cost drops to two. This measures a genuine descent obstruction while keeping every pairwise dimension intact.

This adds a sharp repair classification to the local associator calculation. It does not alter the distributivity hypothesis of the pinned Lean theorem. Related exact models: [three-chart coupling gap](./project-zeros-circle-transport-and-three-chart-obstruction.md), [golden scalar versus integral matrix](https://github.com/eliottcassidy2000/math/blob/main/research/absolute-shtuka-frobenius-carry-marked-restriction-heights.md), and [pentagon versus global period](https://github.com/eliottcassidy2000/math/blob/main/research/nemenyi-mac-lane-global-pressure-monodromy.md). Here the information to keep is the operator on the common defect space, not a number extracted separately from each overlap.
