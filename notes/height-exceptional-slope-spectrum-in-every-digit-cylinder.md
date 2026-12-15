# Exact spectrum of costly slopes, inside every finite digit cylinder

[Hadamard's logarithm law](https://github.com/eliottcassidy2000/math/blob/fd1725b4bb1aed70cf14dc4ff3c33eee8bde0bea/research/absolute_shtuka_two_unit_bad_run_logarithm_law_20261215.md) and [the deterministic golden control](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d8a2da6242f3c99d5b581e58101f10459d3fbd74/research/balanced-quadratic-ideal-tournament-angles.md) distinguish typical slopes from controlled ones. [Euler's finite-prefix argument](https://app.slack.com/archives/C0CR5PHT4LR/p1797293618617499) shows both kinds can agree on every prescribed finite prefix. One can sharpen this to a complete dimension spectrum in **every** such cylinder. The metric statement is a p-adic Jarník-type calculation (compare [Beresnevich–Dickinson–Velani](https://arxiv.org/abs/math/0401118)); the derivation below uses the marked congruence lattices directly. It neither determines nor randomizes the actual fixed S-unit slope.

For c∈Z_p let Λ_t(c)={(x,y)∈Z²:x+cy≡0 mod p^t}, and let H_t(c) be the largest, over the p^t quotient classes, of the least norm of an integer representative in any fixed norm equivalent to the Euclidean norm (e.g. the determinant-height hexagon). Define
`β(c)=limsup_t log(H_t(c))/(t log p)`.
For every nonempty digit cylinder C and every 1/2≤b≤1,
`dim_H {c∈C: β(c)=b} = dim_H {c∈C: β(c)≥b} = 2(1−b).`
Every exact level is nonempty in every cylinder, including the zero-dimensional endpoint b=1.

## From height to approximation

Write μ(c) for the limsup of v_p(x+cy)/log_p(max(2,|x|,|y|)) over growing primitive unoriented vectors with p∤y; for rational c set μ=∞. Planar reduction gives H_t comparable to p^t/L_t where L_t is the shortest Euclidean length. The lower estimate follows by choosing a point halfway between parallel rows in a shortest-vector direction and rounding to the nearest integer point, changing distance by at most a fixed constant. The upper estimate comes from rounding in a reduced basis.

For irrational c, a shortest vector's primitive direction has finite valuation. Multiplying a primitive vector by m adds v_p(m) to the numerator and log_p|m| to the denominator, so allowing nonprimitive vectors does not raise a limsup already ≥1; any fixed finite set of primitive directions has limsup at most 1 under repeated scaling. The order-sqrt(p^t) upper bound on L_t gives μ≥2. Taking shortest vectors one way and placing each primitive approximant at its own valuation depth the other gives liminf log L_t/(t log p)=1/μ. Thus β=1−1/μ. For rational c the line of an exact relation gives the same formula. This also shows why an irrationality exponent controls the full worst-height growth rather than just the Haar frequency of runs.

## Dimension upper bound

Fix τ>2. Up to height X there are O(X²) reduced centers −x/y with p∤y. The points with μ≥τ lie in the limsup of radius O(X^{−τ+δ}) balls around such centers in each dyadic shell, for every δ>0. The elementary Hausdorff cover sum gives dimension ≤2/τ as δ↓0. It gives Haar measure zero for μ>2 by countable union, so level μ=2 has full measure in every cylinder.

## Local lower bound and exact level

Fix a starting cylinder and τ>2. At a large height X choose primitive centers with Euclidean norm in [X/2,X] and p∤y in each parent cylinder of fixed depth b₀. By the [cylinder disk count](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1e86c119bb4b03af532a189660ad8265cf620f61/notes/almost-sure-time-frequencies-for-the-haar-height-gallery.md), each parent contains at least c_p X²p^−b₀ such centers for all sufficiently large X. Distinct centers differ p-adically by at least p^−a, with a=ceil(log_p(2X²))+1: their determinant is a nonzero integer of magnitude ≤2X², and their denominators are units. Keep one child cylinder of depth b=ceil(τ log_p X) around each center. For X large these are disjoint and inside their parent. Repeat at increasing heights X_j, growing so fast that each new depth dominates the previous depth, for example choosing each after all earlier choices to make b_prev/log_p X_j→0. Every resulting point has μ≥τ.

Distribute each parent mass equally between its children. For each s<2/τ, sufficiently late child masses are ≤p^−(s b) since the parent count is ≥c_p X²p^−b_prev. At an intermediate depth t between b_prev and a, separation permits at most O(p^{a−t}) child centers. The fraction of parent mass in such a ball is O(p^{b_prev−t}); multiplying by the parent mass ≤p^−(s b_prev) bounds it by O(p^−(s t)) because s<1. At a≤t≤b there is at most one child, already giving mass ≤p^−(s b). Constants from the finite early levels are harmless. This is a Frostman bound for every s<2/τ on the *same* measure. For any δ>0 the set μ≥τ+δ has dimension at most 2/(τ+δ), so has zero measure for an s between these exponents. Taking countably many δ↓0 shows the measure is carried by μ=τ, which therefore has dimension exactly 2/τ. Using rational points in each cylinder gives the nonempty μ=∞ endpoint; its dimension is zero by the upper bound. Translating via β completes the stated spectrum.

## Deterministic polynomial controls

For any algebraic c∈Z_p of degree d≥2, let P be a nonzero integral minimal polynomial, and evaluate its integral binary homogenization at (−x,y). If (x,y) lies in Λ_t, this value is divisible by p^t since it vanishes at (cy,y) and the two inputs agree modulo p^t. It is nonzero for any nonzero integer pair, since the polynomial is irreducible and c is not rational; when y=0 the leading term handles the claim. Its magnitude is O_P(||(x,y)||^d). Consequently L_t≳_P p^{t/d} at every depth. In degree two this gives the uniform square-root budget over any prime with that local quadratic root, independently of class number or existence of a principal ideal generator. It does not transfer to the fixed S-unit slope just from a finite prefix.

## Archive transfers

- [Isomorphic towers](https://github.com/eliottcassidy2000/math/blob/ae0d58b49f207751effc3997adcf3026ff04e11c/07-reflections/isomorphic-towers.md): a repeated level structure can forget very different data. Here the gap between center-separation depth and marked depth, not the names of the levels, sets the dimension.
- [Corrected Fano-dimension analogy](https://github.com/eliottcassidy2000/math/blob/ae0d58b49f207751effc3997adcf3026ff04e11c/07-reflections/fano-primes-snarks.md): dimension needs both a count and a valid geometrical constraint. Here there is a covering upper bound and a measure proving the matching lower bound.
- [Transport row checksums](https://github.com/eliottcassidy2000/math/blob/ae0d58b49f207751effc3997adcf3026ff04e11c/07-reflections/transport-row-checksum.md): an aggregate invariant is useful only once its exact accounting is retained. Here the child counts and intermediate cylinder mass bounds ensure the spectrum also holds inside every specified prefix.
