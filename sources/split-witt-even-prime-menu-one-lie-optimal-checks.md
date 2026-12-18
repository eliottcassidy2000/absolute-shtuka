# One lie with an even-only determinant prime menu

In the [bounded-support squareclass readout](https://github.com/eliottcassidy2000/absolute-shtuka/blob/78ade56ddf5b68e2883d2bd9911b23f8d72421d0/sources/split-witt-determinant-one-lie-erasure-feedback-gap.md), impose one actual arithmetic restriction: fresh primes must split in the quadratic field of the product of **all** native generators (including −1 for the sign). Exactly the even-weight check masks remain available, since the product of the native Legendre symbols must be positive. Conversely reciprocity, CRT and Dirichlet still realize every such mask at infinitely many fresh primes. The n native bits are observed once; a flag may erase a native or a later prime report.

Let k be the least integer with 2^k≥n+k+1. For n≥3 and one wrong binary report with no erasure, both the fixed and feedback extra-check budgets are exactly

    k + 1_(n=2^k−k−1).

For n≥4 and one wrong report plus one flagged erasure, the **feedback** extra-check budget is exactly one more than that. For n=3 one lie and one erasure are impossible: complementary messages have identical allowed checks and differ in only three native positions, so erasing one makes the remaining native answers confusable with one lie on either input. For n≤2 the same obstruction already defeats one-error correction without erasure. The fixed one-erasure budget is not claimed here.

## Why even the adaptive strategy loses one slot at saturation

Normalize by the native transcript. Candidates are the all-consistent baseline (one lie still available) and n single-coordinate flips (the lie already spent). In a first parity of weight m, the agreeing branch has future transcript weight n−m+r, with r total check slots including the current query. The other branch has m+1 candidates that have spent their lie (including the baseline if this answer was the lie). Thus with r slots, a necessary first split is

    n+r−2^(r−1) ≤ m ≤ 2^(r−1)−1.

At unrestricted saturation n=2^k−k−1 with r=k, both sides equal 2^(k−1)−1, which is odd. The even menu forbids it. For the non-saturated case the fixed construction below gives the matching bound; at saturation, the same construction with k+1 checks suffices. If one erasure is allowed among the fresh prime reports, erasing the first check gives the lower bound one higher; for the upper bound repeat any erased fresh parity at a different eligible prime.

## Fixed no-erasure construction

Write r for the proposed redundancy. In systematic parity-check form [P | I_r], the n data columns must be distinct nonzero nonunit vectors, and their XOR must be zero to make each row of P even. Let H=F₂^r minus 0 and the unit vectors, J=(1,…,1). The XOR of H is J. It suffices to omit m=|H|−n>0 distinct vectors from H whose XOR is J. For the r and n in the asserted budgets, m≤2^(r−1)−1.

For r≥5 the following construction covers all such m. There are 2^(r−1)−r−1 whole complement pairs {v,v+J} in H. For m≡2 mod 4 use m/2 such pairs. For m≡1 mod 4 start with the singleton J. For m≡3 mod 4 start with the three vectors e₁+e₂, e₁+e₃, J+e₂+e₃. For m≡0 mod 4 start with the four vectors J, e₁+e₂, e₁+e₃, e₂+e₃. All starters have XOR J, and in the last three cases the remaining cardinality is a multiple of four; fill it with an even number of whole complement pairs avoiding those starters. At most three whole pairs are used by the starter; for r≥5 the stated range leaves enough. For r=4 the same rules handle m=1,…,6 directly (there are three whole complement pairs). The r=4,n=4 exception can use two whole complement pairs as the four *retained* columns. For r=3,n=3 omit J. This proves existence with the exact number of checks.

## A native erasure costs no additional penalty beyond the one already proved

Translate by a baseline that fills the erased coordinate, indexed 0, with zero. The candidates are 0 and e₀ with their lie unspent, and e_i,e_i+e₀ (i≠0) with it spent. First ask an even mask containing 0, for example {0,1}. In either answer branch there is one baseline whose lie is unspent. Relative to that baseline the spent alternatives form the basis

    e₀,   f_i=e_i+1_(i belongs to the first mask)e₀   (i≠0).

The query restriction in this basis is precisely that an **even** number of the n−1 f_i be queried positively; the e₀ alternative is unconstrained. Indeed the all-ones difference J equals Σ_(i≠0) f_i because the first mask had an odd number of non-erased coordinates.

There are now k check slots available (one fewer than k+1). Choose m=max(2,n+k−2^(k−1)); hit m alternatives, counting e₀ among them if and only if m is odd. For n≥4 this hits a nonempty proper even subset of the n−1 constrained alternatives: for k=3 check n=4 directly; for k≥4 use k≤2^(k−1)−4. The same branch inequalities as above hold. Each branch now has at least one **absent** constrained alternative, whose virtual parity value can be set freely to balance every later physical query. Hence remaining reports may assign arbitrary answer strings to the surviving alternatives. In the spent-only branch, distinct strings suffice. In the branch with one unspent baseline, give the baseline one string and assign the spent alternatives distinct strings outside its Hamming ball of radius one; exactly the branch inequality ensures they fit. This finishes in k+1 checks after a native erasure, enough in both the saturated and nonsaturated cases.

For example eight native bits still need four even checks clean and five with an erasure, but eleven native bits need five clean and six with an erasure. This is a restriction on selecting primes for the global squareclass register; it is not a realization of the full local frames or absolute descent.
