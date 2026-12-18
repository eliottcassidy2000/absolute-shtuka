# Precomputed integral split banks are graph colourings

The [rank-one named-support theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/26cc0d105e407c607964a40dc7e3e171200ea906/sources/witt-integral-named-support-prime-multicover.md) allows the supported integral combination to be recomputed after a lost name. If instead every split vector must be **precomputed and used unchanged**, there is a different exact resource. Already for one erased name, the minimum number of prepared witnesses can be the chromatic number of any graph. This concerns a stipulated common integral lattice, not existence of a frame for the original Lean source.

## Frozen witnesses versus recomputation

Let v_1,…,v_n be the named directions and S the top operator. A frozen witness is a single, fixed integral combination with primitive top image, using a chosen support J. It is available after an erasure only if **every name on which it depends is present**. We do not replace an erased summand by zero and hope the old combination stays primitive; that is a different model.

In the rank-one square-zero realization t(e_j)=a_j e_0, a support J admits such a witness iff gcd(a_j : j in J)=1. An erased set E is handled by a frozen witness with support J iff E is contained in the complement of J. Thus the precomputed-bank problem is exactly: cover every allowed erasure set by complements of admissible supports. For a single erased name, it is enough and necessary that the union of those complements cover all names.

## Any graph appears exactly

Take a finite simple graph G with a nonempty vertex set and at least one edge. Assign a distinct prime p_e to each edge. Use one name for each vertex v, and set
```
a_v = ∏_(edges e not incident to v) p_e .
```
On reduction modulo p_e, just the two endpoint columns are nonzero. All other primes see every column. Consequently J admits an integral witness precisely when J is a vertex cover of G; the complement of J is an independent set. A bank of frozen witnesses that tolerates any one erased name is therefore exactly a cover of the vertex set by independent sets. Such a cover can be disjointified by assigning each vertex to its first containing set, so the minimum bank size is exactly χ(G). Conversely each proper colour class has a vertex-cover complement, and Bézout produces an explicit unchanged witness on that support (possibly smaller).

After each single erasure, recomputation is always possible: an edge cannot lose both endpoints. But a precomputed bank may be arbitrarily large, by choosing a complete graph. For the smallest nontrivial example K3 the three coefficients can be 2,3,5. Every pair has gcd 1, no singleton does, and the three different pairs are needed as the three frozen witnesses. The graph-colouring bridge thus comes from the *precomputation constraint*, not from a coincidence among cardinalities.

For an arbitrary rank-one prime-incidence instance, replace edges by hyperedges consisting of the columns active at that prime. The complements are precisely the independent sets in this hypergraph. With up to f erased names, the exact bank problem is to cover *all f-subsets* by independent sets, whenever every such subset is independent. Independent-set covers and ordinary prime multicovers answer different operational questions. This does not establish absolute shtukas or a new result about which unit-distance graphs realize a particular chromatic number.