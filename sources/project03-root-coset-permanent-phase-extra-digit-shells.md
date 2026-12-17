# Root-coset witnesses have a permanent phase, regardless of observation precision

The [clean root-coset fault law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6b1993bdec409767ea1f73699f3a2b784944f390/sources/project03-root-coset-shared-physical-time-fault-budget.md) gives exact recovery budgets at rank dp^k. Higher precision can expose [geometric valuation shells](https://github.com/eliottcassidy2000/absolute-shtuka/blob/218bf83a86a25ec378eb029befb5a52ac5349bc5/sources/project03-geometric-cluster-exact-extra-digit-witness.md), but cannot remove the d residue-coset phases.

Let ζ be the unique Hensel lift of a d-th root of order d in the residue field, with d prime to p. Use actual roots ζ^j g^i, 0≤j<d, 0≤i<p^k, where g=1+p^L, L≥2. Their largest Lagrange denominator valuation D equals (p^k−1)L+v_p((p^k−1)!), since distinct ζ-blocks have unit differences. At k=0 this is zero. Choose coefficients of the geometric Lagrange witness polynomial P_a, tensored with d^(-1)ζ^(-jc) in the j-register. The exact reading is
```
1_(n≡c mod d) P_a(g^n).
```
The tensor is primitive because P_a is monic and d is a unit. At target precision t multiply by p^(t−1). At any precision t+D+s the output has support only in phase c, and within c its visibility is the exact p-adic shell pattern of P_a. CRT gives every long p-adic time lift in every chosen phase.

For e wrong replies and h erasures every universal fixed bank therefore needs at least 2e+h+1 reads in each phase mod d, regardless of s. The last-unresolved-phase adversary also yields the adaptive lower bound d(e+1)+e+h: erase the first h queries, reply zero until all phases but one have at least e+1 replies, and take the remaining phase with e old zero replies. In that phase spend the next e replies on its witness and zero elsewhere. A witness response may itself be zero at a higher subcylinder, which can only lower the number of substitutions needed in the two candidate transcripts. At least one further reply is required to distinguish. For k=0, P_0=1 and the clean fixed and adaptive optima are exact even with arbitrary added digits, since a clean upper bank still works. For k>0 these are necessary conditions, not the full extra-precision optimum.

The two factors of the tensor forget information in different ways: residue phases are exact zeros at a different phase, while geometric shells hide only below a precision threshold. No assertion concerns the root decomposition in a particular Lean proof.
