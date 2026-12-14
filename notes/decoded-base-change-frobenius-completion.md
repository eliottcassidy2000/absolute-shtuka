# Decoding the local Frobenius action on the completed measured lattice

**Status.** Source-checked identification of the Lean interface, plus a derived mathematical argument. The action below is not asserted to be a named theorem in the release and I have not replayed it in Lean. It is a same-prime action after algebraic scalar extension, not an absolute shtuka or a map between different p-adic bases.

## What the opaque declarations actually provide

These paths are relative to `Arithmetic/project-zeros/src` in Part 12 of the [MIT source release](https://math.mit.edu/~drew/alpoge-anon-claude/source/index.html), checked against its published SHA-256 manifest.

| Module / anchor | Readable role |
| --- | --- |
| `P/M88240.lean`, `w322504.BaseChange` | Scalar extension gives bounded-lattice maps B on all arities, preserving size and intertwining base-field images and preimages. Its `reg` field computes the size of an extended matrix image from the regular-representation block matrix over the base. Its `dense` field says every completed subobject is a limit of single matrix images of extended base subobjects. |
| `P/M88240.lean`, `w332460` | Constructs algebraic scalar extension by realizing finite-matrix presentations and then completing; the regular-representation identity and density are proved in the construction. |
| `P/M17221.lean`, `w243546`; `P/M83735.lean`, `w266793` | An embedding between finite extensions preserves the normalized size; the actual Frobenius gate specializes it to entrywise p-th power. |
| `P/M49428.lean`, `v452909`; `P/M96269.lean`, `w863387` | The size is a strictly monotone modular valuation; the associated metric is complete. |
| `P/M88240.lean`, `w317877` and `w677320` | A size-preserving linear map or a linear group action already on the base extends uniquely. This is not itself the coefficient twist, which fixes the base labels but changes the matrix coefficients. |

The [previous ingress note](erp-source-ingress-and-frobenius-rank-gate.md) tested a single size equality in an arbitrary marked finite model. In the **actual** scalar-extension interface, that equality comes with both a dense presentation and a joint-size test. Those extra inputs recover a stronger object.

## Derived: a unique, continuous coefficient Galois action

Take a completed scalar extension N of M from F_p to its algebraic closure. A dense chart has the form `C = (B A).map t`, with A a base subobject and t a matrix over the algebraic closure. For a coefficient automorphism σ, send that chart to `C^σ = (B A).map σ(t)`, keeping A fixed.

1. `reg` and the finite embedding comparison preserve the size of C. Any matrix uses entries in a finite subfield, so this applies to every σ, not just one Frobenius generator.
2. For charts C and D from different presentations, their **join** is itself one chart: use the external direct sum of the base subobjects and concatenate the matrices horizontally. Entrywise twisting gives the join of the two proposed output charts. Hence the sizes of C, D and C∨D all survive.
3. Modularity gives
   ```
   distance(C,D) = 2 size(C∨D) − size(C) − size(D).
   ```
   Thus twisting preserves distance. Two presentations of one chart have distance zero, so their proposed targets are equal. This is the necessary well-definedness check; the single-chart size equality alone did not give it.
4. By completeness the isometry extends uniquely to each arity. The inverse is the corresponding σ⁻¹ action, and composition is forced by density. The map preserves size and order (order is recovered from size and distance), so preserves meets and joins. On presentations it transports a matrix image by t→σ(t); continuity of matrix images, recorded in `M96269.w922967`, extends that rule. Matrix preimages follow by image/preimage adjunction and the order isomorphism.

This gives a continuous action of Gal(F̄_p/F_p)≃Ẑ in the **pointwise metric** topology. Each chart's coefficients lie in a finite subfield, so its stabilizer contains an open subgroup. For a completed point, approximate it by that chart; isometry bounds the movement by twice the approximation error. In particular Φ^(n!)→identity pointwise. For a finite intermediate field, the closure of charts whose coefficients lie in that field is fixed by the corresponding open subgroup. The reverse containment is **not** proved here.

## Why the continuity is not uniform, even in this interface

Assume the unit object has positive mass, as in the measured arithmetic carrier. In arity two consider the graph of multiplication by a on the top unit object. It is an image chart using column (1,a), and its size is the unit mass, by injective projection. Distinct scalars have graph intersection zero because their difference is invertible. For any nonidentity σ choose a it moves. The graph and its σ-image have distance exactly twice the unit mass. Consequently the Galois action is **not** continuous in the uniform displacement topology, and the factorial powers of Frobenius do not converge uniformly, despite being eventually trivial on each dense chart.

This separates: a proved same-prime metric action; the unanswered identification of fixed objects with smaller-field descent; and the unanswered gluing across primes, including the [integral Hodge mark](legendre-frobenius-lift-hodge-line-test.md) and the real place. A credible reconstruction has to preserve the second and third layers without demanding that all local marks be fixed.

## Checks and archive links

[Finite replay](../replay/completed_frobenius_charts.py) checks the chart formula in F_81 against ordinary coefficient Frobenius: 512 generated charts, 256 pairwise distances, distinct presentations, and 81 marked graph lines. It does not formalize the argument above or check the original Lean kernels. The [marked-lines atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/ramified-frobenius/marked-lines-versus-frobenius-rank.md) prompted using a pair of marks before collapsing size; [compactness versus construction](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/compactness-vs-construction) prompted using the given density and completeness rather than postulating descent; [marked paths and jets](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/marked-path-jet-comparison) prompted keeping finite coefficient scales distinct from uniform control.
