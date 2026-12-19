# The smallest incompatible independent-depth bank on two rows

The [binary two-by-two obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0729a765f5d0bb3284a46efa71124b361c9ebf02/research/euler-masked-pullback-row-column-floor-single-depth-obstruction.md) uses four singleton prescriptions and one determinant prescription. On a full zero-floor 2-by-n board with residue field F_q, this extends to an exact size and rigidity theorem for incompatible independent row/column depth requests.

If n<q, every bank is compatible. If n≥q, the least possible number of incompatible requests is

    2q + binom(q,2) = q(q+3)/2.

For requests that individually name one winning minor, equality forces exactly q columns, both entry units demanded in each, and every named pair determinant demanded. All other columns are unused. In particular the first binary obstruction really takes five requests, no matter how many columns are available. For q=3 it takes nine.

## From depth requests to projective list coloring

For each request choose one row/column support that attains the floor optimum. A unit minor on this support certifies the request; an empty winning support imposes no constraint. Conversely a chosen singleton or pair can be made the unique winning support by assigning its rows reward one, its columns charge zero, and making the other column charges larger than two, as in the source.

A named pair determinant requires the two columns to be nonzero and have different directions in P¹(F_q), the q+1 possible slopes. A named entry unit forbids the one axis on which that entry vanishes. Choosing a nonzero representative of each slope realizes any feasible coloring, even on unconstrained columns: allowing a zero column gives no advantage since a column with a nonzero requirement could not be zero. Thus the pair requests are graph edges; each unit demand deletes one of the two distinguished axis colors from its vertex list. A vertex with u demanded units has q+1−u available colors. Repeated requests for the same minor add no constraints.

## Minimum incompatible graph

Take a vertex-minimal uncolorable induced subgraph. Every vertex has degree at least its list size, or a coloring after deleting it would extend. Since the lists each have at least q−1 colors, the core has v≥q vertices. Let U be its number of demanded units, and E its edges. The degree sum gives

    E+U ≥ v(q+1)/2 + U/2.

If v=q, every vertex necessarily has degree q−1 and two demanded units; this is the asserted rigid core and costs q(q+3)/2. If v=q+1, every vertex has at least one demanded unit since its degree is at most q, so the cost is at least (q+1)(q+2)/2, one more than the minimum. If v≥q+2 the same larger lower bound follows directly from the degree sum. The rigid q-column core attains the minimum because all its vertices have the same q−1 available colors. Any bank on n<q columns can choose distinct non-axis slopes, which works for every request.

This also proves the lower bound for arbitrary prescriptions with tied winning minors: choose *one* winning minor arbitrarily from each. If the bank were incompatible, every such selection would be infeasible; fewer than q(q+3)/2 selected requests cannot be infeasible. The explicit unique-minor prescriptions give the matching upper bound.

## Exact replay

Exhaustive binary and ternary list-coloring checks enumerated every unary mask and pair graph for (q,n)=(2,2),(2,3),(3,3),(3,4): respectively 32, 512, 512 and 16,384 banks. The minimum obstruction counts were 1,3,1,4, exactly the choices of the q labeled columns. This is a finite marked deadline-board result, not a Frobenius gluing claim.
