# Exact nonlinear gauge cost of an unrooted tournament switching class

[The odd/even linear splitting](https://github.com/eliottcassidy2000/absolute-shtuka/blob/39b943f8b7782700df8e6228fe4a749b371a40ca/notes/canonical-label-tournament-tensor-parity-20261215.md) concerns edge changes measured relative to a reference. For **actual tournaments** there is a stronger, reference-free statement. Here vertex switching reverses arcs crossing a subset and the input is the entire labeled switching class. Let G be any specified relabeling subgroup preserving that class.

**Theorem.** A deterministic G-invariant representative exists iff |G| is odd. The smallest possible support of a G-invariant randomized representative is
```
|G| / max{ |H| : H≤G and |H| odd }.
```
The minimum Shannon entropy is the base-2 logarithm of the same integer. This uses the whole odd-subgroup lattice; the 2-part of |G| alone is not enough.

The class is an affine torsor for the F₂ cut space. Switched-edge changes act freely and transitively, and permutations of the vertices act affinely on the torsor. Any odd-order H≤G fixes a point: take the affine sum of the H-orbit with multiplicity (one term for every element of H). This affine sum exists since the number of terms is odd. Conversely, the stabilizer of a tournament has odd order: any even finite group has an involution, and a nontrivial vertex involution reverses the arc on a transposed pair. Thus all orbit sizes are at least the stated ratio and choosing a fixed point of a largest odd subgroup attains it. Invariant probability is uniform on each orbit; mixing orbits cannot beat the minimum orbit entropy.

## Uniform choice across all labeled classes

If n is odd, choose the unique representative in which all outdegree parities equal binom(n,2) mod 2. Switching by x changes outdegree parities by x+(Σx_i)1, which maps the cut-coordinate quotient bijectively onto the even-sum space. The target parity vector has the required total and is relabeling invariant. Thus even the actual arrow choices, not just the difference coordinates, split equivariantly at odd order.

At every even n, take the class of a transitive tournament in its total order. A cyclic move of the first vertex to the end is precisely switching that vertex, so an n-cycle preserves the class. Hence there is no deterministic unmarked relabeling-equivariant rule on all classes, even nonlinear. At order n a uniform random root always suffices: switch uniquely until that root beats all others. For n a power of two the n-cycle example forces n possible outputs, so the universal n-output upper bound is exact there.

## The binary icosahedral obstruction is larger than the 2-part

Let E=SL₂(F₅) and G=E/{±I}, of order 60. E has no involution other than −I: an involution in odd characteristic has eigenvalues ±1 and determinant one. Choose a section s:G→E. On E minus the center choose signs φ with φ(−x)=−φ(x), φ(x^(-1))=−φ(x). This is possible orbit by orbit under negation and inversion: neither map fixes an allowed x, and when their images coincide they both request the same sign. For distinct g,h orient the arc by
```
A(g,h) = φ(s(g)^(-1) s(h)).
```
Inversion makes this a tournament. Simultaneous left translation by k∈G changes it only by vertex switching: s(kg) differs from s(k)s(g) by a sign depending on g, and these two vertex signs multiply in the formula. The regular G therefore acts on the switching class.

The largest odd subgroup of G has order 5. An odd-order subgroup of order 15 would have normal Sylow 3 and 5 subgroups by the Sylow congruences, hence an element of order 15. There is no such projective matrix: a semisimple lift has eigenvalues in F₂₅^× and has order dividing 24, while a nondiagonalizable lift with a repeated eigenvalue has eigenvalue ±1 and order dividing 10. A nontrivial unipotent gives order 5. Thus the exact minimum for the marked regular G is **12 representatives**, not its 2-part 4. Requiring invariance under the full switching-class stabilizer can only raise that minimum. This does not count relabelings of an ordinary tournament, and makes no claim about Chowla cancellation or the released arithmetic comparison.
