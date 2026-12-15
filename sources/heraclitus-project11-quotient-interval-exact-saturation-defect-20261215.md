# Project 11 quotient images: the exact cost of the saturation term

**Original-source crosswalk plus an independently proved module refinement.** The lift of a matrix image is not generally the matrix image of the lift. The difference is a finite module in a DVR chart, not necessarily recoverable from the scalar filtration value.

## Reading-edition boundary and source trail

- [Original MIT archive index](https://math.mit.edu/~drew/alpoge-anon-claude/index.html) → [Arithmetic part 10 of 14](https://math.mit.edu/~drew/alpoge-anon-claude/source/Arithmetic_part10of14.tar.gz), SHA-256 2806b4b5ab3f7917e134ec6f0e3a9e38f3cd87bc96474a455afed7efe46a40bc. The exact member Arithmetic/project-11/src/P/M21307.lean has SHA-256 7a77df0e2375733cd4c1f53b5b50d2c3dedb4fa7c13e26ccd51216e96331e3ea. Read from that member, not one of its identically named neighboring-project copies.
- [Reading edition pinned e8ce989](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/commit/e8ce989f6900c425d5b8cb79a92552e5a9976729), whose most recent commit checks a separate layer (M49463/M14511). The [19-entry quotient interval ledger](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/e8ce989f6900c425d5b8cb79a92552e5a9976729/data/abc-trace-interval.tsv) and [verification generator](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/e8ce989f6900c425d5b8cb79a92552e5a9976729/scripts/check_trace_interval.py) identify both definitions and the 17 theorem types. Comparing source and reading at the relevant edges here is not a fresh Lean build of that suite.
- [M24813:167–181](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M24813.lean#L167-L181) constructs the valued subquotient and names the trace. Earlier lines 51–52, v205547, are the underlying image-plus-product-kernel law; lines 199–203 turn the trace into a filtration map. [M21307:19–32](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M21307.lean#L19-L32) removes a singleton auxiliary coordinate with up: v834982 is the preimage lift, w645085 is clip-then-adjoin, and w277115 is the recovered matrix-image saturation. Lines 51–69 identify the scalar interval and its filtration application. In the [reading TraceInterval file](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/e8ce989f6900c425d5b8cb79a92552e5a9976729/RationalAbc/LocalEstimate/TraceInterval.lean#L35-L48), the comap-plus-intersection formula is an additional helper, not a twentieth declaration of M21307. M31633:82–85 supplies the singleton-index map/comap transport.
- Two checked consumers of the original w277115: [M53795:77–91](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M53795.lean#L77-L91) uses the saturated image for trace naturality and the interval isomorphism for a separate meet identity. [M66984:115–126](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M66984.lean#L115-L126) obtains exact matrix covariance for its embedding precisely by setting the lower endpoint to bottom, then invokes sup_bot_eq. Do not remove the kernel term in a nonbottom interval by citing that embedding.

## Exact forgotten module, with all intermediate repairs

Take modules B⊆A, Q=A/B, t an n-by-m scalar matrix, and B^m⊆C⊆A^m. Put S=C/B^m and let t_Q be the induced map on Q-coordinates. The missing part of the unsaturated lift is
~~~text
D(C) = (tC+B^n)/tC = B^n / (B^n ∩ tC).
D0   = B^n / tB^m.
~~~
For x in ker(t_Q) choose any lift x̃ in A^m and put δ(x)=t x̃ mod tB^m. It is well-defined because changes of lift lie in B^m. Restricting δ to S∩ker(t_Q) gives the canonical exact sequence
~~~text
S∩ker(t_Q)  —δ→  D0  →  D(C)  →  0.
~~~
Indeed t x̃ lies in B^n exactly for a quotient-kernel vector, and the representatives with x in S are exactly in C. Let Hmax=δ(ker(t_Q)). Every subgroup H≤Hmax that is an R-submodule actually occurs as the cancelled part: take S to be δ⁻¹(H) inside ker(t_Q), then C its preimage. This describes the actual marked quotient D0/H, not just its unmarked length. It also separates the universal budget from the cancellation supplied by the named input. Appending b to the image is forced in general; it is not a new unconstrained witness for the underlying matrix.

## Sharp DVR range and equal scalars with unequal Smith shape

Assume a DVR R, uniformizer π, A finite free, B free of rank r, t full row rank and with nonzero Smith pivots d_i of valuations e_i. Scalar Smith basis changes preserve all product modules. Then
~~~text
D0   ≅  ⊕_i (R/d_i)^r
Hmax ≅  ⊕_i Q[d_i]
max length D(C) = r ∑ e_i
min length D(C) = r ∑ e_i − ∑ length Q[d_i].
~~~
On a nonzero pivot, multiplication by d_i identifies Q[d_i] with (d_i A∩B)/d_i B; zero source columns contribute nothing. Max is achieved at C=B^m, min at C=A^m. All intermediate integral lengths occur: choose the cancelled module along a composition series of Hmax. If Q has no torsion, none of this cancellation is possible, unlike when Q is killed by a pivot.

Even retaining a scalar length and both quotient rank flags does not recover the missing directions. Take A=R, B=π²R and t=diag(π,π²). Let C₁=B²+Rπe₁ and C₂=B²+Rπe₂. Each S has length one, each quotient image is zero, and each D has length two. Nevertheless
~~~text
D(C₁) ≅ R/π²                 D(C₂) ≅ (R/π) ⊕ (R/π).
~~~
The first chart can require one generator at precision two, the second two independent generators. For a rectangular matrix t=(π,0), A=R and B=πR, using C₁=B²+Re₁ or C₂=B²+Re₂ gives the same length-one zero-image traces but even the repair lengths differ: zero versus one. This last loss is the unobserved distinction between a nonzero pivot and a zero column.

[Finite replay](https://github.com/eliottcassidy2000/math/blob/b48378bd23a273d01f37b2d1e38b6a4258c68c00/04-computation/heraclitus_project11_interval_saturation_defect_replay_20261215.js) directly enumerates finite torus images for 6,840 cyclic trace generators, including the two Smith profiles. The proof above is integral and does not depend on that census.

## Use and nontransfer

For marked tensor or tournament translation, the product of label quotients only records the visible matrix map; the boundary read is the class of an actual lift of a kernel direction. This refines the “project, retain one height, compare” pattern in the [complementary pencil register](https://github.com/eliottcassidy2000/math/blob/5c74c2cdcf280256e5cb4583431a47fb8c220f48/research/heraclitus_witt_complementary_core_pencils_and_critical_pairs_20261215.md): one finite graph register actually recovers a hidden height, whereas one scalar filtration value need not recover a whole torsion module. The DVR composition length here is a separate local invariant, not the original arbitrary real-valued filtration valuation. Nothing asserts a common prime-independent lattice, integral lift of the full incidence bank, source-selected pivot, or global absolute-shtuka definition.
