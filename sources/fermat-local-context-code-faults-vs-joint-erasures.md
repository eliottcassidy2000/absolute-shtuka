# Faults and joint erasures on multiplicative contexts: the local nilpotent case

This is the nonreduced local counterpart of [the étale product trace-bank comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a49ca7b03d5aa9528cc67e023855599b47d1cd0b/notes/etale-product-trace-fault-banks-and-normalization-tax.md), extending [the uneven integral box criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/51fe33dc642c7cdd204951bca7d5ae4fee38e54a/sources/fermat-unequal-box-exact-context-mark-socle.md). A fault or erasure affects one complete marked function of all later products, not a single query inside that function.

## Exact ordinary distance at every scalar precision

Let R be a DVR, with residue field k of size q. Let A be finite free over R, and assume B=A/πA is local with residue k and socle S=ann_B(m) of dimension d. For any R-linear mark λ_i, one report symbol at precision n is the function b↦λ_i(ab) mod π^n of all contexts b. The minimum Hamming distance between these banks for distinct a mod π^n is precisely the minimum distance of the ordinary linear code
```
S → k^m,   s ↦ (λ̄_i(s))_i,
```
with distance zero if the map has kernel. Proof: choose a nonzero difference mod π^n and multiply it by a power of π to reach the last nonzero p-layer without creating any new nonzero report. The residual vector there generates a nonzero ideal of B; multiplication by some context takes it to nonzero S (use the last nonzero power of the maximal ideal). This again cannot create report support. Conversely a vector in S embedded in the last layer has contextual support exactly the indices where its evaluation is nonzero, since each context acts on S by its scalar residue. This proves equality.

Thus for δ=2f+u+1 (f wrong complete reports and u flagged erasures), the exact minimum number of arbitrary linear marks is the shortest length of a q-ary linear code of dimension d and distance ≥δ. **No normalization tax for local non-field B:** the vector 1 is independent of S, so every prescribed residual row on S extends to an R-linear λ with λ(1)=1. To see this integrally, lift a basis containing 1 and a basis of S to a basis of A and assign the marked values directly. When B=k is a field, d=1 and λ(1)=1 simply gives δ repeated reads, also optimal. This refers to arbitrary R-linear marks, not a restricted family of arithmetic trace weights.

### A sharp small-alphabet formula
For d=2 the exact count is **δ+ceil(δ/q)**. Nonzero rows are distributed over the q+1 projective row directions. Each nonzero message is killed by exactly one such direction; balance rows as equally as possible to give distance m−ceil(m/(q+1))=floor(qm/(q+1)). Zero rows cannot help. In particular for q=2 and one wrong mark, exactly five marks suffice: take the three binary directions with multiplicities 2,2,1. For example B=k[x,y]/(x³,xy,y²) has socle span{x²,y}; the five marks may all satisfy λ(1)=1. This differs from the four-component étale example, where a context separates components, whereas in the local socle contexts act only by one scalar.

## Joint erasure does not reduce to the socle code

Over B, for any r the minimum number of erased marks able to hide an r-dimensional vector space is
```
min over ideals J⊆B with dim_k J≥r of # {i : λ̄_i|_J ≠ 0}.
```
A subspace and the ideal it generates have exactly the same contextual support, because all products by contexts are already tested. Conversely choose any r-dimensional subspace in a minimizing ideal. Thus the criterion uses ideals of the whole residual box, not only its socle. For B=k[x,y]/(x³,xy,y²), use marks selecting x² and y. On the socle it takes two erased marks to hide two directions. In the full box, erase the x² mark and the two-dimensional ideal (x)=span{x,x²} is already invisible. This is a minimal simple obstruction to extending the ordinary distance proof to the whole joint hierarchy.

For monomial coefficient marks in the unequal box at residue precision, let U_α be the set of named marks reachable by a zero-surcharge allowed context from α. Each such context reads exactly that coordinate in that mark and no other coordinate can land on the same address under it. Erasing E hides exactly the coordinates with U_α⊆E, so the rth joint cost is min |⋃U_α| over r distinct α. With a context-weight cap simply delete edges beyond the cap; then the ideal formulation need not hold, but this monomial union formula still does. At higher precision the earlier surcharge formula gives the exact retained depth in each coordinate after the same erasures. Compare [Ramanujan's digit-lower Newton erasure sets](https://github.com/eliottcassidy2000/math/blob/5d35a4fa1c80e9229e68ddea4a01a401c5d81406/research/project11_digit_lower_selector_slices_exact_joint_erasure_ranks_20261215.md): the union principle is related, but the address sets here come from multiplication, not from evaluation supports. Neither result grants new reads inside the released Lean selector.
