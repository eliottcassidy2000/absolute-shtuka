# Exact fault banks for étale product-context traces

Extend the [minimum trace-bank theorem](https://github.com/eliottcassidy2000/math/blob/c814d9661da7340ab29f1a490b174008cb351605/research/absolute_shtuka_witt_order_minimum_trace_marks_arbitrary_etale_socle_20261215.md). Its pure existence bound prices one noiseless bank. We retain the same order and all its future product contexts, and let a fault corrupt or erase **one entire named trace mark**, meaning its function of the future input. We do not price a model in which only individual queries within that function are read or corrupted.

Use the same A_n, top surviving p-torsion S, and head E=∏E_i. Write b_i=dim_{E_i}S_i and b=max b_i. A mark induces one E_i-linear row f_{li} on each S_i; every prescribed system of rows can be lifted by the same trace-perfectness argument as the noiseless theorem. For each component i, let C_i⊂E_i^m be the code given by the m rows on S_i. If a component map has kernel, assign that code effective distance zero.

## Exact fault reduction

The Hamming distance between full lists of m marked context functions, minimized over distinct elements of A_n, is exactly the least of the component distances. Indeed multiplication of a nonzero difference by successive p's until it lands in S cannot increase its support across marks, by linearity. Thus the minimum can be tested on S. There, using the head idempotents and their field multiples, mark l vanishes on all future contexts exactly when f_{li} vanishes on the difference in every component i. The mark support of a sum of separate components is the union of their supports (no cross-component cancellation survives individual context tests). Its minimum is realized in an individual component. Errors e and flagged erasures u are therefore corrected exactly when this minimum is at least δ=2e+u+1.

For each component Singleton gives m≥b_i+δ−1 so the whole bank needs at least b+δ−1. If every residue field has at least b+δ−1 elements, Vandermonde rows on that many distinct centers in each E_i attain it simultaneously. More strongly, after any fixed t whole-mark erasures the ambiguous subspace inside S has K-dimension exactly
```
Σ_i [E_i:K] max(0,b_i−m+t)
```
for this bank, since every surviving set of evaluation rows gives the same truncated Vandermonde rank. The statement is about the top layer only, not the size of the entire residual ambiguity over R.

Normalization can also be kept in this large-field construction whenever there are nonzero c_i∈E_i with ΣTr_(E_i/K)(c_i)=1. Choose the head idempotent as the first basis vector of each S_i; multiply each component's Vandermonde rows by c_i, so their first columns are constant and the trace of each lifted mark is 1 modulo p. Divide the lift by its unit trace to get exact trace one without changing the residual rows. Such c_i always exist except when K=F₂ with all E_i=F₂ and an even number of components (as in the noiseless theorem's argument). Even independent field choices for the Vandermonde centers work: their names are the mark labels, not presumed geometric correspondences.

## Exact binary normalization tax at b=1

Suppose K=F₂, every E_i=F₂, and every b_i=1. Write c for the number of components. Each unrestricted mark is a binary row of seen components; a trace-one mark must have odd row weight. With odd c, the all-ones row repeated δ times is optimal. If c is even, each row misses at least one component, so m(c−1)≥cδ is necessary for every component column to have weight at least δ. It suffices: omit exactly one component per row in round-robin order, so every column is omitted at most ceil(m/c) times. Thus the exact trace-one cost is
```
m_min = ceil(c δ/(c−1)).
```
For c=2 this doubles the unrestricted cost δ, even though all future product contexts are unchanged. For c=4 and one wrong mark (δ=3), four normalized marks suffice and three cannot. The round-robin bank also has a simple joint erasure hierarchy: the first hidden top-layer direction occurs after m−ceil(m/c) erased marks, but two independent directions can be hidden only by erasing **all** m, since a surviving row misses at most one component. The nominal rank c cannot predict this distinction. Replay checked binary constructions and all their erasure patterns for c≤6, m≤8.

## Archives and source boundary

[The digit-lower joint-erasure staircase](https://github.com/eliottcassidy2000/math/blob/5d35a4fa1c80e9229e68ddea4a01a401c5d81406/research/project11_digit_lower_selector_slices_exact_joint_erasure_ranks_20261215.md) motivates testing the whole marked ambiguity, rather than only the known rank; the basis here is a component score, not the selector's Newton basis. [The permanent-slot erasure atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/4746a7014c72d1484ad1ae67e2b94e333f3fefdc), [projected erasure dictionary](https://github.com/eliottcassidy2000/translations/commit/a17cf25966ee3e9a063f535680cbf243a7511442), and [radix probe prices](https://github.com/eliottcassidy2000/each-problem/commit/82c3f1d6eb86fcb4dcf777620c470a0530fac0ee) suggest preserving the unit of erasure. [The numerology one-mark norm/trace split](https://github.com/eliottcassidy2000/numerology/commit/6c29e57bf7ee922381d2f11df1cf4db7a3625005) is a different occurrence, not this bound. The original [coefficient-functional seam](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/785fd7a2210a7948128a70d9078ca02b55a98150/Edition/P/Elimination/W/WittEliminationScalarDescent.lean) supplies no such bank or fault model. No identification with the released layout, nilpotent box, or cross-prime comparison is implied.
