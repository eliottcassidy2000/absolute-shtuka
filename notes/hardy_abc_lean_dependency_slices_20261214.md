# Reverse-engineering the checked abc proof: two exact slices

**Finding.** The concrete Bogomolov–Miyaoka–Yau determinant-degree operation recovered in the previous audit is not in the checked rational or number-field abc proof graphs. It is a genuine feature of the BMY branch, not evidence for the core abc engine. This excludes the *specific implementation*, not all mathematically equivalent geometry or all possible absolute-shtuka candidates.

## Evidence and replay

[MIT's rational abc check and export](https://math.mit.edu/~drew/alpoge-anon-claude/project-11/index.html#AbcInequalityRationalsProved) and [number-field abc check and export](https://math.mit.edu/~drew/alpoge-anon-claude/project-13/index.html#AbcInequalityFieldsProved) provide the proof-term exports. The uncompressed SHA-256 sums match the MIT listings: rational `ff171433d3f76546656ddf368168fb4e3dfb924f64850b4b9a9d4ae53bb7b24d`, fields `c9fc3e0c19eb3a9f962b886ef748be8f2022da2add65e78586f05ce7839048a3`.

Instead of treating a project-level import as a proof dependency, the [replay](../replay/hardy_lean_export_slice.mjs) starts at the named theorem and recursively follows expression references in declaration types and bodies, including projection structure names and recursor rule bodies. This is a syntactic transitive slice, not a minimal-normal-form dependency claim or a fresh kernel check. It uses the export as data and does not execute Lean/project code. It found zero unresolved referenced declarations for the following roots:

| Published theorem or part | Qualified anchor | Reachable declarations including root |
|---|---|---:|
| Rational abc | `w072955.w765667` | 134,221 |
| Fields abc, all three parts | `w490576.w765667` | 167,623 |
| Relative-to-sharp converter (not its input proof) | `w439130.v274497.w180504` | 59,609 |
| Input to that converter | `w439130.v274497.w290036` | 162,045 |
| Fields fixed-degree branch | `w439130.w078010.w681638` | 162,965 |
| Fields bounded-degree branch | `w439130.w906888.v992012.w737428` | 152,676 |

Neither abc slice reaches the BMY determinant-degree and wedge-norm constants `w439130.w893729.w052580.w885298` and `w439130.w893729.w052580.w496185`. This agrees with the static import reconstruction: the rational and fields wrappers reach 2,511 and 3,173 project-local modules, respectively, matching MIT’s counts, without the BMY definitions. The BMY wrapper does reach its metric module `P.M50522`. The relative abc wrappers have no references to those names in their local import closures (3,475 modules for part B and 3,163 for part A); this last statement is import-level only.

## Decoded rational branch: inspect the local certificate, not the final inequality

The checked statement wrapper is `w072955.w765667 → w439130.w398142 → (w439130.w873140.v942309).1`. At `project-11/src/P/M95433.lean:21`, the proof of the conjunction calls `w053171`. It obtains a common threshold certificate in a local term named `above`; one branch applies `w070138`, the other `w489035`. The aliases have explicit types:

- `P.M41697.lean:104`, `w564828.w252312(j,B)`: for coprime positive a,b with a+b=c and log c≥B, prove (1−1/j) log c < log rad(abc).
- `P.M09223.lean:31,38`: one universal certificate abstracts three finite index types and a four-input bound B. The threshold extraction at level j evaluates B at `(3 * v776834 j + 5, 2, depth j + 1, size j)` and adds 2.
- `P.M09223.lean:51–57`: a size inequality and tower bounds turn those threshold certificates into the rational abc bound and a second explicit log-defect bound.
- `P.M67108.lean:54`, `w779380`: an upstream uniform interface quantifies over p and level n, with comparison values in `ZMod (p^n)`, a finite depth-indexed input, and quantitative bounds. This is a concrete candidate **interface to reconstruct**, not yet a named shtuka, a bundle, or an all-prime comparison theorem.

A useful next test is to decode the source of the p^n comparison map and its reductions as n changes. Compatibility in n at a fixed prime does not imply gluing across primes. A model should exhibit the maps or identify the theorem supplying them rather than insert the final height inequality as a premise.

## Obfuscation trap corrected

In archive 10, projects 10 and 11 both contain a file with basename `P/M51623.lean`. The earlier note mistakenly took project 10's entry when checking project 11. The [corrected source ledger](hardy_mit_source_metric_trace_20261214.md) gives both hashes. The true project-11 file retains the entry-point names but changes imports and qualifies the main argument names with `w403962.w233010.w854193`. Use **project + full module path + qualified name + hash** as the reverse-engineering key. A bare name is not unique even inside a single project.
