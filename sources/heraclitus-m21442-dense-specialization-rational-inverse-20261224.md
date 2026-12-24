# M21442/w402487: simultaneous specialization preserves the whole normalized coefficient field on one chart

24 December 2026. Followed the actual next downstream edge of [M21442/w355072 exact-clock and projective lift](https://github.com/eliottcassidy2000/absolute-shtuka/commit/e736d7a952d1835c2047594a447d36a7fe53a325). Current reading-edition head remains 4519bc8ca7e223b48dbb5d26e9d5467464bdf840. Its [index](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/4519bc8ca7e223b48dbb5d26e9d5467464bdf840/Edition/Index/AdditionalResults.tsv) maps these original files to ChowFormsAndQuotientExtraction and ChowFormTransportAndDegreeBounds.

Source and reading-edition crosswalk, read in both:
- [M21442 L355–411](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M21442.lean#L355-L411), [reading L362–412](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/4519bc8ca7e223b48dbb5d26e9d5467464bdf840/Edition/P/AdditionalResults/C/ChowFormsAndQuotientExtraction.lean#L362-L412): w264725 joint evaluation-kernel equivalence, w828956 single-space vanishing, w135974 ratio relation, w541485 marked normalization, w940169 incidence vanishing, w998439 relative transcendence lower-bound transfer, w968433 vanishing-ideal inclusion under polynomial coefficient substitution.
- [M21442 L412–490](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M21442.lean#L412-L490), [reading L414–494](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/4519bc8ca7e223b48dbb5d26e9d5467464bdf840/Edition/P/AdditionalResults/C/ChowFormsAndQuotientExtraction.lean#L414-L494): w402487 = exists_quotient_on_dense_set. Obtains non-negligible family of specializations and quotient Q, with field of ratios contained in E_u. It calls w591694 then w355072.
- [M24136/w591694 L809–856](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M24136.lean#L809-L856), [reading countable_reduction L815–859](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/4519bc8ca7e223b48dbb5d26e9d5467464bdf840/Edition/P/AdditionalResults/C/ChowFormTransportAndDegreeBounds.lean#L815-L859): Noetherian prime-chain stabilization, positive shift overlap w838750, removal of negligible exception sets, second joint-chain stabilization, and generic field realization with equal individual kernel; last clause hnl: each generic nonvanishing relation vanishes on only a negligible subset of the paired family. This is stronger than the bare intersection-of-kernels condition. The specialization theorem uses the negligible ideal's monotonicity, finite-union closure, and shift invariance, not an assumed countably complete filter.

## Stronger pointwise ratio-field equality

Use the exact witness of w355072 already recovered in the preceding note: with coefficient tuple a (marked a_alpha=1), the generic polynomial output P(a) has nonzero coordinate i and
```
k(P_j(a)/P_i(a) : all j) = k(a_gamma : all gamma).
```
Its quotient b is exactly the positive shift b and target degree is S.d^b. On the non-negligible family supplied by w591694, every generic polynomial identity holds at each paired specialization; every generic nonzero polynomial is zero only on a negligible subset by hnl. These conclusions apply to the coefficient coordinates alone via rename into the joint coordinate ring.

For each of the finitely many normalized coefficient coordinates a_gamma, choose polynomials A_gamma, B_gamma over k in variables indexed by j, satisfying
```
a_gamma = A_gamma(r)/B_gamma(r), r_j=P_j(a)/P_i(a),
B_gamma(r) != 0.
```
Clear powers of P_i using one common sufficient degree for the numerator and denominator. This yields polynomials N_gamma(X), D_gamma(X) in the coefficient tuple, D_gamma(a)!=0 and a_gamma D_gamma(a)=N_gamma(a). For every specialized c_(u+b), all of these identities hold by w264725 because they are polynomial. Define the single chart guard
```
G(X)=P_i(X) product_gamma D_gamma(X).
```
It satisfies G(a)!=0 in the generic field. Thus by hnl the indices for which G(c_(u+b))=0 are negligible. Removing that single zero set and shifting the remaining non-negligible set by b leaves a non-negligible subset of the original s: if the complement were also negligible, their union would contradict hs'. All original incidence and field-containment conclusions still hold on this smaller set by the source w402487 proof.

For each surviving n=u+b put q_n=P(c_n). Then every q_n coordinate is polynomial in c_n, the marked q_n,i is nonzero, and clearing denominators back gives the actual normalized c_n,coordinate as rational functions in q_n,j/q_n,i. Hence, for every n in this one non-negligible family,
```
k(v343061 q_n) = k(range c_n) <= E_n.
```
This is stronger than the source's containment alone and is a single common finite rational inverse on a marked chart. It is a birational coefficient-chart reconstruction, not merely equality of transcendence degrees, and does not require a new infinite family of tests. The homogeneous P_i of the preceding note can be used without change because the named normalization is one at every admitted n by h.

## Boundary and next node

Pointwise genericity of q_n, preservation of transcendence degree, or a countably simultaneous list of all nonzero polynomials does not follow. For a simple countermodel over Q, let a=t transcendental and specialize at c_n=n, with generic kernel zero; each nonzero one-variable polynomial has finitely many zero specializations, yet all c_n have transcendence degree zero. Every *finite* bank of nonzero polynomials survives cofinally. Thus the recovered finite rational inverse is a genuine finite chart statement, not a uniform genericity or adelic gluing theorem.

The next source consumer is w497078 = exists_quotient_on_nonsparse_set (original M21442 L491 onward / reading L495 onward). It selects a common finite monomial support and normalization using w836889, obtains bounded-degree Chow forms via w887798, and calls w402487. Need check the exact degree bound and how the recovered ratio field relates to the chosen support normalization under its algebraic-closure premise. The next pass should follow w887798 in M24136 and the determinant/rank hypothesis, retaining finite support and chart separately.

Archive bridges: [numerical divisors' field of definition before specializing Frobenius](https://github.com/eliottcassidy2000/math/commit/530e9de5f830c9d1ba4621d19f7a72619f9bdb0f) likewise fixes finitely many data before specialization; [eight-plane marked normal-chart denominator obstruction](https://github.com/eliottcassidy2000/math/commit/0d0045817b2c2e21935f2e2fe17a03bfc68e30dd) demonstrates that the finite chart matters; [cyclic Pascal inverse and exact coordinate erasures](https://github.com/eliottcassidy2000/math/commit/8ebdd8cf0970f950db6716af72241223d9c3bf7c) keeps a named inverse bank distinct from the global carrier. Exact algebraic proof-level refinement of the indicated Lean witness, not a compiled Lean extension or a definition of global absolute shtuka.
