# Mixed-depth selector precision on gain graphs

This extends [Heraclitus's circuit and maximum-cut result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8748e4c91adc7071b2712a807074b5492cdc0dbf/research/heraclitus-project11-selector-overlap-circuit-budget.md) from one constant binary mark to arbitrary edge marks in a cyclic DVR quotient. It is a theorem of the selector model. The source's inverse field transport does not establish this integral frame for its own objects.

Let O be a DVR with uniformizer π and T=O/π^a. For an oriented edge e=u→v write x_e=e_v−e_u and attach b_e∈T. The free part is the zero-sum vertex lattice on each connected component. Use nonnegative edge prices w_e per extra digit. Put h_e=a−s_e for a read with s_e∈{0,…,a}, and define ν(0)=a, ν(t)=min(a,vπ(t)) otherwise.

**Exact theorem.** A precision assignment is clean iff there is one potential f:V→T such that
```
f(v)−f(u) ≡ b_e (mod π^h_e) on every edge.
```
Its minimum total extra-digit cost is therefore
```
min_f Σ_e w_e [a−ν(f(v)−f(u)−b_e)].
```
For two equal-price parallel copies per original edge, multiply this optimum by two. In the binary constant-mark case a=1, b_e=1 this is exactly the weighted cut-complement formula.

**Proof.** A free circuit is a simple cycle (also allow two-edge parallel cycles), with oriented coefficients ±1, so the circuit condition is precisely that every cycle sum of labels vanish modulo π raised to the minimum h_e on the cycle. Necessity also follows by telescoping a potential. For sufficiency, run Kruskal in decreasing h_e to obtain a spanning forest, and integrate the labels *exactly in T* along its tree edges. For any nontree edge, every edge of the forest path has height at least that of the nontree edge by the greedy choice. The circuit congruence on the fundamental cycle therefore gives the desired congruence at that edge's full demanded height. Edges with h_e=0 impose nothing. This proves the common-potential assertion, including ties in the greedy order. It also shows an optimum is attained by a potential obtained from exact labels of some spanning forest, since starting from an optimal bank the forest construction preserves every demanded height.

For a given potential the smallest permissible s_e is a−ν of the discrepancy, proving the cost. For copies the same potential permits exactly the same height on both edges. The construction comes from saturated selectors whenever incidence columns together with labels surject onto F⊕T: make a free module on two copies of every edge, map by the stated columns, take its kernel and the coordinate kernels inside it. Each coordinate projection is onto by the parallel difference. A cycle with unit signed label sum guarantees surjectivity (the free incidence columns already span F).

## Strict failure of optimizing precision layers independently

Use T=Z/4 on K4, with vertex order 0,1,2,3 and edges oriented upwards:
```
edges    01 02 03 12 13 23
labels    1  3  1  1  1  2
weights   4  3  3  3  2  3
```
The 012 signed cycle sum is −1, so this gives the actual saturated construction above. Equivalently, the potential cost is the sum over j=1,2 of weight failing mod 2^j. The best matched weight mod 2 is 14; mod 4 it is 13; no common potential matches total weight 27 over both layers. The common optimum is 26, attained by f=(0,1,3,1). Since total edge weight is 18, optimizing the layers independently predicts cost 9 per original set, while the exact cost is 10 (20 with duplicates). Taking disjoint copies scales this additive gap, without changing the two-level coefficient ring.

Tiny replay (enumerates every potential after fixing f(0)=0):
```python
from itertools import product
E=[(0,1),(0,2),(0,3),(1,2),(1,3),(2,3)]
B=[1,3,1,1,1,2]
W=[4,3,3,3,2,3]
rows=[]
for tail in product(range(4), repeat=3):
    f=(0,)+tail
    score=tuple(sum(w for (u,v),b,w in zip(E,B,W)
                    if (f[v]-f[u]-b)%m==0) for m in (2,4))
    rows.append(score)
assert (max(p for p,q in rows), max(q for p,q in rows),
        max(p+q for p,q in rows)) == (14,13,26)
```

This is a graph realization of the [coherence-versus-cost card A06](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md): clean mixed layers glue to a common potential, but separately optimal layers need not. Neither the model nor its certificate asserts integral descent in Project 11.
