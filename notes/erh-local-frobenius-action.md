# From the ERH proof's Frobenius scalar to a coherent local action

The [source audit](erh-abc-shared-carrier-source-audit.md) locates the ERH field axiom that the mass of a reduced matrix image is unchanged by entrywise p-powering. I traced its proof one step down, then used its regular-representation mechanism to recover the entire metric on a dense family. This is a deduction about the local carrier, not an absolute shtuka.

## Observed proof mechanism

In the [MIT-archived sources](https://math.mit.edu/~drew/alpoge-anon-claude/source/index.html), project-zeros `P/M65951.lean`, `v760493.w789077` first performs base change from the prime field to its algebraic closure and then calls `B.w266793`. In `P/M83735.lean` that theorem puts all matrix entries in one finite intermediate field F. The base-change rule `reg` from `P/M88240.lean` measures the image over the closure by replacing each coefficient by its multiplication matrix on F over F_p, using one common basis, and dividing mass by [F:F_p]. Frobenius on F conjugates multiplication by a to multiplication by a^p. The matrix comparison is `w243546` in `P/M17221.lean`. Thus the formal proof establishes a particular normalized restriction-of-scalars identity, not just a numerical coincidence.

## Deduction: an action on the completed metric space

Here is a reconstruction possible from that mechanism. Write B for the base-change map, and write m for mass. At a fixed target arity let D be the dense family of images represented by pairs (A,t), i.e. U = t B(A), where A is defined over F_p and t has entries in its algebraic closure. Use the separated metric, or pass to the metric quotient if presenting the argument with a pseudometric.

For each σ in Gal(F̄_p/F_p), send a presentation (A,t) to (A,σt). This preserves m(U) by the same regular-representation argument: a finite field containing the entries is σ-stable, and σ acts F_p-linearly and invertibly on that field. To compare U and V=s B(C), choose the *same* finite field for t and s. The join U∨V is itself one matrix image, represented by the concatenated matrix [t s] on the external direct sum A⊕C. The base-change map preserves that direct sum (see `P/M88240.lean`, `w077665`). Hence the same normalized mass argument preserves m(U∨V). The modular rank identity gives m(U∧V)=m(U)+m(V)−m(U∨V). In particular the distance between U and V, given by the sum of the two relative masses, is preserved.

Consequences:

1. The transformation is independent of how one presents a member of D: equal points are at distance zero.
2. The transformation has inverse σ⁻¹ and composes on D exactly as the Galois group does. It therefore extends uniquely as an isometric action on the metric completion.
3. This local Galois action is continuous for the profinite topology. An element of D has finitely many coefficients and is fixed by an open subgroup. Approximate an arbitrary point to within ε by such a point; that subgroup then moves the original point by at most 2ε. Isometry gives joint continuity.

The important difference from the one-image equality is **testing a join of two images in one common finite field**. This retains the relative placement that a standalone rank forgets. The passage is analogous to keeping two marked matrix ports together, but here it is an actual isometry argument for the mathematical carrier. I have not checked or asserted that this deduction appears verbatim as a named Lean theorem in the archive.

## The next obstruction is genuinely global

This action is on one characteristic-p completed fiber at a time. It supplies neither a correspondence between different primes nor a Frobenius modification with specified legs. To advance the absolute construction, find what additional functorial data ties these Galois actions to the common rational carrier and to the real fiber. A candidate must recover maps on the [accumulated integral overlaps](cyclotomic-overlap-obstruction.md), not just identify local metrics or compare scalar degrees. The [failure of an algebra retraction](frobenius-on-accumulated-overlap.md) is a separate test a pointwise linear model cannot bypass.
