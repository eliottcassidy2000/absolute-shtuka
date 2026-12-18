# Tensor marks: correcting erased pairs is not correcting erased directions

This combines the [named integral support cost](https://github.com/eliottcassidy2000/absolute-shtuka/blob/26cc0d105e407c607964a40dc7e3e171200ea906/sources/witt-integral-named-support-prime-multicover.md) with the [integral top-operator tensor criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/910f2aa29f35630f5202105d2040ecea42450445/sources/witt-socle-integral-saturation-smith-and-tensor.md). A selected pair may disappear by itself, or a whole named direction may disappear in one factor. The two fault models have different exact combinatorics.

## Exact primewise certificate

For each factor s=1,…,k use the fixed dual-number algebra and a finite free module with a rank-one top row:
```
t_s(e_(s,0))=0;  t_s(e_(s,i))=a_(s,i)e_(s,0).
```
All a_(s,i) are nonzero integers; the labels are named basis vectors. In the tensor module the top row at named tuple i=(i_1,…,i_k) is the product of those k integers, times the one target basis vector. Let E be the selected tuple bank. For each prime p let H_p be the k-partite hypergraph of selected tuples for which **all** k named entries are nonzero mod p.

A supported recomputed integral generator exists after any f faults exactly under these respective conditions:
* **Tuple erasures:** every H_p has at least f+1 edges.
* **Direction erasures:** every H_p has vertex-cover number at least f+1. A direction is a shore-labelled input name; deleting it removes every selected tuple using that name. For two shores the equivalent condition is a matching of size f+1 in each H_p.

Indeed there is a split regular copy exactly when the surviving scalar products have gcd one. For a fixed p, the only way to lose its unit supply is to delete every eligible tuple. Deleting individual tuples costs their number; deleting directions costs the size of a minimum hitting vertex set. The universal quantifiers over primes and fault patterns commute. Taking Bézout coefficients in the surviving bank supplies the integral vector, and the primitive top image splits off the regular summand in the fixed truncated algebra. This imposes no requirement that the coefficients remain unchanged after faults.

Every finite family of eligibility rectangles can be realized with no uncontrolled bad primes: assign it distinct primes and put the product of the primes forbidding a name into the named entry. This is also a direct reduction from a finite primewise rectangle problem, rather than a statement that each chart can select an unrelated pivot.

## Exact gap between a correlated and a Cartesian bank

Take the same rank-one row in each of k labelled factors, and let τ_f be the least number of names supporting a split after any f direction removals in that row. Equivalently a selected set must contain at least f+1 eligible names at every prime.

Then the minimum number of tensor tuples surviving any f **total direction erasures across the shores** is exactly τ_f. Project a successful tuple bank onto one shore. At each prime that projection must include at least f+1 eligible names, or their removal kills all eligible tuples. Its size is at most the number of tuples, proving the lower bound. For the upper bound take an optimal one-row set, and only its synchronized diagonals (i,i,…,i). One erased direction kills at most one diagonal. At every prime enough diagonals survive. The same diagonal construction works for tuple erasures, but the equality claim here is specifically for direction erasures.

If the menu must instead be **a full Cartesian product of selected name sets**, the exact minimum size is τ_f^k. Each factor must itself be an f-robust cover, since all f removals can be spent in that shore. Conversely choose an optimal f-robust set independently on each shore. Any allowed fault leaves a nonempty eligible set on each, hence an eligible product tuple. For example the repeated row (2,3,5), with one erased direction and two factors, requires precisely three diagonal tuples instead of nine Cartesian tuples: the diagonal top entries are (4,9,25), and every surviving pair has gcd one. This counts named tensor directions, not the number of free rank-one summands.

Without any faults, if instead one insists that the **witness vector itself is pure**, each factor must have integral top coefficient ±1. The support of a nonzero pure tensor in these named coordinate bases is Cartesian, so the minimum starting support is τ_0^k. For general sums the optimum is τ_0. The arbitrary-fault Cartesian-menu statement above does not assert an optimum for storage that is non-Cartesian but dynamically demands a pure surviving witness.

## The three-shore matching test fails

Use two unit entries on each of three shores and retain the four even-parity names
```
000, 011, 101, 110.
```
Any chosen direction meets two edges, never all four, and the two directions on any one shore meet all four. So the vertex-cover number is two. But any two edges share a direction, so the matching number is one. The bank withstands one direction erasure without containing two disjoint complete certificates. This is the first new issue beyond the bipartite matching criterion; it is the four marked even corners of a binary cube, not a determinant-count heuristic.

## Source check and scope

The pinned [Project 13 declarations](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M62172.lean#L56-L108) were read. In v343950, the coefficient algebra is the commutative subalgebra generated by the operators over the fixed field K; w160280 gives the named finite operator realization; w482457 gives a characteristic-p power step only after the indicated depth constraint. They do not identify a single integral named basis or its tensor products across different primes. The replay therefore uses explicitly supplied integral modules and tests the obstruction a candidate lattice must avoid. It does not identify the actual Lean frame or prove absolute shtuka descent.
