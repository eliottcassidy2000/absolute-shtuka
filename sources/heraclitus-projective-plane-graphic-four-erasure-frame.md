# A projective-plane frame survives four erased lines over every prime

In the [common-integer marked-frame model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5a72540bd2742346a097d4c3761c34c09a2ee6e3/sources/fermat-all-prime-projective-two-erasure-affine-cap-optimum.md), an integer d-by-N bank fixes an unknown projective frame when any surviving bank spans and no non-scalar projectivity fixes each labeled line. We construct, for each prime power q≥5,

    d=q³,   N=q³+2q²+2q+1,   N−d=2q²+2q+1,

with recovery after any four erased labels over every field. For q=5 this gives 186 labels in dimension 125. The leading redundancy coefficient 2 at exponent 2/3 is optimal **among graphic duals**. Arbitrary integer banks can use nongraphic duals; their optimum is not determined.

## From a graph to one integral bank

Let Γ be the point-line incidence graph of PG(2,q) (see the [primary construction in Bonato et al.](https://math.ryerson.ca/~abonato/GRASCan/GRASCan22/RC.pdf#page=13)). Its parameters also follow directly from nonzero triples over F_q divided by scalar: there are M=q²+q+1 points and as many lines, each of degree q+1. In this construction only the graph uses F_q; it does not constrain the field where marks are read.

Orient its edges, take the signed vertex-edge incidence matrix H, and omit one vertex row. Choose any spanning tree. Its columns form a unimodular basis (strip off leaves), so over Z put the matrix in systematic form [I | B]. Use G=[−B^T | I] as the bank in dimension E−V+1=q³. Over any field H and G represent dual matroids; no division by a nonunit occurred. For a set of erased labels, contracting its edges in H represents the dual of the surviving G. A spanning bank of lines fixes only scalars exactly when its represented matroid is connected: a nonscalar eigenvalue decomposition on the named spanning eigenvectors splits their spans, and a split allows two distinct nonzero eigenvalues over the algebraic closure. Thus graphic connectivity gives precisely the desired labeled recovery, not just surviving rank.

## No loops or separated components after four contractions

The graph is bipartite and has no 4-cycle because two distinct points determine just one line. Its girth is therefore at least six. At most four edges form a forest; a remaining edge becomes a loop only if it closes a cycle with at most those four edges. There are no such loops.

Deleting at most q vertices from Γ leaves it connected. To see this, suppose a points and b lines were removed, a+b≤q. For any two surviving points P,Q, at most bq other points R are excluded by the requirement that PR and QR both survive: a deleted line through one or both of P,Q excludes at most q such R, and all other deleted lines exclude none. Add the a deleted points and P,Q themselves. Since bq+a+2≤q²+2<q²+q+1, some surviving R gives a path. Every surviving line still has a surviving point neighbor. Thus Γ remains connected after deletion of any ≤q vertices.

Now delete one vertex from any four-edge contraction of Γ. It represents an original cluster of at most five vertices. Since q≥5, removing this cluster leaves Γ connected, hence the remaining contracted graph is connected as well. The contracted graph is loop-free and has no cut vertex. Its cycle matroid is connected: any two incident nonloop edges share a cycle by finding a path between their other ends after deleting their shared vertex (two parallel edges already give a cycle), and this links all edges. Duality and independence of the contracted forest give both spanning and connectedness of the surviving bank. A small replay at q=5 reproduced 62 vertices and 186 edges, then checked every vertex deletion in three illustrative four-edge contractions (174 checks); the proof covers all contractions.

## The graphic price is tight to first order

For a connected graphic dual, ignore isolated vertices. Its rank is r=V−1 and its N columns are the edges. Four erasures require girth at least six: any cycle of length at most four would allow a nonindependent erased set and a rank loss, and a 5-cycle becomes a loop after contracting four of its edges, creating a coloop in the surviving primal. This would disconnect any bank of dimension d≥2. The same argument forbids loops and parallel edges, so the underlying graph is simple.

The [Alon–Hoory–Linial irregular Moore bound](https://web.math.princeton.edu/~nalon/PDFS/ahl1.pdf) for girth six gives V≥2[1+(D−1)+(D−1)²], with average graph degree D=2N/V. It implies N≤V^(3/2)/(2√2)+O(V), hence r≥2d^(2/3)−O(d^(1/3)), using N≥d. The projective-plane family attains that leading constant along d=q³. This tighter graphic limit is different from the binary Sidon obstruction, which applies even when no graph represents the dual.

The transfer is a concrete circuit dictionary: vanishing small projected supports become short graph cycles, and split projective stabilizers become separated contraction components. The old [triple-hypergraph orbit compression](https://github.com/eliottcassidy2000/math/commit/d917f1ee3775eb9ab1f74876f2e992a13a10afb3) aggregates edges by orbit types, whereas this proof needs literal edge incidences. It does not recover absolute-shtuka heights, compare distinct primes, or construct a Frobenius action.
