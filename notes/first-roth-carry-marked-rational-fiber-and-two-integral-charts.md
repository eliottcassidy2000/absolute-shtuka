# The first Roth carry collapses on the marked torus, but two fixed charts move the point out

**Scope.** A local consequence of the [first carry determinant](https://github.com/eliottcassidy2000/math/blob/ec8c4d652c2c4fc1090858aae2e91c238cdb8c05/research/absolute_shtuka_roth_first_witt_carry_projective_slope_exact_locus_20261215.md) and the [first higher graph lane](https://github.com/eliottcassidy2000/absolute-shtuka/blob/66e5699b2e712e219ed5b5f0eb6b2b172736ec69/sources/project11-roth-first-witt-carry-exact-inseparable-lane.md). The original [Witt graph](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M75506.lean#L99-L116) has named coordinates. A change of those coordinates below is an external comparison and need not preserve the terminal filtration or the named powers.

## Rational-point singularity is universal on the original marked torus

For an integral binary form F of degree d, write f(t)=F(t,1) mod p, and use the rank-p chart of the first carry H. Its determinant is a unit at a residue slope a precisely if
```
H'(a) = f'(a) [(a f'(a))^(p−1) − f(a)^(p−1)] ≠ 0.
```
For a∈F_p with a≠0, Fermat's little theorem makes this equivalent to f(a)=0 and f'(a)≠0. When a=0 it is equivalent to f(0)f'(0)≠0. The derivative in the chart at infinity is read at zero after exchanging the variables. In particular, at **every** prime with p∤xyF(x,y), the original carry is singular at the marked rational input (x:y), irrespective of a good squarefree reduction and irrespective of the choice F+pG of coefficient lift. A coefficient-lift change adds a polynomial in the powered heads, and its derivative is zero. A diagonal or swapped change of coordinates also cannot repair this on the marked torus: it keeps both coordinates and the form value nonzero. So the generic degree-p field recovery is not a local recovery near the very point where these marked quantities must stay nonzero.

The loss can be measured in the geometric fiber: there the slope algebra is F_p[ε]/(ε^p), with t=a+ε. If e is the first positive Taylor order of H(a+ε)−H(a), put e=p if it vanishes. The carry subalgebra has dimension exactly ceil(p/e): powers with valuation je<p have distinct valuations, and all further powers vanish. In particular at a nonroot torus point, it has dimension at most ceil(p/2), not merely a determinant divisible by p. For example at F=X³+Y³, p=5, a=1, the carry has expansion 4+4ε²+ε³+3ε⁴; its first carry subalgebra has dimension three inside the dimension-five slope algebra.

## Two integral comparison charts cover all primes off one fixed divisor

Fix a primitive integral input vector v. Bézout supplies an integral vector w with det(w,v)=1. Let w₀=w, w₁=w+v and use the two integral unimodular charts
```
F_j(S,T) = F(S w_j + T v),   j=0,1.
```
Both take the same input v to (0,1) before choosing the prime. There F_j(0,1)=F(v) and ∂_S F_j(0,1)=∇F(v)·w_j. The latter two integers differ by dF(v), by homogeneity. Thus at every prime p∤dF(v), at least one of these two fixed charts gives a unit first-carry determinant at the marked input. One chart alone can fail: its directional derivative may vanish or acquire additional prime factors. This is a two-open integral cover for the external graph comparison, not a promise to preserve either named axis. Transporting it back through Witt-linear coordinate changes would introduce their carry corrections and would still have to preserve the actual evaluation, branch intersections and weighted support.

A practical next source check is whether any higher-coordinate operation in the original marks exposes the missing first-order slope direction without moving either axis. Changing the coefficient lift, using another power of the same first carry, or merely taking a prime where the discriminant is a unit does not do it.

## Archive routes and replay

* [Primitive directions and short integral lifts](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e2b6d6dda0aed5bb6ddaaf26b6928ee2ee9d82d6/notes/marked-integral-lift-rank-two-high-prime-cutoff.md): choosing an integral named direction before the prime avoids arbitrary local rescaling. Here two transverse directions suffice because their derivatives differ by a known fixed integer.
* [Digit-state minimum cost](https://github.com/eliottcassidy2000/translations/blob/d7c4d430095bc036eeee5e6d38bc8be217965dfa/gilbreath/window-carry-histogram-to-minimum-cost-digit-automaton.md): the valuation of the first allowed contribution controls a finite observable, not the signed data lost outside it. Here the valuation of the first nonzero Taylor term prices the fiber dimension exactly.
* [Marked projective overlap](https://github.com/eliottcassidy2000/abstract-structures/blob/55e6819d828719dc99c1c898330a9a50296f5966/abstract-concepts/wild-projective-overlap-covariance-repair.md): local repairs must retain the table of named transitions; a unit on two unrelated charts does not by itself furnish such transition data.

Constructed the carry polynomial by expansion over the integers before division by p in 9,088 finite slope checks (p=3,5,7,11,13 and small forms). Independently checked 8,194 transverse-derivative pairs and the displayed nilpotent example. No new Roth bound or terminal witness is claimed.
