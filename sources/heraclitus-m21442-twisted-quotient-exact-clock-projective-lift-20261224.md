# M21442/w355072 retains an exact clock and homogeneous projective coefficient lift

2026-12-24. Followed the downstream consumer of [M85859/w776160](https://github.com/eliottcassidy2000/absolute-shtuka/commit/fe5273c1ac98c7f2d84b392d50e2126c452f0cb0). The pinned reading-edition index [Edition/Index/AdditionalResults.tsv](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/4519bc8ca7e223b48dbb5d26e9d5467464bdf840/Edition/Index/AdditionalResults.tsv) maps ChowFormsAndQuotientExtraction to M21442 in projects 01/04. The actual proof is [original M21442 L318–354](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M21442.lean#L318-L354), matched against [reading edition L324–360](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/4519bc8ca7e223b48dbb5d26e9d5467464bdf840/Edition/P/AdditionalResults/C/ChowFormsAndQuotientExtraction.lean#L324-L360). Additional source declarations checked: [M24136/w953023 L1115–1125](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M24136.lean#L1115-L1125) and [M98927/w828026 L748](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M98927.lean#L748). This is an actual proof consumer, not a keyword-only association.

## 1. What the proof constructs and which marks the statement forgets

Original w581393 = exists_quotient_of_chow_form. Given an algebraically closed extension, generic source point y, actual algebra automorphism tau satisfying tau(y)=ell F(y), ell nonzero, normalized irreducible incidence/Chow polynomial in coefficient tuple c (one coefficient 1), and relative transcendence hypothesis, it produces Quot Q with Q.b=1, Q.m=m, Q.D=bihomogeneousJoinIdeal(y,q), generic q, q's projective ratio field exactly k(c), and all q_i in k(c).

In w355072 = exists_quotient_of_twisted_iterate, the premise is tau(y)=ell F^b(y). The proof first applies w581393 to S_b, then w953023 clears a common nonzero denominator by choosing one denominator per coordinate and multiplying them all, giving polynomials P_i(X) over k and t nonzero with P(c)=t q. It then uses generic nonvanishing and Q.scale to return a nonzero coordinate and D≤defectIdeal(y,P(c)); w776160 maps Q back to a quotient of S. The published statement requests only Q.m=m and the incidence inclusion at the nonzero coefficients. In its proof the Q.b=1 and equality of ratio fields are literally destructured as discarded underscores. No additional arithmetic hypothesis is needed to retain these data.

## 2. Strengthened mathematical output under identical hypotheses

Let q'=P(c). Because Q from the S_b application has exponent one, w776160 produces Q' of S with
    Q'.b=b, Q'.T.d=S.d^b, Q'.m=m.
All unaffected quotient fields remain literally the same. Since q'=t q and t≠0, projective ratios are unchanged, so
    k(embed2 q')=k(range c).
The generic predicate w828026 is defined on homogeneous P by P∈I iff aeval(q,P)=0. Nonzero scaling multiplies that evaluation by t^deg(P), preserving its zero set; therefore q' is generic on Q'.T. Moreover w382984 = bihom_ideal_smul (in M98927, with both scalars nonzero) preserves the bihomogeneous join ideal, so
    Q'.D=bihomogeneousJoinIdeal(y,q').
In particular the original weaker incidence inclusion still holds.

We can additionally take all coefficient polynomials P_i **homogeneous of one common degree** without altering the tuple at c. The hypothesis already supplies a named coefficient c_j=1. Let D0 be the maximum total degree of the finitely many P_i; replace each monomial a X^gamma in each P_i by a X^gamma X_j^(D0−|gamma|). These homogeneous polynomials of degree D0 evaluate identically at c, including any zero polynomials. They define a map on the coefficient projective chart wherever at least one output is nonzero; the actual marked c belongs to this domain. This is an exact denominator-cleared homogeneous realization at the given point, not uniform global absence of a base locus.

Thus w355072 mathematically supports a strictly more informative conclusion: exact source clock b, exact target degree, exact ratio-field equality, generic target point, exact bihomogeneous incidence and common-degree polynomial carrier, all together. This is a proof-level refinement of the actual witness construction, not a newly compiled Lean theorem. No numerical bound on D0, no functorial choices of denominators, and no global absolute-shtuka object are supplied.

## 3. Remaining dependency

The next specific source node after w355072 in M21442 is w264725 and the transfer family w828956 (zero iff all selected specializations), w135974 (ratio relation), w541485 (normalization), w940169 (incidence vanishing), w998439 (relative transcendence). Need identify how the actual hypothesis w264725 is constructed and whether it preserves a named coefficient chart. This matters because the present stronger witness can only be specialized on its nonvanishing chart, not by silently discarding the first coefficient and all denominator marks.

Related prior source result: [M85859 time-clock quotient inverse and dense-return invariance](https://github.com/eliottcassidy2000/absolute-shtuka/commit/fe5273c1ac98c7f2d84b392d50e2126c452f0cb0) establishes which clock changes preserve the formal Quot records; this pass demonstrates the actual consumer already picks the precise clock rather than an arbitrary multiple. No claim of recovering the unpublished universal definition or solving a conjecture.
