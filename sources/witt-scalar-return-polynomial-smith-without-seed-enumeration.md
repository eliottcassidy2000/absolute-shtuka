# Exact ramified scalar-return counts without enumerating seeds

The [shallow-seed formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fb715594a7419f5003d03b5aa9ae132a0e0b0182/sources/witt-scalar-return-all-ramification-bounded-seed-and-exact-fibers.md) bounds the necessary work in depth but can still enumerate exponentially many seed units. For a p-primary return λ, the seed search can be removed entirely. Successive principal-unit digits give a triangular integral presentation, so a **coupled Smith test** computes whether a correction exists, how many there are at each precision, and the exact number of genuine correcting roots. No p-power roots are assumed present. No discrete logarithm in a residue multiplicative group is needed in the p-primary sector.

Let L/F be unramified of degree h between complete mixed-characteristic local fields, common uniformizer π, residue sizes q^h,q, and n=p^a (more generally strip off the prime-to-p part of n in this sector). Let λ∈U_1(F) with λ^n=1. The residue of a p-power root is 1, so the two tests concern the groups A_k=U_1(L)/U_k(L) and B_k=U_1(F)/U_k(F). For prime-to-p factors of n, their power maps are automorphisms of principal units and are handled by composition. General prime-to-p Teichmüller factors are a separate cyclic finite-field norm test.

## A triangular presentation from physical digits

For each digit 1≤j<k and a fixed F_p-basis of the residue field, choose lifts b_l and formal generators g_(j,l) corresponding to 1+π^j b_l. To write a unit, read its first remaining digit as an F_p combination, divide out those marked representatives with exponents in {0,...,p−1}, and continue. This recovers all principal units by unique normal forms. Multiplication by p sends g_(j,l) strictly deeper: the binomial expansion gives v_π((1+π^j b_l)^p−1)≥min(pj,j+e)≥j+1. Use normal-form reading to express p g_(j,l) by the deeper generators and put that relation into the integer presentation. These relations present the exact group: they reduce every word to bounded digits, and their known image already has precisely that many distinct normal forms.

Use the same presentation for B_k. The norm matrix on generators is obtained by the unramified conjugate product, followed by the base normal-form reading. Thus no enumeration of the unit group or of all shallow seeds is required. The number of generators is (k−1) times the residue degree over F_p.

## Count with one coupled cokernel, not two separate images

Write the finite groups additively. Form
```
C_k = coker[(n,Norm): A_k → A_k ⊕ B_k].
```
Adjoin the columns of (n,Norm) to the block-diagonal relation presentation and take Smith normal form. The target (0,λ) is attainable iff its class in C_k is zero; if attainable its fiber has cardinality |C_k|/|B_k|. This follows by counting the image of a homomorphism of finite groups. The test intentionally retains the correlation: knowing that the two target components are each in their separate images is insufficient.

## Cap the computation and count exact roots

Set J=floor(e/(p−1))+1 and t=v_π(n). By the shallow-seed theorem it suffices to construct the presentations through M=J+t. At M each surviving shallow seed gives exactly one genuine correcting root, but contributes q^((h−1)t) truncated representatives. Thus the number of genuine roots is the count at M divided by this factor. For all k≥M the number of truncated corrections stays equal to its value at M. Below M the same digit generators can be truncated by killing those of depth ≥k and the same coupled test computes the full profile.

This is a finite matrix calculation of size polynomial in the **digit depth** M and residue degrees, assuming arithmetic and the unramified automorphisms supplied in a finite local-field presentation. It does not claim polynomial complexity in log M, nor provide a global determinant-height comparison. The operation is analogous to the closed normalized-defect algebra in the [character-support Smith toll](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d6e4291b1886bb6e8e9f66d3c8bbbd01d26e605f/sources/witt-fractional-character-support-exact-augmentation-toll.md), but the group, presentation, and quotient here are different.
