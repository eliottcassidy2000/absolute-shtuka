# Forced kernel for coherent homocyclic boundary lifts

[Nemenyi's cyclic obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/af14a26d0df23770a495c12fc93606acf81131ed/research/nemenyi-witt-cyclic-boundary-lifts-composition-obstruction.md) identifies when each individually liftable boundary map can be assigned a lift respecting composition. For higher-rank homocyclic groups there is a sharp forced-kernel law, and cases that split in rank one need not split in rank two.

Take G=(Z/p^n)^d and H=p^bG with a,b≥1, n=a+b, m=max(a,b). The two boundary matrices are the reductions modulo p^a and p^b, in the standard bases of H and G/H. Compatibility is agreement modulo p^min(a,b), so the group of compatible pairs is GL_d(Z/p^m). An ambient lift is exactly a preimage under ρ:GL_d(Z/p^n)→GL_d(Z/p^m). Each pair lifts individually. What matters here is any subgroup S of ambient lifts whose image is the whole group of compatible pairs.

* If p is odd and m≥2, or if p=2 and m≥3, **every such S is the entire ambient group**.
* If p≥5 and m=1, or if p=2 and m=2, every such S contains **all determinant-one matrices in ker ρ**. This mandatory kernel is sharp: some covering subgroup intersects ker ρ in exactly that determinant-one subgroup. For d≥2 it has size p^((d²−1)(n−m)), so no section exists. In contrast the cyclic maps in these two cases split.
* If p=3,m=1,d≥3, the same determinant-one mandatory-kernel law holds. The lower-layer witness uses two transvections rather than the single-transvection argument at p≥5. The m=1 cases p=2 and (p,d)=(3,2) are not classified here.

For example GL₂(Z/8)→GL₂(Z/4) admits no section even though the scalar unit map splits. The smallest covering subgroup has order 96·8=768, half the ambient group. For GL₂(Z/25)→GL₂(F₅) the corresponding exact order is 480·125=60,000.

## Full and traceless layers

Let K_j be the congruence subgroup congruent to identity mod p^j. The quotient K_j/K_(j+1) is the additive matrix space over F_p. Its determinant-one counterpart has exactly the traceless layer: the first determinant term is tr(A) in I+p^jA, and any traceless first term extends with determinant one by correcting a diagonal factor in K_(j+1).

In the first case, lift every I+p^(m−1)A mod p^m by an element of S. Taking the p-th power produces I+p^mA mod p^(m+1). More generally the p-th power takes I+p^jA to I+p^(j+1)A mod p^(j+2) when j≥1 for odd p and j≥2 for p=2. This is the binomial expansion, including the indicated small-prime threshold. Thus all layers from m to n−1 are supplied in S; matching a target modulo successive powers gives K_m⊂S, then surjectivity gives S=GL_d.

For the second case work inside S∩SL, so every layer correction remains determinant-one at deeper precision.

- For p=2,m=2, take commutators of arbitrary lifts in S of I+2A and I+2B modulo 4. Modulo 8 the resulting matrix is I+4(AB−BA). These commutators span the traceless layer: [E_ii,E_ij]=E_ij and [E_ij,E_ji]=E_ii−E_jj.
- For p≥5,m=1, an arbitrary lift X=I+E_ij+pA of a transvection satisfies X^p=I+pE_ij modulo p². Indeed the coefficient linear in pA is the sum of (I+E_ij)^k A (I+E_ij)^(p−1−k). Since E_ij²=0, its scalar coefficients are p, p(p−1)/2, and p(p−1)(p−2)/6, all zero modulo p. Now take a commutator with a lift of a diagonal matrix whose i/j ratio is not 1 mod p. This gives a determinant-one element of S with nonzero first term proportional to E_ij. Conjugate by lifts of I+E_ji, and subtract the off-diagonal terms in the additive layer, to obtain E_ii−E_jj as well.

Use p-th powers to propagate those traceless layers, and correct a determinant-one target successively from level m upwards. All corrections lie in S∩SL, so the remainder remains determinant-one. This proves the mandatory kernel. For sharpness take matrices whose determinant belongs to the unique lift of the prime-to-p units at odd p (roots of x^(p−1)=1), or to {1,−1} at p=2. These determinant groups reduce bijectively onto the boundary determinant group in the stated cases. To lift any boundary matrix in the subgroup, start with an arbitrary lift and correct its determinant by multiplying one row by a unit congruent to 1 at boundary precision. The kernel of this covering subgroup is exactly K_m∩SL.

## The rank-three obstruction and forced layer at p=3

It suffices to work mod 9. Let E=E_12 and F=E_13, and suppose both commuting order-three transvections have commuting order-three lifts X=I+E+3A, Y=I+F+3B. The same expansion as above, now with the coefficient p(p−1)(p−2)/6=1, gives X³=I+3(1+A_21)E mod 9. Thus A_21=−1 mod 3. But commutation requires AF−FA+EB−BE=0 mod 3. Its (2,3) entry is exactly A_21, a contradiction. Those two marked relations already forbid a section, independently of what the other lifts do.

They also force the full traceless layer in S∩SL. First take arbitrary X,Y in S lifting the two transvections. If A_21 is not −1, the nonzero first term of X³ is a multiple of E_12, and a commutator with a lifted sign diagonal retains that direction with determinant one. If A_21=−1, the commutator [X,Y] has nonzero (2,3) first term: in (XY−YX)(YX)^−1 the right multiplication by I−E−F cannot alter that entry, since the (2,1) entry of the first term of XY−YX is zero. Work in the additive first-layer space of S∩SL, invariant under conjugation by all GL_d(F₃). Average over sign diagonals with the character ε₂ε₃ to project onto span(E_23,E_32), which leaves a nonzero E_23 coefficient. Conjugating by I+E_k2 for k distinct from 2 and 3 and taking the difference isolates E_k3: the E_32 term is fixed. Permutations give every off-diagonal, and the usual elementary conjugations give the diagonal differences. The determinant-one first layer is therefore the full traceless space, and the same power-and-correction induction gives the exact mandatory kernel. Sharpness uses the same determinant subgroup, here roots of x²=1.

The mod-p² transvection calculation was separately replayed on all 3,026 rank-two lifts for p=5 and 7. At (p,d,n,m)=(2,2,3,2) exhaustive determinant enumeration found 768 covering matrices, 96 boundary images and 8 identity-fiber matrices, as predicted.

The test concerns ordinary local composition on an explicit finite lattice. It is stronger than the existence or counting of individual lift fibers, but does not supply a Frobenius-return lift or any cross-prime gluing.
