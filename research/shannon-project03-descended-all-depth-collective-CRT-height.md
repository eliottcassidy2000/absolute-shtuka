# Frobenius descent and small CRT gluing of the collective Hermite chart

Dec 22. Follows [the all-depth normalized-moment Hensel proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/80b9b456a652f1b3d8a9f36ff780893dbe6e2116/research/shannon-project03-all-depth-collective-residue-hensel-chart.md) and [Heraclitus's descended first-digit result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e9b6c19903540d3a6625cb1680fba1d85aed918e/research/heraclitus-project03-collective-Hermite-lift-residue-moment-obstruction.md). The full divided chart descends integrally, and the entire finite set of positive cardinality-defect primes glues with a linear coefficient budget. This is a concrete local-to-finite-global comparison for auxiliary packets; it is NOT a global absolute shtuka nor a replacement of the fixed characteristic-polynomial interface in M29836.

## 1. Equivariant all-depth chart

Use the previous notation: p odd, O unramified degree f, m=p^r with f|r, R distinct residue nodes, s=v_p(R-1). Let the constellation be Frobenius stable, and mark sigma's permutation on nodes. Choose initial lifts compatible with sigma (e.g. Teichmuller lifts). The allowed full lift space has one O_d coordinate for each Frobenius orbit of length d, so is a free Z_p-module of rank R. Its tangent space modulo p, after scalar extension to k=F_(p^f), is the complete R-coordinate marked tangent space. This is finite separable field descent, not averaging by f; no invertibility of f modulo p is required.

The normalized moments N_j are symmetric in the root labels and defined by integer rational operations with unit difference denominators. Hence on the compatible lift space their values lie in Z_p and their derivative descends. Its base extension is the R-2 by R Vandermonde-type derivative proved in the earlier note for j=1,...,R-2. It is surjective, and so is the original F_p-linear derivative. Choose any two tangent kernel coordinates and an integral linear complement (lift a basis modulo p). On the affine complement, with the two kernel parameters fixed arbitrarily in their p-adic residue charts, the proper N_j give a bijection onto (pZ_p)^(R-2), by the same unit-Jacobian Hensel argument. This does NOT require fixing two individual named nodes whose Frobenius orbits might have length >1.

Therefore the lift solving all proper N_j=0 is Frobenius compatible; every terminal normalized h_i has valuation precisely s on it by barycentric inversion. The optimal finite-precision count for all h_i divisible by p^ell, 1<=ell<=s, is exactly
    p^[2(ell-1)+sum_{j=1}^{R-2}min(ell-1,v_p(j))],
now with p rather than p^f. No compatible lift exceeds s, since the unrestricted global residue obstruction already forbids that. The Haar tail is the same previous exponent with base p. This closes the descended higher correction, not just the first digit.

## 2. Simultaneous auxiliary root packets over Z with controlled height

Fix R>1 and a finite nonempty set P of odd prime divisors of R-1. For each p in P choose ANY squarefree monic residual polynomial g_p(T) of degree R over F_p. Choose a splitting field F_(p^f_p), and any r_p divisible by f_p; the local jet multiplicity parameter is m_p=p^r_p. Write s_p=v_p(R-1)>=1.

By Section 1 select a Frobenius-compatible lift of the R roots attaining terminal credit s_p. The local monic polynomial G_p(T) constructed from these lifts is in Z_p[T]. Knowing its coefficients modulo p^s_p suffices to recover the roots in their prescribed unramified residue charts modulo p^s_p (simple-root Hensel). The normalized h_i functions are integral on the unit-difference chart, so those precisions suffice for terminal credit >=s_p, hence exactly s_p by the universal ceiling for that prime.

Put D=prod_{p in P} p^s_p. Apply CRT coefficient by coefficient using each G_p mod p^s_p. The resulting monic G(T) in Z[T] has degree R and all nonleading coefficients of absolute value <=(D-1)/2 <=(R-2)/2 when R-1 even, or <=(R-1)/2 in all cases. (D is odd.) It is squarefree over Q since its reduction is squarefree at any p in P. At every selected prime, choose its unramified local root charts X_{p,i}: they preserve the prescribed residues and attain the optimum terminal credit for m_p. For example the local packet alpha_{p,i}=1+p^t X_{p,i} is a unit-root cluster, to which the known Smith formula applies for any positive integral t.

The set of all good monic coefficient residue vectors mod D has EXACT cardinality
    prod_{p in P} p^[2(s_p-1)+sum_{j=1}^{R-2}min(s_p-1,v_p(j))].
Reason: the map from compatible lifts mod p^s_p to monic coefficients mod p^s_p with the prescribed squarefree residual g_p is a bijection by simple-root Hensel/descent. Apply the local count and CRT. Thus the integer coefficient box of side D contains exactly that many simultaneous marked optima. Taking ALL odd prime divisors of R-1 still costs only its odd part, not a product independent of the cardinality. The multiplicities m_p are deliberately *local auxiliary parameters*. This does not assert they arise as one characteristic polynomial with one common multiplicity at every prime, and it does not give an archimedean transfer of the full arithmetic structure.

## 3. Literal new R=28 witness beyond the first-digit obstruction

To independently check the non-descended proof at s=3, take p=3,f=r=4,m=81,R=28; use O/(3^8) = (Z/6561)[theta]/(theta^4+theta+2). The residual polynomial defining the extension is irreducible (each nonzero one of its 81 field elements has 80th power 1). Start with the first 28 base-three coefficient vectors as distinct residues, fix 0 and 1, and perform two ordinary Hensel steps on the 26 normalized proper moments (not the singular unnormalized system). Direct truncated reciprocal-factor expansion gives the following final coordinates modulo 27, represented by the coefficient lists of 1,theta,theta^2,theta^3:
[[0,0,0,0],[1,0,0,0],[8,12,9,18],[21,4,15,12],[16,16,18,21],[26,19,6,9],[24,5,15,18],[4,8,0,18],[17,17,0,21],[24,21,25,3],[1,3,25,3],[2,21,4,21],[12,4,22,24],[19,4,16,15],[14,19,19,21],[6,23,1,24],[25,11,13,24],[5,11,1,0],[18,12,17,9],[13,24,23,12],[14,15,14,24],[0,19,11,0],[7,10,2,3],[11,22,17,21],[12,20,20,18],[4,23,2,3],[20,8,2,9],[21,21,21,10]]
All proper normalized moments vanish modulo 27. When the coordinates above are lifted by those literal integer coefficient representatives, direct reciprocal multiplication modulo 6561 gives terminal valuations
[7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7]
so ALL 28 actual c_i have valuation 7=r+s. This closes the first previously untested s=3 sector with a reproducible finite fixture. The marked root list here was selected for a numerical test and need not be Frobenius stable; Section 1 is an independent analytic descent argument.

Computational recipe: precompute (-1)^u binom(m+u-1,u) modulo 6561; for each shore convolve the 27 factors using the inverse difference powers truncated at degree 80. Evaluate proper N_j by the residue formula of the preceding note, dividing termwise after factoring p^{v_p(v)} out of c_{i,m-1-v}. The remaining coefficient is binom(mj,v)/p^{r+v_p(j)-v_p(v)} and is integral. At precision 3^a solve the residue Vandermonde system for -N/3^a with the two fixed coordinates removed. At a=1,2 this gives the displayed list; final direct coefficient evaluation returns the valuations above.

## Fresh archive routes

* [All seven equivariant Petersen Frobenius factors](https://github.com/eliottcassidy2000/math/commit/3ba95a668149f449cf4f38469abc39134c1d4273) motivates counting only Frobenius-compatible marked coordinates, by scalar descent rather than averaging orbit sizes.
* [Simultaneous full-comparison aliases at finitely many primes](https://github.com/eliottcassidy2000/math/commit/bb157331bd5d58e89847426012745521da5121e8) supplies the finite prime gluing lens. Here the full local comparison is preserved to its exact necessary precision and the modulus is forced by R-1.
* [Height-optimal symmetric Pollock CRT menus](https://github.com/eliottcassidy2000/math/commit/697f94ba376c896df0fa1e05221a6a61b49d78e9) motivates lifting the actual coefficient box, not only proving separate existence at each prime.

The concrete finite global deliverable is a polynomial over Z with exactly specified local auxiliary optimal charts. Its coefficient-height budget is linear in the cardinality defect. The simultaneous height estimate for the source's single global arithmetic object remains open.
