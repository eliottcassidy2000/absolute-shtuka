# Exact height-one criterion for two-sided corank-one graph marks

The [one-sided compiler](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ecf1d64a9522bcac9601aaca55841889ada4995f/research/measured-distance-equality-and-all-prime-graph-marks.md) encodes ordinary coordinate-line comparisons by a graph. The [two-sided completion test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f333e86733db43d73676efd859285b91872ff2f3/research/two-sided-coordinate-marks-sign-and-completion-budget.md) shows that any genuine reduction with all primal and dual axes marked requires negative entries. In corank one there is an exact graph criterion for when height one is still possible with signs.

Let G be a graph on n marked coordinate axes. Demand that all axes and all named edge pairs keep their ranks and primitive spans mod every prime for both P and Pᵗ. A rank-(n−1) integer idempotent of height one exists **iff** there are subsets S,T of the vertices such that
```
|S|, |T| ≥ 2,     |S∩T|=1,
neither S nor T is contained in any edge of G.
```
In particular:
* for n≥5, every graph, including K_n, admits this corank-one height-one reduction;
* for n=4, exactly the graphs other than K₄ do;
* for n=3, exactly the graphs with at least two nonedges do;
* for n=2, none do (even with no edges, rank one is impossible in this two-sided all-prime model).

In the stated exceptional cases with n=3 or n=4, height two is exact at rank n−1.

## Proof by the kernel support

An integral corank-one projection is P=I−vℓ with v a primitive column, ℓ a primitive row, and ℓ(v)=1. Modulo every prime the kernels of P and Pᵗ are the lines through v and ℓᵗ respectively. A marked coordinate set W of size one or two retains its rank at p iff its coordinate subspace meets that kernel trivially. Equivalently at least one of the entries of the corresponding kernel vector outside W is a unit at p. Over all primes the exact test is that the entries outside W have gcd one. This is also precisely the condition for the projected coordinate set to have primitive span of the given rank.

Preserving both banks of axes forces both supports to have at least two elements. At height one, each nonzero entry v_i can be tested in an off-diagonal position against a nonzero ℓ_j with j≠i; hence |v_i|=1. Symmetrically every nonzero ℓ_i is ±1. The diagonal condition |1−v_iℓ_i|≤1 forces every common support product to be +1. Since their dot product equals one, the supports intersect exactly once. The gcd tests now reduce to the stated support exclusions.

Conversely, take v and ℓ to be the indicator column and row of S and T. Their pairing is one, and I−vℓ is an idempotent with entries in {−1,0,1}. Every named coordinate set misses a nonzero kernel entry on each side, so all unit tests hold. For n≥5 take two three-sets sharing one element. For n=4 there must be a two-set among S,T, and it must be a nonedge; any such nonedge can be paired with a three-set sharing one. For n=3 both must be two-sets, so require two distinct nonedges. The n=2 exclusion follows also from the [rank-one parity test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f333e86733db43d73676efd859285b91872ff2f3/research/two-sided-coordinate-marks-sign-and-completion-budget.md). For both n=3 and n=4, choose v=(1,1,1,0,…), ℓ=(1,1,−1,0,…); the pairing is one, both supports have size three, and height is two. This gives the exact exceptional upper bound.

The criterion concerns **corank one** on a fixed collection of independent coordinate marks. It does not claim that the least rank for a general two-sided graph equals the one-sided chromatic rank, nor does it address arbitrary lattice lines or global comparison heights.
