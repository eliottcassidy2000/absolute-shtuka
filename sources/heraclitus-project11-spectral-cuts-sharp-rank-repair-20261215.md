# Project 11: exact spectral cuts, and what rank-only cuts lose

**Scope.** This checks original archive dependencies and proves a separate finite-dimensional rank-completion theorem. It neither rechecks the full Lean project nor reconstructs an absolute shtuka. In particular, the example does not contradict any zero-defect commutation claim in Project 11.

## Source and symbol ledger

Read the exact `Arithmetic/project-11/src/P/` versions from the [MIT archive, Arithmetic part 10](https://math.mit.edu/~drew/alpoge-anon-claude/source/Arithmetic_part10of14.tar.gz). Archive SHA-256: `2806b4b5ab3f7917e134ec6f0e3a9e38f3cd87bc96474a455afed7efe46a40bc`.

- `M49463.lean` SHA-256 `8c552ff19325cadb047797294fbc63ec69f6b5ae5705c91ced5da8e66f9b9ec9`. Lines 60–79: `w516254` splits a cancelling subspace into its intersections with the first closed cut and the join of opposite cuts **strictly** above the negated threshold. It uses non-atom cuts approaching from the left, left continuity (`M95519:87`), and complementarity (`M17602:38`), rather than assuming closed cuts at an atom are complementary. Lines 81–100: `w832482` is the square-weighted summability of floor-cell masses.
- `M41338.lean` SHA-256 `6bb9b0c0c009e82b0d835fa54b1c8017ede275d205900bd5b2fd88ddba8e17d8`. Lines 65–74: the grid is a labeled family of orthogonal idempotents with supremum of images the whole space and square-weighted summable image lengths. Lines 429–446 (`w931247`) construct it with the strict opposite cuts. Line 441 supplies the floor-mass summability; line 446 uses `w516254` to prove every grid projector preserves the cancelling subspace. The comparison with the opposite **closed** cut at lines 442–444 is asserted only under the stated zero-atom condition.
- `M14511.lean` SHA-256 `dd6a941f3362fb7b84a2f69ee2cc2646c464c84cd2f6e110398e51dd13c56aaa`. Lines 75–108 turn both real closed rays into a test for all Borel cells, tracking complements; lines 135–144 translate stability of both images of a complementary idempotent pair into exact commutation; lines 146–156 transfer stability from rays to cells. Operator rank here is real image length (`P.M09775:24`, and `P.M41338:48`), not necessarily ordinary integer rank.
- One downstream theorem really consumes this information. `M39365.lean` SHA-256 `ea1aa88c090cf3d1ad43c25649f11bda7504c3c3aa5b27641c0cb08a3438f3cd`, lines 176–184 and 282–286: `w233240` uses `w457093` to promote both exact ray-stability tests to all Borel cells; `w303348` then uses `w839227` on each fiber and its complement to get commutation with the functional-calculus operator. Lines 310–328 also show exactly where the floor masses enter a rank-summable torus grid.

The [reading crosswalk](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/commit/e8ce989f6900c425d5b8cb79a92552e5a9976729) presents the four cut declarations from `M49463` and seventeen fiber/spectral declarations from `M14511`. At [checked upstream head](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/commit/c46aca53af1b65a29ed7dd959f758412b991f09e), `SpectralRank.lean` packages supporting material from `M09775` and `M41338`; it is not a second independent source proof. This audit matched source bodies and callers; it did not run Lean.

## One cut: exact repair rank

In a finite-dimensional split model write $P$ for a named spectral cut and $Q=1-P$. For any $T$, put $b=\operatorname{rank}(PTQ)$ and $c=\operatorname{rank}(QTP)$. Then $[P,T]$ has rank $b+c$, whereas the least rank of $T-S$ over $S$ commuting with $P$ is **$\max(b,c)$**. The prescribed off-diagonal blocks give the lower bound. For $r=\max(b,c)$, factor each off-diagonal block through $K^r$, say $PTQ=U_PV_Q$, $QTP=U_QV_P$. The product with block column $(U_P,U_Q)^t$ and block row $(V_P,V_Q)$ is a rank-at-most-$r$ correction with exactly those two off-diagonal blocks. No assumption on the field is needed.

## Simultaneous cuts: same ranks, an almost twofold repair gap

Take $N$ ordered atoms $V_i$ of common dimension $d>0$. Let $T$ take $V_i$ isomorphically to $V_{\sigma(i)}$ for a permutation $\sigma$. The smallest rank change making $T$ commute with every atom projection (equivalently all prefix cuts) is $d(N-c(\sigma))$, where $c(\sigma)$ counts all cycles including fixed points. Any correction is $T-S$ with $S$ block diagonal. On a cycle, the kernel coordinates satisfy $x_i=T_i^{-1}S_{\sigma(i)}x_{\sigma(i)}$; hence any one coordinate determines the whole tuple and kernel dimension is at most $d$. Give each block an identification with $K^d$ and take the matrix of $S_{\sigma(i)}$ to equal the matrix of $T_i$ in those identifications. The kernel then consists of one common coordinate on each cycle. Fixed point blocks may stay untouched.

Now use $N=2m$ atoms ordered as one shore then the other, and require every arrow to exchange shores. At every prefix of length $j$, both directional ranks are exactly $d\min(j,2m-j)$, independently of the permutation. At every singleton both ranks are $d$; all floor masses are identical. Nevertheless the repair rank takes **every multiple of $d$ from $md$ through $(2m-1)d$**. Make one shore-to-shore matching the identity and let the return matching have any cycle count from $1$ to $m$. For four one-dimensional atoms the two-swap and four-cycle repairs cost $2$ and $3$ although all the supplied ranks agree. This is a positive-defect failure of a scalar summary, not a failure of the original exact test.

For this transport class, one way to restore the lost information is to probe two-atom cuts. Put $r(A)=\operatorname{rank}((1-P_A)TP_A)/d$, the outgoing count. Then
$$
r(\{i\})+r(\{j\})-r(\{i,j\})
=\mathbf1_{\sigma(i)=j}+\mathbf1_{\sigma(j)=i}.
$$
The two pieces of transport canceled by putting both atoms on one side are exactly the named arrows between them. The resulting undirected multigraph gives the cycle count by its connected components, including isolated atoms. The directions, individual transports, and a general non-permutation operator are not reconstructed.

**Transfer boundary.** A labeled cut family in the source keeps subspaces and idempotents, not merely lengths. The finite calculation explains why carrying both directional **ranks** through the cut atlas, even supplemented with all atom sizes and all single-atom ranks, is not a quantitative substitute. Named tests that isolate pairs are an exact transfer only in the invertible block-permutation model. This is related to the previous [quotient interval audit](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1401301dfa13171dc48dc118a42e86e8e397d2d8/sources/heraclitus-project11-quotient-interval-exact-saturation-defect-20261215.md): dimensions alone need not retain the named operation.

Replay checks all 512 binary three-dimensional operators for a two-by-one cut, all 5,913 permutations on up to seven atoms, and 35 same-ray-profile constructions.

[Independent finite replay](https://github.com/eliottcassidy2000/math/blob/8e70944cb56b0291cf4efbadb1c78c358c60d981/04-computation/heraclitus_cut_rank_and_cyclic_affine_replay_20261215.cjs).
