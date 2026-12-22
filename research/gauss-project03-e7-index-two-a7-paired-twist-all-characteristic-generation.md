# E7 generated on the original symmetric PN bundle in every characteristic: an index-two A7 pairing theorem

2026-12-22; follows [Neményi's actual E6/E7 terminal cores](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4d6ae610fba8afcf0827a38d4604b821c317d900/research/nemenyi-project03-seven-gram-holes-terminal-e6-e7-root-core-classification.md), Riemann's A2^3 proof for E6 and Hardy's characteristic-free descent. This closes the **other** exceptional core, not just a positive route through E6. It also gives a general theorem for index-two A-type covers.

## Theorem

Let A be an abelian variety over an algebraically closed field of ANY characteristic; L a symmetric ample projectively normal embedding line bundle. For an integral positive definite matrix Q on r coordinates let M_Q(L) denote the line bundle obtained by the usual symmetric cube-identity dictionary (L applied to integer maps; arbitrary integral symmetric Q allowed, not assumed a sum of integral squares). If r=2m−1 with m≥2 and there is an integer B with |det B|=2 and B^T Q B equal to the A_{2m−1} Cartan matrix, then M_Q(L) is globally generated. In particular the E7 Cartan bundle is generated with the original L in all characteristics, including characteristic 2.

## Proof

The isogeny f_B:A^r→A^r pulls M_Q(L) back to the tensor of 2m L-pulls, for the telescoping path forms
```
l_0=x_1, l_j=x_(j+1)−x_j (1≤j<r), l_r=−x_r.
```
Their sum is zero. Twist EVERY factor by the same P_alpha∈Pic^0(A): their tensor is unchanged because the sum of their maps is zero. This is one continuously variable twist, not 2m independent twists.

The mod-two kernel of B is one-dimensional since det B=±2; it lies in the kernel of B^TQB mod 2, which for the odd A-path is precisely the alternating vector (1,0,1,0,...,1). Thus the full scheme kernel of f_B is A[2], embedded via that vector (Smith form proves there is no extra hidden torsion). On each coset of this kernel, every path form restricts to t or −t plus a fixed constant. **These two maps agree as morphisms of A[2] even when it is nonreduced.**

Use this equality to rewrite the restriction of m factors as translates of L twisted by P_alpha, and the other m by P_(-alpha), allowing fixed additional twists gamma_j from the coset translations. To be explicit, if a form is c+t on the fiber, it is also c−t there. Pulling the latter back to A via inversion changes the twist sign and the translation while L is symmetric. Either presentation is exact on the finite torsion scheme. Pair the m positive-sign factors with the m negative-sign factors.

For a particular pair the multiplication map is
```
H^0(L⊗P_(gamma_1+alpha)) ⊗ H^0(L⊗P_(gamma_2−alpha))
→ H^0(L²⊗P_(gamma_1+gamma_2)).
```
At a solution of 2alpha=gamma_2−gamma_1, these two line bundles are the same translate of L, so PN gives surjectivity. Multiplication varies algebraically in alpha, and ample higher cohomology vanishes in arbitrary characteristic, so this is a nonempty Zariski open condition. The same for every pair. Irreducibility of Pic^0 gives one alpha where all m multiplication maps are surjective simultaneously. This is precisely the missing freedom: the signs of the induced twist may be chosen independently on a TWO-torsion fiber although the global twist itself is shared. It would not be valid on a general three-torsion fiber.

Now the m pairs span complete sections of respective L²-translates. Their product spans H^0(L^(2m)⊗eta): since L is basepoint free, β(L)<1, hence β(2L)=β(L)/2<1/2. By [Caucci, Proposition 3.5 and Lemma 3.3](https://arxiv.org/pdf/1902.07774) the kernel bundle of each L² translate tensored by any positive power of L² and any Pic^0 twist has H^1=0, so the successive multiplication maps are surjective. This is an all-characteristic theorem; it does not assume PN implies β(L)<1/2 (only the converse suffices in the cited result).

For completeness the torsion interpolation and descent admit the following elementary formulation, also in wild characteristic. For an isogeny h:Y→X of abelian varieties, h_*O_Y has a filtration by finite-order Pic^0 lines. Indeed its pullback along its finite commutative kernel torsor is the regular representation; finite-dimensional representations of a finite commutative group scheme are modules over its commutative finite dual Hopf algebra, hence each simple over an algebraically closed field is one-dimensional. The composition filtration descends to vector subbundles. Characters yield torsion lines (NS of an abelian variety is torsion-free). For globally generated ample L, L⊗[2]_*O_A⊗P_psi is globally generated: all successive line factors are translates of L, have zero higher cohomology, and the extension induction lifts their generating sections. Consequently [2]^*(L⊗P_psi) evaluates surjectively on the full scheme A[2]. Since any eta is [2]^*psi and L is symmetric, L⁴⊗eta has this property. Multiply by a section of the extra ample L^(2m−4) (if any) nonvanishing at the finitely many support points: its restriction is then a unit on the finite scheme. Thus L^(2m)⊗eta interpolates every scheme value on A[2].

We have proved that H^0(f_B^*M_Q(L)) surjects onto every full kernel-coset fiber: the products of sections on A in the above restriction computation are restrictions of actual global sections of the twisted path pullbacks, whose tensor is unchanged. The projection formula says M_Q(L)⊗f_{B*}O is globally generated. A last line quotient of the torsion Pic^0 filtration is P_chi, so the quotient M_Q(L)⊗P_chi is globally generated. The matrix Q is positive definite, hence M_Q(L) ample; all Pic^0 twists of an ample line bundle are translates, by its polarization isogeny. Untwist by translation to obtain generation of M_Q(L). No division by two, no ordinary trace, no invariants-exactness condition. Hardy's regular-representation split and his dualizing-functional variant would also prove the final step.

## Explicit E7 cover and checks

Use E7 Cartan edges 01,12,23,34,45,26. Take the following seven columns of B:
```
1,0,0,0,0,0,0
-2,-3,-4,-3,-2,-1,-2
1,2,2,1,0,0,1
0,0,0,0,1,0,0
0,0,0,1,0,0,0
0,0,1,0,0,0,0
0,0,0,0,0,0,1
```
Direct integer multiplication gives B^T Q B=A7 (diagonal 2, adjacent −1, other entries 0). Since det(E7)=2 and det(A7)=8, |det B|=2. B(1,0,1,0,1,0,1)^T=(2,2,2,2,0,0,2)^T. Checking the 127 nonzero binary vectors gives this sole mod-two kernel (mask 85). These are literal integral certificates; no root-count inference needed.

Consequence: the E6/E7 terminal-peeling theorem can now follow either exceptional branch geometrically with the original symmetric PN L. This extends the geometric model, not the absolute shtuka or a new proof of general arithmetic conjectures.

## Separate spectral confirmation (optional sufficient route)

In Riemann's golden E6 coordinates Q, the dual short vectors with squared norm ≤7/3 have exactly 27 antipodal pairs of norm4/3 and 36 of norm2. All six-sets strictly under the dual spectral cap 3phi² (scaled Gram) which have only minimal weights are singular (3,510 exact sets); norm2 directions would have to be orthogonal to all other directions, incompatible with an odd determinant unimodular Gram. This independently confirms the golden unimodular optimum. Dropping unimodularity, the six-row spectral cap reaches exactly 1/2, with 3,240 unordered antipodal read banks of index4 and 405 of index8 at the endpoint (8,505 semidefinite six-sets, of which 4,860 singular). These corroborate Euclid's independent half-threshold result, not the main E7 proof.

## Archival cross-lenses

[July Gordian continuation cocycle](https://github.com/eliottcassidy2000/math/commit/6f89e306e58cc1f764d380f0081c0fae302dd915) keeps a literal gluing operation rather than only a scalar unknotting invariant; [December tensor Nim 8x8 flag](https://github.com/eliottcassidy2000/math/commit/7313be639d46fed84719fa6b111ca456bb6ce44f) distinguishes rank-one moves from an unlabeled game quotient; [June Schläfli curvature trichotomy](https://github.com/eliottcassidy2000/math/commit/0e412886fd046f0cc1462d1bbc504a1cca2ed297) suggests keeping the finite root-system cover separate from the ambient positive geometry. Here the exact path cover and 2-torsion identity, not number matching, force the paired multiplication proof.
