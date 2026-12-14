# The Dedekind nonvanishing spine: replaceable prime packets, not a chosen global prime section

**Status.** Declaration-level reconstruction from the public checked sources, plus two independent calculations below. This maps how the source uses selected local lifts; it neither replays Lean nor identifies the announced absolute-shtuka definition. This follows the [earlier proof overlap](./heraclitus-proof-source-module-overlap-20261214.md) and complements the [same-prime coefficient Frobenius completion](./decoded-base-change-frobenius-completion.md).

## Provenance and exact calls

Use [MIT's December 12 source release](https://math.mit.edu/~drew/alpoge-anon-claude/source/index.html), part 12, member prefix `Arithmetic/project-zeros/src/P/`. The tarball matches the published manifest SHA-256 `824760f2607481c851d00aa8c5c52718ac53d715400694bda23120e6219d9334`. Resolve by full archive path: identically numbered modules in other projects need not be identical. Names below are source symbols; English labels are my readings of the types and bodies.

| Anchor | Decoded role |
| --- | --- |
| `M66326:14–22`, `w568843` and `w135404` | Five-field input: arithmetic measured carrier with two properties, existence of the degree structure, the uniform degree bound with parameter 2000, the profile bridge, and number-field base change. The output needed by the analytic estimates is existence, for every lower threshold, of a witness with cutoff above it. |
| `M66326:24–53`, `w991270` | Builds the field witness. It supplies the core and digits at every prime (and the system at eligible primes), but starts the separate set of marked degree-one primes **empty**, so the additional coefficient maps at those marks are vacuous at this step. |
| `M33057:14–42`, `M88785:86–125` | Explicit change of marks: given a set of unramified rational primes and one norm-p prime ideal over each p, `w067962` **replaces** the marking set and its maps; it preserves the underlying measured package, its cutoff and its auxiliary integer. The marked map to mod pⁿ has kernel exactly the chosen ideal to its nth power. Adjacent precision levels agree. No compatibility square between old and newly chosen markings is a field of this operation. |
| `M96829:19–35`, `M60906:14–19,46–75` | Selects a finite packet of completely split primes near a scale Y, with a place and a small algebraic perturbation that gives a simple, not doubled, contact there. The marked witness is obtained by the replacement above. It has packet weights log p/Λ, with Λ = ∑_{p∈S} log p, with a lower bound of order ζ^([L:ℚ]+1) Y for the packet's log mass (constant depends on the setup). |
| `M14558:102–106,123–125,214,258–272`; `M56340:18–26` | The parameter lemma invokes that packet construction, then separately chooses an auxiliary prime product for modulus sizing. The analytic estimate takes the resulting packet parameters and bounds a smooth difference of prime sums, class by class. Neither the auxiliary prime product nor the split parameter prime q₀ should be identified with the whole marked packet. |
| `M13249:24–37`; `M62381:21–26,85–126`; `M98999:12–25,112–129` | Combines six inputs (type in `M71675:105–107`), moves from m = ⌈√x⌉ to x, and then passes from a truncated sum with nearby x′ to an arbitrary finite prime set and exact qx. |
| `M29208:27–39,47–58`; `M64602:13–26`; `M18855:23–55,92–134`; `M15506:14–47` | The sum uses actual arithmetic Frobenius shares, not synthetic places. A weighted integrability lemma followed by a Laplace calculation continues each prime Dirichlet series after subtracting its pole. The fixing subgroup of an intermediate field recovers its residue-degree-one prime count up to a finite exception. The regularized zeta is obtained as the exponential of a primitive of its continued logarithmic derivative (with normalization), so it is nonzero. |

For the exact estimate, put U(y) = ∫₀ʸ [1−(1−u)₊⁴] du/u and s_g(p) the fraction of primes in L over p whose arithmetic Frobenius is g (zero at excluded primes). For suitable A, each fixed upper range B, eventually x, x^A ≤ q ≤ x^B completely split, each g, and each finite set S of primes, the final bound in `w238839` is
```text
sum_{p in S} s_g(p) log(p) [ U(x/p)/x − U(qx/p)/(qx) ]
  ≤ (4 / |Gal(L/Q)|) log(q) + C x^(−δ),  0 < δ < 1/2.
```
The name S in this inequality ranges over arbitrary finite test sets; it is not the earlier selected packet of split places. A third set, the split parameter primes q, has a separate reciprocal-mass hypothesis `w812585`, supplied by `M18924.w924064`. In `M18855:43–55`, if H = Gal(L/K), the count of prime ideals of K of norm p is [G:H] ∑_{g∈H} s_g(p) away from the discriminant. The individual residues 1/|G| therefore sum to residue one for the prime series of K. The correction is a finite Dirichlet polynomial; the higher Euler terms are handled separately by the holomorphic term entering `M15506.w553426`.

**Cross-check against a second checked branch.** `M26845:13–18` makes the concrete record and supplies it to `M13249.w442776`. The ERH wrapper `M80051:11–16` consumes the resulting nonvanishing theorem. The Artin wrapper `M13623:7–14` instead calls the three generic wrappers in `M86128:7–19`. Each calls that **same** theorem with the same record, and also invokes a separate implication `w741371`, which takes the finite-packet input `M42831.w314569` through `M92361.w493943`. The Dedekind quotient wrapper `M72031:6–10` consumes the resulting concrete Artin package. Thus the shared branch is an actual proof-term call, and the additional Artin-branch requirement does not have to be imported into the ERH proof.

## Independent reconstruction tests

### 1. A local lift has a place, even when the coefficient Frobenius is trivial

In a nontrivial finite Galois extension L/ℚ, a completely split p has a simply transitive set of places under G. There is no G-fixed single place. A family of maps 𝒪_L → ℤ/pⁿℤ with the same chosen place at every depth cannot be invariant under the full action on the source: already at depth one its kernel would have to be fixed. This follows from the exact kernel in `M88785.w113673`, without relying on a scalar Frobenius test or a noncanonical presentation of the target.

Example: for L=ℚ(i), p=13, the two maps send i to 5 or 8 mod 13 and to 70 or 99 mod 169, respectively. For the same element 5+i the outputs mod 169 are 75 and 104; their capped valuations are respectively zero and one. Both marks have identity arithmetic Frobenius. Conjugation swaps the marks, and the *pair* of residue values, with that permutation action, retains both. The canonical candidate for this limited interface is therefore the full marked product with its permutation action, or an explicit torsor of choices. This test rules out a canonical invariant single mark, not equivariant data on a moving base. It does not assert that the analytic estimate is unchanged if its selected simple contact is replaced by a sum over all marks.

### 2. A normalization fingerprint for the smoothing kernel

Independently of the Lean Laplace proof, define K(y) = [1−(1−y)₊⁴]/y for y>0. Since K(y) = 4∫₀¹(1−ty)₊³ dt, changing variables gives, on 0<Re z<1,
```text
Mellin[K](z)   = 24/[ z(z+1)(z+2)(z+3)(1−z) ],
Mellin[U/y](z) = Mellin[K](z)/(1−z).
```
For the first line the inner integral is 4 B(z,4) and the outer integral is ∫₀¹ t^(−z) dt. For the second, switch the order in ∫₀^∞ y^(z−2) [∫₀ʸ K(u) du] dy. Both exchanges are justified by absolute convergence in the strip. This gives a quick test against accidentally using an unsmoothed prime-count kernel or losing one integration in a reconstruction; no new prime estimate is claimed.

**Next proof edge.** `M56340.w621260` passes the finite packet through `M77734.w564037` and the Frobenius-constrained `M25603.w418585`. Decode one packet output against the actual joint residue map, then check what the quantitative norm bound tracks under switching or retaining all split places. The source we have read currently supplies reselection and same-place precision coherence, not a simultaneous cross-scale, cross-prime equivariant modification.
