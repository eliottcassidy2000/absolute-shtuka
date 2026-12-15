# Project 11’s head lift can pool cheap reads before taking the homogeneous output

The [single-read Lucas calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a726caa34fa60c929d9e66ae6454bf64ce3626d7/sources/heraclitus-project11-homogeneous-head-lift-Lucas-precision-sharp-20261215.md) is exact for the quantified predicate as written. The actual downstream derivative-ideal composition has more room: it can consume a sum of low Hasse reads. The resulting local improvement can be arbitrarily larger than the precision of an individual read. This is an unformalized source refinement, not a fresh Lean build or a change to the released bound.

## Exact test for a finite constant-coefficient pool

Write the head-supported homogeneous polynomial of weight γ as
```
G(x)=Σ_β x^β G_β(U),    U_i=x_i^(q_i),  0≤β_i<q_i,  q_i=p^(m_i).
```
For a derivative cost b take every low index α with Σ α_i/q_i=b. In column α, put G_α in the base block; put binom(α+r,α)G_(α+r) in residue block r>0, with out-of-box or absent entries zero. Expand each polynomial entry by the named powered monomials so this is an ordinary finite matrix over the field. Call the base rows B and the other rows A. A pool λ produces a nonzero pure powered-head output exactly if
```
Aλ=0,   Bλ≠0,
```
equivalently rank([A;B])>rank(A). Its output is then homogeneous of ordinary powered-head degree γ−b. This is the exact least-cost test for pools of the displayed reads. For a mixed-cost pool applied to a homogeneous G, terms at different costs have different homogeneous output weights, so each surviving nonzero pure component comes from one of the equal-cost blocks. They cannot help one another cancel a nonbase term.

There is no improvement if the occupied G_β are linearly independent over the coefficient field: at any fixed output residue, the contributing β=α+r are distinct, so none can cancel. A column with nonzero base and zero contamination must already be present. On a single monomial no pooling helps, so the uniform sharp worst-case cost in the single-read result remains sharp for pools. Extra information about the actual G is required for a uniform saving.

## A separation at every prime and every head depth at least two

Let q=p^m with m≥2, and use two equal-depth heads. Put
```
G = x^(q+1) + (x−y) x^p y^(q−p).
```
It is homogeneous of weight 1+1/q. The base-containing low remainder (1,0) is Lucas-dominated by (p+1,q−p); both high remainders have cost 1+1/q, and they are maximal. Thus the cheapest single pure read costs 1+1/q and yields degree zero. But the first direction ∂_x+∂_y kills (x−y) and the pth powers x^p,y^(q−p), and sends x^(q+1) to x^q. The pool costs exactly 1/q, and the powered output has degree one. It cannot cost less: cost zero is the original nonbase G. The ratio is q+1. Equivalently this is the first coefficient of a common head increment (x,y)↦(x+h,y+h), not a single named multi-index of the existing predicate. Direct Lucas replays agree for eight prime/depth choices p=2,3,5,7 and m=2,3.

## Which released interface needs to change?

The literal [M00775:64–68](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M00775.lean#L64-L68) returns one derivative address. A pooled result is not a proof of that predicate with the cheaper budget. However, the [M04806 consumer, lines 93–101](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M04806.lean#L93-L101) uses that address only to get a derived polynomial inside a final derivative ideal by composition. The [M29515 composition and monotonicity](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M29515.lean) already give this term by term: from G∈I_c(Q), each D_αG with cost ≤b lies in I_(c+b)(Q), hence their constant-coefficient linear combination lies in exactly the same ideal by addition and scalar multiplication. There is no sum-of-probe-weights penalty in this membership argument. The other consumer requirements (nonzero, pure powered heads, homogeneous degree bounded by γ) are precisely the rank test.

Thus a derived-ideal version of the head-lift input is sufficient for this consumer without altering the preceding extraction and descent. It remains to inspect whether a **source-generated** G ever has the needed base-versus-contamination rank gap below its best single read; the displayed homogeneous G is a model separation, not an assertion about that extracted G. The uniform bound cannot be lowered merely by adding the pool option. No effective Roth constant, global prime gate, or common higher lattice has changed.

The [named Hermite translation](https://github.com/eliottcassidy2000/translations/blob/9c4e9c73211b85a1acdc8a00aaa31c17f53b47d5/absolute-shtuka/heraclitus_split_budget_to_hermite_puncture_20261215.md) keeps the desired final coefficients visible; the [first-return selector dossier](https://github.com/eliottcassidy2000/each-problem/commit/3881bd6d7d5d7a3199703615b2370ade376d001b) separates feasible marked reads from a summary budget; the [pure-head diagonal repair](https://github.com/eliottcassidy2000/abstract-structures/blob/215b691393f3523cc4bd5a046518b34a3061cf01/abstract-concepts/pure-head-witt-jet-modulo-powered-base.md) is a different place where preserving the observer, rather than the literal expression, changes what must be paid for.
