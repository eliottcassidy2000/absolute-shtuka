# A smallest basis index of two already forces the full joint cancellation cost

The [joint winding exponent result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1f7d5f7c2f093c220a9d64ac20334cdd6a3b8c42/notes/joint-winding-basis-versus-saturation-sharp-exponents.md) separates named unimodular rows from mere saturation. Here is a sharper threshold: the full saturation exponent already occurs when the **smallest positive index of any independent named-row bank is exactly two**. No large-index subset or connector is needed. Moreover only one extra ring beyond the number of clocks is necessary.

Fix d≥2 and an odd b≥3. In the d-dimensional winding space use the following d+1 ring windings:

    w_i = e_i + b e_(i+1)  (1≤i<d),
    w_d = 2 e_d,
    w_* = b e_1.

Give every ring length Mb, sharing one root and otherwise disjoint. These are legal signed-step rings: perform simultaneous positive steps in named coordinates as needed, padding with zero steps. Thus N=(d+1)Mb−d. Tree elimination identifies the integral index of any full-rank named row set with the absolute determinant of its d cycle windings. In a bouquet, a full-rank named row set projects to a connected spanning graph and keeps exactly d complete rings. If it is not connected it cannot have full incidence rank. Thus all possible row-bank indices are exactly the nonzero d-column minors of this winding matrix.

The first d columns form a lower bidiagonal matrix A of determinant two. To compute its minors after one replacement, solve

    A⁻¹w_* = (b, −b², b³, …, (−1)^(d−2)b^(d−1), (−1)^(d−1)b^d/2).

Replacing column i<d gives determinant of magnitude 2b^i, and replacing column d gives b^d. Their gcd with 2 is one, so the rows saturate, but the smallest positive index of a named bank is precisely **2**.

## Exact length on this board

Let z be the signed traversal count of the last ring. A repair of e₁ has

    A u = (1−bz)e₁.

The first d−1 signed counts are u_i=(−b)^(i−1)(1−bz); the last is u_d=(−b)^(d−1)(1−bz)/2. Thus z is odd. All rings have the same length, and both |z| and |1−bz| are minimized simultaneously at z=1. Every closed walk pays at least the sum of absolute signed traversal counts times Mb, and traversing the rings in order from their shared root attains it. The exact optimum is therefore

    Mb [1 + (b−1)(Σ_(i=0)^(d−2) b^i + b^(d−1)/2)].

This is Θ_d(M b^(d+1)) = Θ_d(N(N/M)^d), the full saturation exponent. In particular even a bounded index of two does not give the cheaper exponent for a named basis.

If a named unimodular bank exists, its d winding columns after tree elimination have inverse entries bounded by (d−1)-dimensional cofactors. This gives the upper bound O_d(N(N/M)^(d−1)), and it is attained by using w_i=e_i+b e_(i+1) for i<d, w_d=e_d, again with **all d rings of length Mb**. The forced counts are 1,−b,…,(−b)^(d−1). Padding the last ring matters: it is where the largest coefficient is paid. A saturated graph with only d independent cycles must have a named bank (the square winding matrix after tree elimination has determinant ±1), so the use of d+1 rings in the index-two construction is minimal in cycle rank.

This is an exact integral comparison-graph test. It says that the effect of the missing torsion coset can already be maximal when the missing index is two, not that a local height obstruction automatically produces a cross-prime arithmetic one.

Archive draws: [the arithmetic residue support scan](https://github.com/eliottcassidy2000/math/blob/55a1ad987700c50e504de584f75afec7667d1e95/research/projective_frobenius_exact_max_gap_and_two_prime_support_all_fields_20261214.md) motivates separating an index from the representative used to leave it; [marked one-unit Smith defects](https://github.com/eliottcassidy2000/math/commit/e89af5ec9fe113a652735599f5f2b884fe56a005) suggest testing the first nontrivial torsion case rather than taking a large determinant; the [matrix half-sheet trace work](https://github.com/eliottcassidy2000/math/blob/49eda4283f3d1a6a01c32f37106dd79e9a930901/05-knowledge/results/quarter_traces_94_tiling_edge_seams_20261209.md) suggests retaining the marked path where the largest coefficient actually incurs its cost.
