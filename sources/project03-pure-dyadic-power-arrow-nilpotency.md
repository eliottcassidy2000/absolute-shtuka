# Pure dyadic power towers: exact nilpotency and arrow lags

The [quartic group table](https://github.com/eliottcassidy2000/absolute-shtuka/blob/157e33cd18c14ab334b75b0f174bb23739097fc2/sources/project03-local-arrow-tangent-characters-and-quartic-groups.md) extends to e=2^a for all a≥1. For K=Q₂(π), π^e=2, consider the subgroup of the stabilized arrow image whose genuine centers are the two arrows π↦±π. This subgroup is always defined and split.

The different exponent is d=(a+1)e−1, from eπ^(e−1). At a sufficiently deep base modulo 2^m (e.g. m≥2a+3), the split arrow-image theorem gives the coefficient subgroup at lag k, for 0≤k≤a, as
```
A_k ≅ C_(2^(a−k)) × (C_(2^(a+1−k)))^(e−1).
```
Use C₁ for a trivial factor. Indeed δ∈𝔪^((m+k)e−d)/𝔪^(me); the valuation of the j-th coefficient times π^j is e·v₂(coefficient)+j, and these valuations are pairwise distinct modulo e. For j=0 the required coefficient divisibility is 2^(m+k−a); for j≥1 it is 2^(m+k−a−1). The involution σ:π↦−π acts on coefficient j of δ by (−1)^(j+1), so the e/2 odd coordinates are fixed and the even ones are inverted. This proves the full multiplication law on A_k⋊⟨σ⟩ without counting arguments. Every associated residue-layer action is still trivial over F₂.

Let E_k be the subproduct of the even coefficient factors. The lower central series at index h≥2 is exactly 2^(h−1) E_k: the only commutators come from inversion by σ, and each commutation with σ multiplies the preceding additive subgroup by −2. Accordingly for a≥2 and 0≤k<a the subgroup has exact nilpotency class **a+1−k** (there is a nonzero even coordinate j≥2 of order 2^(a+1−k)). At k=a it is elementary abelian C₂^e, and only at k=a+1 do all fake arrows vanish. The a=1 subgroup is already abelian at all lags, agreeing with the separate dyadic quadratic table.

For example the degree-eight branch has nilpotency classes **4,3,2,1** before stabilization. The exact general formula at lag k is 2^[(a−k−1)_+ +(e/2−1)(a−k)] for 0≤k≤a, from doubling each inverted cyclic factor. In degree eight this gives **2^11, 2^7, 2^3, 1**. The full field automorphism group beyond the named involution is not needed for the conclusion about this subgroup. No global shtuka construction is implied.
