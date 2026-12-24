# Project01: graded local fibre algebra and exact Gorenstein obstruction

Source pins rechecked: original MIT archive Deicyde/alpoge-dec14@0cb509cce46cf3c52b5514417d83a031936988ce, Arithmetic/project-01/src/P/M33801.lean L54–88 (w305471 and Loc, valuation-close actual point count), and named edition 1337isnot1337/alpoge-lean-deobfuscated@4519bc8ca7e223b48dbb5d26e9d5467464bdf840, Edition/P/AdditionalResults/L/LocalMultiplicitiesAndBackwardOrbits.lean L1–65 (local_multiplicity_spec, local_multiplicity_add_and_zero, valuation center transport). Main remains 4519bc8. These declarations were read, not rebuilt. Extend our previous main d57c12987405dd9a79f8cc5b7b0c759446976b29, which proves actual near count L=[K:H] and scheme length 2L−1 in the tame torus model.

## All graded local fibres
Use same torus powering and equal-root collision partitions, char0 or tame p>r! and p∤N. Ordered target lifts have coarse blocks m_j, and each source ordered lift splits coarse block j into fine sizes n_{j,a}. Let
G=∏ S_(m_j), G'=∏ S_(n_{j,a}), K=G∩A_r, H=G'∩A_r;
D=Σ binom(m_j,2), D'=Σ binom(n_{j,a},2).
All target roots distinct gives length1 and the trivial algebra. Otherwise actual local scheme fibre B=(C/(V))^H, where C is G-coinvariant algebra, V the top product-Vandermonde line, as proved previously. Define [m]!_z=∏_{k=1}^m(1+z+...+z^{k−1}) and
P(z)=∏_j [m_j]!_z / ∏_a[n_{j,a}]!_z,
the product of Gaussian multinomials of the refinements. Then the full graded Hilbert series (grading by linear increments, not the ordinary maximal-ideal filtration) is
Hilb(B,z)=P(z)(1+1_{D'>0} z^{D'})−z^D.
When D'=0 there is no alternating doubling of the fine invariant ring. At z=1 this is exactly 2L−1. Proof: fine symmetric invariant ring S^{G'} is polynomial with elementary generators of degrees 1..n_{j,a} and W increment. If any fine block has repeats, S^H=S^{G'}⊕V' S^{G'}, V' the fine product Vandermonde of degree D', by alternating projection/divisibility. Otherwise S^H=S. The coarse invariant generators form a regular sequence on S^H, since S^H is projective over S^G (Reynolds as previous proof), so quotient by them multiplies the Hilbert series by the corresponding numerator. W cancels, obtaining Hilb(C^H,z)=P(z)(1+1_{D'>0}z^{D'}). Kill exactly the top degree-D line to get B.

## Artin type and loss of Gorenstein duality
The algebra A=C^H before killing V is Artin Gorenstein. C is the complete-intersection coinvariant algebra; multiplication pairs degree i and D−i perfectly to the top sign line (equivalently standard complete-intersection duality). This line is H-invariant. For nonzero H-invariant a, average a pairing partner over H: the pairing is unchanged, hence also nondegenerate on A. Thus soc(A)=kV and B=A/soc A.

For k>=1 let c_{j,k}=#{a:n_{j,a}>=k}, M_j=max_a n_{j,a}. The graded cotangent polynomial of A is exactly
E(z)=Σ_j Σ_{k=1}^{M_j}(c_{j,k}−1) z^k + 1_{D'>0} z^{D'}.
Derivation: fine elementary generators of degree k have count c_{j,k}; each coarse elementary function linearizes to their sum, independent for all j,k with k<=M_j. If fine repeats exist, V' is one extra generator. Its equation V'^2=product(fine discriminants) has no linear term except when exactly one fine pair occurs (D'=1), where it solves for that pair's e2. In this exceptional case the degree-2 fine generator and the independent coarse linear relation at k=2 disappear together; c_{j,2}−1=0 there, so the formula remains exact. W again cancels. No original source assumptions beyond the previously pinned tame model.

When L>1, e=E(1)=r−Σ_j M_j+1_{D'>0} is at least 2: if D'>0 a proper finer partition reduces Σ max by at least one; if D'=0 then K nontrivial means a triple or two pairs, so r−number of coarse blocks≥2. Hence A is not square-zero, and its socle is in m_A². The socle of B is Ann_A(m_A²)/soc(A): an element is annihilated by m_B iff multiplication by m_A lands in soc(A)=Ann_A(m_A). Under the perfect pairing Ann(m_A²) is the graded dual of A/m_A² shifted by D. Subtract the socle line (dual of degree zero). Thus
Hilb(soc B,z)=z^D E(z^{-1}), type(B)=e.
In particular B is Gorenstein iff L=1. For L=1 it is the field. Ordinary scheme fibre is never Gorenstein at any genuinely ramified near-cardinality point. This is a sharper local duality failure than the mere length overshoot.

## Same Loc and total length, genuinely different socle
Both examples physically realizable by N=2 (split with two roots) with suitable distinct target root phases, r=6:
- coarse (1,1,4), refined (1),(1),(1,3): D=6,D'=3, K/H index4. P=1+z+z²+z³, B=1+z+z²+2z³+z⁴+z⁵, socle z³+z⁵ (type2).
- coarse (2,2,2), every pair split: D=3,D'=0, same L=4. B=1+3z+3z², socle 3z² (type3).
Both length7, but different graded rings and even different ungraded socle dimensions. Loc and coarse length cannot encode local duality. Enumerated 434 nontrivial refinement patterns r=3..8 and found the first type collision at r=6,L=4. For r=4 two pairs refined to all equal in a second powering step, the earlier L=6 local fibre has Hilb=(1+z²)[4 choose2]_z−z^6, type3. This illustrates an additional independent register beyond cardinality.

## Scope and bridges
Prior S20bh signed cube orbit boundary: alternating orientation changes duality without changing raw face count. Prior S20bf block face EGF: refined block rather than total rank determines obstruction. Earlier two-clock exact observer and Klein proper-divisor CRT tensor: same norm/length can hide distinct joint structure. Here these are genuine algebraic invariant tests, not evidence for global shtuka existence. Source Loc is a cardinality and its multiplicativity still holds; neither ordinary fibre length nor socle can replace it. W=0 or vanishing root boundary, wild characteristic and actual global geometry remain open.
