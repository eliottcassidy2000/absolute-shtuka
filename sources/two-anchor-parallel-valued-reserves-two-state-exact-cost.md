# A two-state exact determinant algorithm for parallel valued reserves

The [parallel-route example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e972cc008626324a4a9fcb5588ab2367acf2f51a/sources/two-anchor-valued-graphic-determinant-shortest-path-and-route-splitting.md) shows why shortest paths fail when routes have different valuations. For a parallel bank with edge coefficients exact powers p^j, not arbitrary unit multiples, there is still an exact two-state carry algorithm, even for arbitrary prime weights and missing rungs.

The residue problem is Σ_j p^j x_j≡A mod p^k with determinant cost ∏_j q_j^|x_j|. At each level retain the cheapest prime having that coefficient: combine any others at that same level onto it by the triangle inequality. If the smallest present power is p^v, reject unless p^v|A; otherwise divide the whole comparison and modulus by p^v and renumber. The trivial zero target costs 1.

## Virtual rung prices

Write Q_j for the retained prime at rung j, or infinity. Use effective integer prices
```
D_0 = Q_0,
D_j = min(Q_j, D_(j−1)^p).
```
A virtual signed unit at level j is implementable at cost D_j: either read its own route or implement it by p copies of a unit at level j−1. Thus every virtual solution maps to a physical solution costing no more (opposite contributions can cancel). Conversely the virtual minimum is no greater than the physical minimum because D_j≤Q_j. Hence minima agree exactly.

There exists an optimal virtual solution with |x_j|<p throughout. If |x_j|≥p, remove sign(x_j)·p there and add sign(x_j) at the next rung. The cost cannot increase because D_(j+1)≤D_j^p. Process from low to high; at the top level remove multiples of p freely because the equation is modular. This is why arbitrarily costly high routes do not require a large carry table.

## Two-state determinant recursion

Write a_j for the ordinary digits of A in [0,p^k). Start c_0=0. At each rung choose c_(j+1) in {0,1} and set
```
x_j = a_j + c_j − p c_(j+1).
```
Discard choices with |x_j|≥p. Keep the least accumulated integer product for each outgoing state after multiplying by D_j^|x_j|. Accept either final carry; it changes the sum by a multiple of p^k. These are all normalized solutions: if c_j∈{0,1}, then 0≤a_j+c_j≤p, so the admissible centered-range representatives force the next carry back into {0,1}. Backtracking and expanding virtual digits produces a physical optimum. The algorithm uses O(k) transitions; the exact products themselves may have very large bit length.

For instance in the coefficient pair (1,3), modulus 27, with route primes 31 and 37, demand 4 gives the product 31·37=1,147 by digits (1,1); the first route alone has 31^4=923,521. If the upper route instead costs more than 31³, a virtual upper unit uses the first route, and no such high-priced unit can improve the optimum. Neither an admissible path nor the smallest literal support is a substitute for this priced carry rule.

The construction is for the one-comparison parallel sector of the fixed-anchor model. General varying unit coefficients or multiple flow constraints are not covered.
