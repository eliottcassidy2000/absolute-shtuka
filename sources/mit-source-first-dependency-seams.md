# MIT source audit: first actual dependency seams

Observed from the [14 pinned MIT source tarballs](https://math.mit.edu/~drew/alpoge-anon-claude/source/index.html), not a kernel rerun. The [audit index](https://math.mit.edu/~drew/alpoge-anon-claude/) has 41 targets but no absolute-shtuka target. In a streamed scan of 100,481 Lean files (counting repeated copies across projects), there were no literal occurrences of the case-insensitive strings shtuk, stepanov, beauville, breuil, prismatic, or arakelov. This is a lexical result only: many declarations are machine-renamed, and absence of a word is not absence of a construction.

## An actual shared proof-term edge, not just a common import

| Target | Released wrapper and immediate proof path |
|---|---|
| Rational ABC | project-11, `AbcInequalityRationalsProved.lean` → P.M51623 → `w439130.w398142` |
| Effective Roth | project-11, `EffectiveRothProved.lean` → P.M45653 → `w403962.w926509.w958262` → P.M00090's `w978737` |
| Relative ABC | project-13, `AbcInequalityRelativeProvedA.lean` → P.M23062 → `w439130.w078010.w343941` |
| Field ABC | project-13, `AbcInequalityFieldsProved.lean` → P.M30189, M23062, M26645, M79240 |
| Rational Szpiro | project-10, `SzpiroConjectureProvedB.lean` → P.M04824 → imports P.M15099 |
| Field Szpiro and computability | project-05, `SzpiroConjectureProvedA.lean` → P.M52474 and P.M25538; M52474 imports P.M15099 |
| ERH | project-zeros, `ExtendedRiemannHypothesisProvedB.lean` → P.M80051 → `w920300.w591126.w012975` |

The important bridge is in *project-11*: P.M00090 supplies `w794403` as a proof argument inside the Effective Roth proof term `w978737`. P.M51623 defines **both** `w873140.w794403` and rational-ABC's `w398142`. More specifically, both use the same two immediate proof arguments `w873140.w457980` and `E.w969710.w323943`, although they apply different parent theorems. This is stronger than a shared imported namespace, and weaker than asserting rational ABC implies the released Effective Roth statement. It selects the next deobfuscation target: find the *types* of those two arguments and of the first shared carrier, rather than trying to attach geometric names to their obfuscated identifiers.

P.M15099 is byte-identical between project-05 and project-10 (file SHA-256 starts 0ca324dd0386d53c7535), and it explicitly applies the ABC theorem `w398142` to (n) to obtain a quantitative bound called `w169102`. The project-11 copy of P.M51623 has a different import list from the project-05/10 copy even though `w398142` has the same displayed body. Compare by theorem type and references, not filename equality alone.

## What the analytic branch demonstrably uses

In project-zeros P.M80051 applies P.M05175's `w551064` in the ERH route and `w347739` in the bundled analytic route. P.M05175 exhibits a genuine Artin-style construction: pass to a Galois extension over Q, compare Dirichlet-series/Euler data on Re(s)>1, use a decomposition into induced characters, then call an analytic existence/comparison theorem for a numerator/denominator pair. P.M73338 also converts one character record to a second record field by field. These are actual observations of proof terms; they do not tell us whether a common integral construction lies further down, and we should not identify those character records with absolute shtukas. The other top-level analytic wrappers route Artin through M13623 and Dedekind through M72031 (which imports M13623).

The assembly seams support two falsifiable research paths: reconstruct the exact common ABC/Roth arguments and then search the analytic closure for an equivalent interface; independently test whether a proposed global carrier would transport the [marked height and Frey obstruction](../notes/abc-marked-line-frey-gerbe-first-diagonal-test.md), including the missing twists. Neither a negative text search nor substituting a known Tate model settles the source-level question.
