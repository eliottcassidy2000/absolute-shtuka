# Exact two-bit descent for a connected dominating domino register

The [affine rank gluing](https://github.com/eliottcassidy2000/math/blob/cb1ed70f8139b5fac1f7285b90c5b3a22ef739f8/research/split-witt-two-coordinate-domino-affine-rank-gluing.md) counts general two-coordinate lifts by branching on singleton parity. There is a whole regime where no branching is required.

Let D be a nonempty prescribed set of double fibers and S the singleton fibers. Assume all occupied base pairs avoid distance one, the distance-two graph on D is connected, and every singleton lies at distance two from at least one double. As usual a double holds two adjacent labels of the suffix square. Then a two-bit lift exists exactly under these tests:

1. The double graph is bipartite.
2. All double neighbors of each singleton have the same side of that bipartition. Name that side on the singleton.
3. On each side separately, the distance-two graph of its named singletons is bipartite.

If the tests pass, the exact number of named lifts is 4·2^c, where c is the number of components of the graph in test 3, with isolated singletons counted. In particular all singletons may be marked. The assumptions and tests use only the named projected graph and can be evaluated with ordinary bipartite searches.

## Proof

Adjacent doubles must use complementary dominoes, so a connected bipartite double graph gives exactly four choices, one for its first domino. Once chosen, each bipartition side uses a fixed domino. A singleton may not use a label present on any neighboring double; neighbors on both sides would use all four labels. Otherwise its permissible list is the opposite domino with two labels.

Two singleton lists from different sides are disjoint, hence their distance-two relation imposes nothing. Two lists from the same side coincide and their endpoints must choose different labels if at distance two. This is exactly an independent two-coloring on each component in test 3, with precisely two choices each. Choices for the four original dominoes produce different suffix assignments, and every lift must occur this way.

For the double-hub pentagon, test 3 rejects because its one list class contains an odd cycle. Deleting any one rim vertex makes that class a path, giving 4·2=8 lifts. This proof also allows any size of connected double set: an obstruction can consist of an odd cycle in one list class that is not geometrically attached to a single hub. A singleton adjacent to both bipartition sides instead gives a separate three-local conflict in test 2; merely checking two bipartite marginals cannot detect it.

This is a finite suffix comparison with a shared connected register, not a descent statement over arithmetic primes.
