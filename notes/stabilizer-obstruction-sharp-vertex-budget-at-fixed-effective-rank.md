# Sharp vertex budget for a minimal stabilizer obstruction at fixed effective rank

In the [complete binary edge-change model](https://github.com/eliottcassidy2000/math/blob/dcc33fdb5e4f7d4a5839c653d135e19aa4afb258/research/heraclitus_tournament_joint_switching_stabilizer_phase_obstruction_20261215.md), let an elementary abelian 2-group H act on k marked vertex orbits. An invariant switching class defines stabilizer characters χ_i on H_i, up to adding one character of H to all of them. An invariant representative exists iff the affine extension sets

    A_i = {χ in H*: χ|_(H_i)=χ_i}

have a common point. Conversely a family of characters agreeing on pairwise stabilizer intersections is realizable by an invariant switching class on the full edge board.

Suppose every proper subcollection of these k orbits has a common representative, but the full collection does not. Write r for the rank of the group **acting effectively on these k orbits alone**, i.e. dim H/∩H_i. Necessarily k≥3 and r≥k−1. Write r−k+1=ak+b with 0≤b<k. Then the sharp minimum number of vertices in these orbits is

    N_min(k,r) = 2^(k−2+a) (k+b).

In particular the minimum without prescribing r is k·2^(k−2); attaining it forces effective rank exactly k−1. At that minimum, the phase-extension sets are, up to affine equivalence, the k opposite faces of one affine (k−1)-simplex.

## Lower bound and rigidity

For each i choose x_i in all the other A_j. It cannot be in A_i. The k points are affinely independent: an affine dependence would express at least one x_i as an affine combination of the other witnesses, all belonging to the affine space A_i. Thus their common affine hull W has dimension k−1. Each A_i contains the opposite face spanned by the k−1 points other than x_i. Write dim A_i=k−2+δ_i with δ_i≥0.

The effective rank is the dimension of the span of the direction spaces H_i^⊥ of the A_i. The directions of W already lie in that span: each difference x_i−x_j belongs to some A_l direction space for l distinct from i,j. Modulo the directions of W, each A_i contributes at most δ_i dimensions because it already contains an opposite face. Consequently Σδ_i≥r−k+1. The size of orbit i is the index [H:H_i]=|A_i|=2^(k−2+δ_i). For a fixed total number of extra dimensions, the sum of these powers is minimized when the δ_i differ by at most one: moving one unit from u to v when u≥v+2 decreases 2^u+2^v. The smallest allowable total is r−k+1. This gives the formula. If all δ_i vanish, each A_i is exactly its opposite face and the effective rank is forced, proving the stated rigidity.

## Attainment at every rank

In a (k−1)-dimensional vector space U choose the k vertices of an affine simplex, for example zero and a basis. Let F_i be the opposite affine face. Form an ambient dual group
 
    H* = U ⊕ E_1 ⊕ ... ⊕ E_k
 
where exactly b of the E_i have dimension a+1 and the others dimension a. Use A_i=F_i+E_i. Each family missing one A_i contains the corresponding simplex vertex. Projecting to U shows there is no point common to all k. The direction spaces span the whole ambient group (they span U by the difference argument, and include each E_i), so the effective rank is r. Define H_i as the annihilator of the direction space of A_i and χ_i as the restriction of any point of A_i to H_i. Since each pair of A_i intersects, these phases agree on common stabilizers, so the marked complete edge-change construction realizes them. Orbit sizes attain the formula.

For three marked orbits the minimum is 6, 8, 10, 12, 16 at effective ranks 2,3,4,5,6 respectively. This refinement counts vertices of the actual incompatible orbit family, not unrelated orbits that could increase the effective rank of a larger board. It prices a finite simultaneous-stabilizer condition, not a reconstruction of the arithmetic return action.
