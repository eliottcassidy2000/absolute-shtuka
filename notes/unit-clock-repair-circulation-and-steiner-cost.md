# A shortest unit-winding walk pays an exact connectivity correction

In the [marked clock model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/02a310bf9ae65e05bbde5322dc894d24ccd97099/notes/marked-winding-saturation-versus-quadratic-repair-length.md), orient every available edge for bookkeeping. An integral circulation f is an integer net traversal count with zero divergence. Write C(f) for the minimum number of extra edges that connect its nonzero support, allowing intermediate vertices. Equivalently contract each component of the support to a marked terminal and take the size of a minimum Steiner tree connecting those terminals in the resulting graph.

The exact shortest physical repair length for winding +1 is
```
min_{f integral, divergence(f)=0, sum_e w_e f_e=M}
    [ sum_e |f_e| + 2 C(f) ].
```
The same statement holds with positive edge prices by replacing cardinalities with weighted sums.

For a walk, cancel its opposite traversals on each edge. The remaining oriented copies have multiplicities |f_e| and balance at every vertex. The original walk is connected; to connect the support components it used edges outside that support, each at least twice because their net flow is zero. These edges cost at least 2 C(f). Conversely choose a minimum connecting set, add one traversal in each direction along its edges, and keep the directed copies given by f. The resulting directed multigraph is connected on its nonisolated vertices and balanced, so an Euler tour realizes the stated cost. In particular circuits that cancel as rows may still be indispensable transport.

For a cactus graph the signed simple cycles form an integral circulation basis with disjoint edge supports. Hence the first cost is the sum of the absolute cycle multiplicities times their lengths; the connection term is the cost of connecting exactly the cycles that have nonzero multiplicity. The two-ring barbell is the instance where this second term is twice the bridge length. The formula also applies to overlapping cycles, where minimizing absolute multiplicities of the *net edges*, rather than charging every displayed cycle separately, allows cancellation before paying for connectivity.

This is an exact model of marked physical repairs. It neither bounds the height of arbitrary integral frames nor constructs a global shtuka.