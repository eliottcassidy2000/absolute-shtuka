# w497078 / exists_quotient_on_nonsparse_set: the proof retains unconditional projective coefficient descent

2026-12-24. Original [M21442 L491–end](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M21442.lean#L491), w497078, and [reading edition L495–end](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/4519bc8ca7e223b48dbb5d26e9d5467464bdf840/Edition/P/AdditionalResults/C/ChowFormsAndQuotientExtraction.lean#L495), exists_quotient_on_nonsparse_set. Main still equals 4519bc8 on check. Previous dependency w402487 at M21442 L412–490 supplies unconditional v343061 q ⊆ E u; source original last line explicitly uses this very same witness for both weaker outputs. 
   
The wrapper w497078 advertises for each u∈s' a q≠0, Q.D contained in defectIdeal, every ratio algebraic over E u, and **conditional** ratio inclusion when S.GeneralPosition2(w u). But in its final proof:
    obtain ⟨q, w087246, w105579, w358612⟩ := w810668 u hu
    exact ⟨q, w087246, w105579, fun a ha => w351357 (w358612 ha), fun _ => w358612⟩
the variable w358612 is unconditional ratio inclusion. Therefore replacing the last conjunctions by "v343061 q ⊆ E u" is justified by the existing extracted proof term. Reading edition identical: hMemOfMem witnesses unconditional "embed2 q ⊆ E u". A minimal strengthened version ends:
    obtain ⟨q, w087246, w105579, w358612⟩ := w810668 u hu
    exact ⟨q, w087246, w105579, w358612⟩
with the corresponding strengthened conclusion. This is source-proof inspection, not a compiled patch; no assertion that arbitrary q from the weaker existential satisfies inclusion. It strengthens the existential witness.

## Exact finite selection budget
The independent bounded-Chow source is w887798 **in M21442 itself** (not M24136): follows w441410 bounded nonzero auxiliary polynomial, then w917728 normalized Chow form over relative algebraic closure of E. Divisibility bounds totalDegree C≤B by P, irreducibility from source; the coefficient lies in E⊔adjoin k(ratios w) via hC.v049065 and is algebraic over E via hC.v509008; explicitly the relative-algebraic-closure premise w005232 returns it to E. This is a genuine coefficient-field descent step, not a bare transcendence degree bound.

Let r=|S.ι|, n=(m+1)r, N=binom(B+n,n) (number of monomials of total degree ≤B in n variables). The actual w836889 finite pigeonhole selector works over M.powerset × M × S.ι, raw cardinal rN2^N. Every realized tag (t,α,i0) satisfies α∈t because cα=1. There are exactly r N 2^(N−1) such combinatorial tags (N≥1), choosing α, any subset of remaining monomials and coordinate i0. This halves the literal worst chart bank without any irreducibility or Chow multigrading hypothesis. Restricting to this subtype before the finite negligible-ideal argument gives the same non-negligible fiber. No numeric positive-density conclusion follows from non-negligibility alone. For a finite weighted sample with every source witness available, a deterministic choice of tags yields one weight ≥total/(rN2^(N−1)), but transferring a lower density to actual infinite s' requires a quantitative definition/stronger hypothesis. The existing proof only needs finite union closure.

## Semantic distinction
The source names v159054 the transcendence degree of the adjoined field, embedded projective ratios v343061, and w001567 kernel ideal. The reading-edition label translateWitt alone does not create a Frobenius equivalence. A common tag pins support and normalized coefficient but does not give one global compatible family across all indices; w402487 still extracts a non-negligible subsequence and fixed b. No construction of absolute shtuka, no Lean build, no independent global theorem verification.

Next dependency: w441410 bounded auxiliary polynomial existence and its degree cutoff proof (in M21442/imports); then w917728 normalization and incidence dimension. Compare actual source and reading edition names before moving.
