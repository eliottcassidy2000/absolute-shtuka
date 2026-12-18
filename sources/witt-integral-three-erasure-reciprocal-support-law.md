# Reciprocal support forced by integral deletion signs

The [Paley integral lift](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1ac091359540be57489bb343df997187b6923308/sources/riemann-witt-mod-two-precommitted-erasure-cyclic-trace-construction.md#an-integral-rank-four-lift-two-erasures-are-sharp-over-%E2%84%A4-as-well) and the [odd-prime sign obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4754da6af41c40270216d1afd5fb29718ad974fd/sources/witt-odd-trace-finite-prime-gluing-and-integral-sign-obstruction.md) distinguish a binary directed graph from an integral deletion test. The integral graph has exact additional local laws. They give filters for, but not a construction of, the sought rank-eight three-erasure bank.

Let P be an integral idempotent of rank r, and Q=I−P. The fixed coefficient bank survives deletions J when det(Q[J,J]) is ±1. Assume all singletons and pairs pass. Let d_i=Q_ii∈{+1,−1}; there are m=r/2 negative names by the trace. Normalize rows by U=diag(d)Q, so U_ii=1. Put an undirected reciprocal edge ij when both off-diagonal entries are nonzero. Then
```
U_ij U_ji = 2 · 1_{ij reciprocal},       U diag(d) U = U.
```
The first identity follows from the two-deletion determinant; the second is idempotence. Taking its diagonal shows the sum of the neighbor signs of a plus vertex is zero, and of a minus vertex is one.

If h is the number of -- edges, the ++, +− and -- edge counts are respectively
```
h + m/2,    2h + m,    h.
```
Indeed sum the diagonal equations over the plus and minus vertices separately. In particular r is divisible by four, and the number of reciprocal edges is exactly 3r/4+4h. In the minimum reciprocal case h=0, the minus names are leaves of the plus graph, with as many leaves at each plus vertex as its degree within the plus graph.

## Three deletion signs force missing chords

Now assume every triple deletion also passes. If a triple has e reciprocal edges and C,D are its two directed cyclic products of entries of U, the triple determinant is 1−2e+C+D. Moreover CD is 8 for e=3 and zero otherwise. Therefore:

| Reciprocal edges e | Permitted cycle products, unordered |
|---:|---|
| 0 | (0,0) or (−2,0) |
| 1 | (0,0) or (2,0) |
| 2 | (2,0) or (4,0) |
| 3 | (2,4) |

This is an exact local filter in the normalized integer chart. In particular **every induced reciprocal path of length two must close in exactly one directed orientation**, with a positive cycle product. A reciprocal triangle has opposite product valuations, one and two at the prime 2. The mod-2 adjacency alone does not see either rule, since the nonzero cyclic products in the table are all even.

## A support floor for a three-erasure lift

Count off-diagonal nonzero entries (a reciprocal edge counts twice). There are at least **2r+6h**. The reciprocal part gives 3m+8h entries. At least m−2h minus vertices have no minus neighbor. Each such vertex z has exactly one plus neighbor u, and u has at least one plus neighbor w. The pair z,w is not reciprocal, but the path z,u,w forces an oriented chord by the table. Different z give distinct forced entries. Even when m−2h is negative the resulting lower bound is valid, being weaker than the reciprocal count itself.

When h=0 this improves to **9r/4**. Let H be the graph on the plus vertices incident to reciprocal edges. It has e=m/2 edges; let k be its number of components and c_u its degrees. In addition to reciprocal entries, the triples force at least
`sum c_u² + sum binom(c_u,2) = m + 3 sum binom(c_u,2)`
distinct nonreciprocal entries. The two types come from a leaf at u paired with a plus neighbor of u, and from two leaves at u, respectively. The sum of the binomial coefficients is at least e−k: adjacent edge pairs form the connected line graph of each component. These forced entries are internal to the components augmented by their minus leaves.

Each such augmented component needs at least one incoming and one outgoing cross entry. Otherwise its principal block would be idempotent (the two-step term through the outside would vanish). Its trace, however, is v−2e_C≤0 for a common plus component with v vertices and e_C edges; the block is nonzero, so it cannot be an idempotent of nonpositive trace. At least k extra off-diagonal entries are needed, since each cross entry can meet at most two of the augmented components. Thus the total is at least 4m+3(e−k)+k≥4m+e=9r/4.

At rank eight the two cases together require **at least 18 off-diagonal nonzero entries**; any -- edge raises the bound to at least 22. These are necessary tests only, not sufficient conditions for an integral rank-eight lift. Like the [finite-prime trace gluing](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4754da6af41c40270216d1afd5fb29718ad974fd/sources/witt-odd-trace-finite-prime-gluing-and-integral-sign-obstruction.md), this is a stipulated fixed frame, not one extracted from Lean.
