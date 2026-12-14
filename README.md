# Absolute shtuka: reverse engineering and tests

This is a reconstruction project, not a claim to possess Alpöge's definition or an absolute shtuka over Spec ℤ.

## Evidence ledger

* [Andrew Sutherland's MIT audit](https://math.mit.edu/~drew/alpoge-anon-claude/) reports completed comparisons for the 41 published statements and acceptance by Lean's kernel; some other checkers hit resource or implementation limits. This is evidence about those formal statements, not a check of a definition absent from the target list. The [pinned proof sources](https://math.mit.edu/~drew/alpoge-anon-claude/source/index.html) and [statement bridges](https://math.mit.edu/~drew/alpoge-anon-claude/bridges/index.html) are separate kinds of evidence. In particular, the ERH bridge is to Dedekind-zeta ERH for number fields in the stated universe; it is not the Generalized Ramanujan Conjecture.
* Start the proof audit from [project-zeros](https://math.mit.edu/~drew/alpoge-anon-claude/project-zeros/index.html) (ERH, Artin, Dedekind) and the abc projects. Identify named, source-level shared lemmas by following their dependencies before inferring a common geometric engine. The fact that targets live in distinct modules or share Mathlib is not a test.
* The geometric reference is Scholze's [Rio survey, §§9–10](https://www.math.uni-bonn.de/people/scholze/Rio.pdf#page=21), the [Berkeley lectures](https://people.mpim-bonn.mpg.de/scholze/Berkeley.pdf), and the [MPIM Spec ℤ course](https://www.mpim-bonn.mpg.de/node/23369/program/all/index.html). These distinguish candidates for the ambient arithmetic space, its local realizations, and a Frobenius modification on it.

## Reconstruction gates

1. **Equal-characteristic control.** Recover an actual shtuka: a bundle and a Frobenius-pullback modification away from marked legs, rather than a family of matrices with equal traces.
2. **Integral diagonal.** Recover the local mixed-characteristic realization at each p, its leg, the de Rham comparison, and the off-diagonal étale realizations. Require compatibility with tensor products, restrictions and actual overlap rings. First falsification test: [iterated cyclotomic gluing](notes/cyclotomic-overlap-obstruction.md).
3. **Real place.** Treat the real fiber as a test of the architecture, not decorative data. In Scholze's Kottwitz comparison an antiholomorphic map may square to −1 in odd weight; a plain real form cannot reproduce that sector.
4. **Proof-to-structure check.** Compare an actual proof dependency path with the candidate construction. Mark every identification as observed, inferred, or speculative. Do not use a model that merely stores the conclusions as its own proof of them.

Finite Frobenius and Rule 90 charts in the math archive are diagnostics: a verified finite operator identity may inspire a compatibility test, not certify the existence of the proposed arithmetic base. The [Habiro course outline](https://people.mpim-bonn.mpg.de/scholze/ss2025_habiro.pdf) is a geometric lead; the archive's [binary conductor-allocation model](https://github.com/eliottcassidy2000/math/blob/c06b227324a5d80d703b2a1b9150e4f5e68cfa18/05-knowledge/results/fermat_habiro_optimal_conductor_allocation_rainbow_forest_20261210.md) makes a useful contrast, not a substitute.

## First source traces and tests

- [MIT source trace: abc, Roth, Subspace, and the local Witt bridge](notes/mit-release-source-trace-abc-roth-zilber-pink.md)
- [Quadratic cross-place compatibility, including the real sign](notes/quadratic-shadow-cross-place-and-real-seams.md)

## Source-audited local benchmarks

- [ERH / Artin ingress and the Frobenius rank gate](notes/erp-source-ingress-and-frobenius-rank-gate.md) identifies a shared proof package in the verified source archive and a sharp limitation of one actual interface field.
- [Legendre Hodge-line transport modulo p²](notes/legendre-frobenius-lift-hodge-line-test.md) is an independent geometric control for the integral diagonal gate.
- [Exact finite replay](replay/marked_frobenius_local.py) checks 6,561 F₉ matrices and 1,109 Legendre parameter sites. It is not a Lean kernel replay or a proof of global gluing.

- [Decoded completed scalar extension](notes/decoded-base-change-frobenius-completion.md): source symbols for the measured-lattice base change, a derived same-prime Galois action, and the exact pointwise-versus-uniform distinction. [Finite replay](replay/completed_frobenius_charts.py).
