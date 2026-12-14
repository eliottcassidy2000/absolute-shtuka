# Unmasking the shared carrier in the released ERH and abc proofs

## Scope and provenance

Read the actual source published in the [MIT source archive](https://math.mit.edu/~drew/alpoge-anon-claude/source/index.html), after checking all 14 tarballs against its SHA-256 list. No archive code was executed. The verified entry points are in [project-zeros](https://math.mit.edu/~drew/alpoge-anon-claude/project-zeros/index.html#extendedriemannhypothesisprovedb) and [project-11](https://math.mit.edu/~drew/alpoge-anon-claude/project-11/index.html#abcinequalityrationalsproved). This note compares source, not elaborated Lean terms, and does not rerun the independent kernel audit.

## What the obfuscation hides

There is a concrete shared carrier, not simply an overlap of analytic vocabulary:

| Symbol | Module in both projects | What its declaration requires |
|---|---|---|
| `w357961.w058570 K` | `P/M35644.lean` | Normalized mass, filtered objects and their overlap law, symmetry action, scaling and disjoint addition, plus a matrix-tested power identity. |
| `w357961.v746865` | `P/M32461.lean` | Extends that carrier over ℚ. At each prime: order-preserving localization, direct-sum compatibility, compatibility with matrix inverse image after intersecting, a one-sided comparison for matrix image, and reduction to an algebraic closure in characteristic p. |
| `w357961.v622112 A` | `P/M33392.lean` | A real degree on the marked subobjects, summable local defects, additivity and symmetry, and bounds under integral matrix images and cuts. |

I compared the first two **structure declarations**, from the structure header to the following same-name namespace, and they are identical after whitespace normalization. The entire degree module is byte-identical (SHA-256 `666cc6d1de5cc11717244d91cfd0a942922eb1705dc7e06967ed3e55f36ad9ca`). The surrounding proof bodies do vary. A source-import traversal reproduces the audit's 3,707 ERH modules and 2,511 rational-abc modules. Of 1,733 shared module paths, only 70 source texts match exactly and a further 47 match after whitespace normalization. Thus a matching opaque module name is not by itself a match; compare the actual declaration and its use. These counts describe import closures, not minimal theorem dependencies.

## Two live paths, not just transitive imports

**ERH.** `Statements/ExtendedRiemannHypothesisProvedB.lean` uses `P/M80051.lean`, whose `w012975` calls `w551064` on two explicit certificates: completed Dedekind-zeta continuation and functional equation (`P/M73338.lean`, then `P/M14008.lean`), and nonvanishing to the right of 1/2 (`P/M26845.lean`). The latter passes a bundled hypothesis `w568843` (`P/M66326.lean`) to `w442776` (`P/M13249.lean`). That bundle explicitly requires a witness of the common carrier with extra field conditions, a degree, a quantitative degree bound, and base change. `P/M20829.lean` constructs the carrier witness used in that bundle. The final wrapper in `P/M33739.lean` cancels the archimedean factors, uses analytic uniqueness on the right half-plane, and reflects a hypothetical zero on the left using the functional equation. This separates the analytic finish from the carrier-dependent nonvanishing input.

**Rational abc.** `Statements/AbcInequalityRationalsProved.lean` forwards to `w439130.w398142` in `P/M51623.lean`. The proof `w873140.v942309` passes a quantitative certificate `E.w969710.w323943` to `w053171` (`P/M95433.lean`). The certificate's type `w734085` (`P/M54950.lean`) explicitly quantifies over the same `A : v746865` and `d : v622112 A` with the degree bound at budget 2000. Its substantive conclusion `w370106` (`P/M40786.lean`) gives controlled-degree witnesses whose reductions approximate prescribed local data at almost all primes in a scale band, with a finite exceptional set and explicit numerical bounds. The final arithmetic statement is the natural-number radical inequality (`P/M71087.lean`, `P/M23522.lean`). This is a use of the shared interface in the actual proof term written in source, not evidence from shared imports alone. It does not establish that both proofs use one identical constructed witness at every call site.

## What this says about absolute shtuka

The shared carrier is a better reconstruction target than a candidate guessed from the 41 output theorems. For the ERH lane, start from the *extra* Frobenius field condition `w883580.Field.w347031` (`P/M22030.lean`): after reducing a marked subobject, applying a coefficient matrix or the entrywise p-power matrix yields images of equal **mass**. The statement is not equality of images or a Frobenius comparison isomorphism. The distinction is visible even with ordinary dimension: over F_(p²) the lines spanned by (1,a) and (1,a^p), for a outside F_p, both have rank one and are not equal. This example tests what the observable can forget; it is not a countermodel to the full Lean carrier.

For the next reconstruction pass: trace the witness-building chain in `P/M20829.lean` and determine whether the Frobenius equality is induced by a coherent semilinear transport, or extracted only at the mass level. Require the transport to pass the [integral overlap](cyclotomic-overlap-obstruction.md) and [multiplicative Frobenius](frobenius-on-accumulated-overlap.md) tests before calling it geometric. This source evidence locates a common arithmetic proof interface. It does not establish that Alpöge calls it an absolute shtuka, or that it supplies a bundle with a modification on an arithmetic base.
