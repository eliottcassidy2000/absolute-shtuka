# CRT product supports: when sparse phase rank tensorizes

The [prime-power residue tree](https://github.com/eliottcassidy2000/absolute-shtuka/commit/87cbd9cdd30855e3f2b2902a901cd137d11ee0c0) computes the rank of any prescribed orbit mask on one support. Across coprime periods it gives an exact rank formula for **rectangular orbit masks**, and for any union of two rectangles, if the allowed frequencies form a CRT product.

Let L=L₁L₂ with gcd(L₁,L₂)=1. Identify frequency coordinates by CRT and suppose the allowed support is S₁×S₂. Let Vᵢ=Q^{Sᵢ}, nᵢ=|Sᵢ|. Mark a phase by its exact order dᵢ|Lᵢ. If A and B are sets of local orders, let r₁(A),r₂(B) denote the local simultaneous evaluation ranks (support size minus erasure-kernel dimension). Then the rank for erasing the order pairs in A×B is r₁(A)r₂(B). For two rectangular masks the rank of their union is exactly
```
r₁(A)r₂(B)+r₁(A′)r₂(B′)
−[r₁(A)+r₁(A′)−r₁(A∪A′)]
 ·[r₂(B)+r₂(B′)−r₂(B∪B′)].
```
Subtract the resulting rank from n₁n₂ to get the total kernel dimension.

Proof. A primitive L-phase decomposes into the two local phases, possibly with a unit permutation from the chosen CRT convention. The multiplication map Q(ζ_d₁)⊗Q(ζ_d₂) → Q(ζ_d₁ζ_d₂) is an isomorphism: the extensions have coprime conductors, their compositum has degree φ(d₁d₂)=φ(d₁)φ(d₂), and the image generates it. Therefore simultaneous evaluation on a rectangle is the tensor product of the two local evaluation maps, and its row space is W_A⊗W_B. For two tensor rectangles the intersection is (W_A∩W_A′)⊗(W_B∩W_B′); take on each axis a basis first for the intersection and then for both complements, extending to the ambient space. The dimension-of-sum identity gives the formula above. Prime-power local ranks in this formula need no dense cyclotomic matrix.

For example at L=18 take S₁={0,1} at period 2 and S₂={0,3,6} at period 9. The primitive ninth evaluation has rank two on S₂, and evaluation at 1 has rank one. Erasing (2,9) and (1,1) costs 2+1=3 on six frequency sites: the two order-one/order-two rows on the period-2 factor are independent, so these rectangles have zero intersection. For a general mask one can sum the actual tensor row spaces; the two-rectangle formula does not assert inclusion-exclusion for three or more non-distributive subspaces. Nor does a product-support rank calculation apply to a sparse support with missing CRT combinations without restricting the columns. As in the cited note, exact live flags must separately test for an unwanted forced orbit. This is not a general Skolem height or decision bound.
