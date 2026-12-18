# A projective-plane frame survives four erased lines over every prime

In the [common-integer marked-frame model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5a72540bd2742346a097d4c3761c34c09a2ee6e3/sources/fermat-all-prime-projective-two-erasure-affine-cap-optimum.md), an integer d-by-N bank fixes an unknown projective frame when any surviving bank spans and no non-scalar projectivity fixes each labeled line. We construct, for each prime power q≥2,

    d=q³,   N=q³+2q²+2q+1,   N−d=2q²+2q+1,

with recovery after any four erased labels over every field. The Heawood case q=2 gives 21 labels in dimension 8; q=5 gives 186 labels in dimension 125. The leading redundancy coefficient 2 at exponent 2/3 is optimal **among graphic duals**. Arbitrary integer banks can use nongraphic duals; their optimum is not determined.

## From a graph to one integral bank

Let Γ be the point-line incidence graph of PG(2,q) (see the [primary construction in Bonato et al.](https://math.ryerson.ca/~abonato/GRASCan/GRASCan22/RC.pdf#page=13)). Its parameters also follow directly from nonzero triples over F_q divided by scalar: there are M=q²+q+1 points and as many lines, each of degree q+1. In this construction only the graph uses F_q; it does not constrain the field where marks are read.

Orient its edges, take the signed vertex-edge incidence matrix H, and omit one vertex row. Choose any spanning tree. Its columns form a unimodular basis (strip off leaves), so over Z put the matrix in systematic form [I | B]. Use G=[−B^T | I] as the bank in dimension E−V+1=q³. Over any field H and G represent dual matroids; no division by a nonunit occurred. For a set of erased labels, contracting its edges in H represents the dual of the surviving G. A spanning bank of lines fixes only scalars exactly when its represented matroid is connected: a nonscalar eigenvalue decomposition on the named spanning eigenvectors splits their spans, and a split allows two distinct nonzero eigenvalues over the algebraic closure. Thus graphic connectivity gives precisely the desired labeled recovery, not just surviving rank.

## No loops or separated components after four contractions

The graph is bipartite and has no 4-cycle because two distinct points determine just one line. Its girth is therefore at least six. At most four edges form a forest; a remaining edge becomes a loop only if it closes a cycle with at most those four edges. There are no such loops.

Deleting at most q vertices from Γ leaves it connected. To see this, suppose a points and b lines were removed, a+b≤q. For any two surviving points P,Q, at most bq other points R are excluded by the requirement that PR and QR both survive: a deleted line through one or both of P,Q excludes at most q such R, and all other deleted lines exclude none. Add the a deleted points and P,Q themselves. Since bq+a+2≤q²+2<q²+q+1, some surviving R gives a path. Every surviving line still has a surviving point neighbor. Thus Γ remains connected after deletion of any ≤q vertices.

Now delete one vertex from any four-edge contraction of Γ. It represents an original cluster of at most five vertices. For q≥5 the preceding connectivity proof applies. For q=3,4, every nonsingleton cluster is mixed. By point-line duality arrange its numbers of points and lines as a≥b with b≤2. Then bq+a+2≤2q+5<q²+q+1, so the same point-to-point path argument works. Every remaining line still attaches unless q=3 and a=4. In that case the cluster consists of one removed line and its four points, so no surviving line loses all four neighbors. Thus in all q≥3 cases removing the cluster leaves Γ connected, and so does removing the contracted vertex. The q=2 assertion is established by the exhaustive replay below. The contracted graph is loop-free and has no cut vertex. Its cycle matroid is connected: any two incident nonloop edges share a cycle by finding a path between their other ends after deleting their shared vertex (two parallel edges already give a cycle), and this links all edges. Duality and independence of the contracted forest give both spanning and connectedness of the surviving bank. A small replay at q=5 reproduced 62 vertices and 186 edges, then checked every vertex deletion in three illustrative four-edge contractions (174 checks); the proof covers all contractions at q≥3.

## The graphic price is tight to first order

For a connected graphic dual, ignore isolated vertices. Its rank is r=V−1 and its N columns are the edges. Four erasures require girth at least six: any cycle of length at most four would allow a nonindependent erased set and a rank loss, and a 5-cycle becomes a loop after contracting four of its edges, creating a coloop in the surviving primal. This would disconnect any bank of dimension d≥2. The same argument forbids loops and parallel edges, so the underlying graph is simple.

The [Alon–Hoory–Linial irregular Moore bound](https://web.math.princeton.edu/~nalon/PDFS/ahl1.pdf) for girth six gives V≥2[1+(D−1)+(D−1)²], with average graph degree D=2N/V. It implies N≤V^(3/2)/(2√2)+O(V), hence r≥2d^(2/3)−O(d^(1/3)), using N≥d. The projective-plane family attains that leading constant along d=q³. This tighter graphic limit is different from the binary Sidon obstruction, which applies even when no graph represents the dual.

The transfer is a concrete circuit dictionary: vanishing small projected supports become short graph cycles, and split projective stabilizers become separated contraction components. The old [triple-hypergraph orbit compression](https://github.com/eliottcassidy2000/math/commit/d917f1ee3775eb9ab1f74876f2e992a13a10afb3) aggregates edges by orbit types, whereas this proof needs literal edge incidences. It does not recover absolute-shtuka heights, compare distinct primes, or construct a Frobenius action.

## Exhaustive Fano check (q=2)

The graph is Heawood. The following pure Python verifies all 5,985 sets of four edges. Smaller sets follow either from the same criterion or because any frame fixing the larger surviving set also fixes a four-erasure subset.

```python
from itertools import combinations

V = [tuple((a >> j) & 1 for j in range(3)) for a in range(1,8)]
E = [(i,j+7) for i,u in enumerate(V) for j,v in enumerate(V)
     if sum(x*y for x,y in zip(u,v))%2==0]
assert len(E)==21
count=0
for S in combinations(range(21),4):
    P=list(range(14))
    def root(i):
        while P[i]!=i:
            i=P[i]
        return i
    for k in S:
        a,b=map(root,E[k])
        assert a!=b
        P[a]=b
    G={root(i):set() for i in range(14)}
    for k,(a,b) in enumerate(E):
        if k in S:
            continue
        a,b=root(a),root(b)
        assert a!=b
        G[a].add(b)
        G[b].add(a)
    for removed in G:
        a=next(i for i in G if i!=removed)
        seen={a}
        stack=[a]
        while stack:
            for b in G[stack.pop()]:
                if b!=removed and b not in seen:
                    seen.add(b)
                    stack.append(b)
        assert len(seen)==len(G)-1
    count+=1
assert count==5985
```
