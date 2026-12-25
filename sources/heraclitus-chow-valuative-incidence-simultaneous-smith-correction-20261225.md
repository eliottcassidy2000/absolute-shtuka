# Project 01: the exact simultaneous-witness incidence correction

Actual dependency:
- [M24136/w208937 L225–242](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M24136.lean#L225-L242): w385096 supplies a normalized witness on the image; w578057 lifts that specialization, and norm preservation w182549 forces its preimage max valuation to be 1. Conversely w628753 transports specialization and the norm power gives normalized image. This is exactly an existential normalized residue-incidence statement, not a simultaneous witness choice.
- [M33616/w385096 L1426–1478](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M33616.lean#L1426-L1478): v038501 converts small Gauss-normalized evaluation to a nearby genuine root; incidence gives z, normalized by a maximum coordinate. Conversely choose j with value(z_j)=1 and change each hyperplane row u_a only at coordinate j by subtracting (sum_i u_ai z_i)/z_j. This small correction kills the incidence exactly.
- Pinned reading edition [ChowFormsAndValuativeIncidence L1432–end](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/4519bc8ca7e223b48dbb5d26e9d5467464bdf840/Edition/P/AdditionalResults/C/ChowFormsAndValuativeIncidence.lean#L1432) names it chow_form_valuation_lt_iff; [ChowFormTransportAndDegreeBounds L225–252](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/4519bc8ca7e223b48dbb5d26e9d5467464bdf840/Edition/P/AdditionalResults/C/ChowFormTransportAndDegreeBounds.lean#L225-L252) names w208937 valuation_aeval_lt_iff. Main code-search revision remains 4519bc8ca7e223b48dbb5d26e9d5467464bdf840. Prior [finite norm-preserving certificate](https://github.com/eliottcassidy2000/absolute-shtuka/commit/653de3378d8343cca4c69d2cf7af1855622dd40b) addressed the actual specialization lift.

## 1. Simultaneous correction is a Smith test, over any valuation ring

Let O be a valuation ring of field L, with maximal ideal m, multiplicative valuation |·| ordered so |x|<=1 for x∈O. Let Z be an n×r finite matrix whose columns are prescribed projective witnesses, each normalized to max norm one. In the w208937 situation these are H(z_i) after taking normalized source points. Let U be an a×n matrix of integral hyperplane coefficients. Fix ANY ideal I⊂O, e.g. m, or a precision bound. We want a single nearby U'≡U mod I such that U'Z=0, literally at every named witness.

**Theorem.** Compute invertible integral row and column operations P,Q with PZQ=diag(d₁,...,d_s,0,...), s=rank_L Z and d_i≠0. Put B=UZQ. The exact criterion is

    B_ai ∈ d_i I for all a and i<=s,
    B_ai=0 for i>s.

The second condition is automatic for B constructed as above. Among all corrections C with C Z=UZ, the minimum max valuation of C is exactly max_(a,i<=s) |B_ai/d_i| (empty max zero). In particular, the strict residue criterion is |B_ai|<|d_i|, not merely |B_ai|<1.

Proof: for a finite matrix over an arbitrary valuation ring, a nonzero entry of largest absolute value divides every entry. Move it to the corner, eliminate its row and column with O-coefficients, and induct on the remaining finite rectangle. All operations and their inverses lie in GL over O. This elementary proof gives the diagonal form even for a nondiscrete valuation. The norm on rows is unchanged by an invertible O-matrix, by the ultrametric inequality in both directions. With D=PZQ, write C'=CP^(-1). The equation is C'D=B, forcing C'_ai=B_ai/d_i for i<=s; other coordinates are free. Set those free coordinates to zero, obtaining an attaining correction, and then U'=U-C. Because GL over O preserves I^n, the same proof establishes the criterion for arbitrary I.

When r=1 and the witness is normalized, the sole pivot is a unit, recovering the source correction exactly. More generally the naive condition UZ∈m^(a×r) implies a simultaneous small correction for EVERY U iff rank over L equals rank of the reduced matrix over the residue field (equivalently all nonzero d_i are units). Sufficiency follows directly from the theorem. For necessity, choose one row uP^(-1) supported at a nonunit diagonal coordinate, with value 1 there. Its residual is small after integral column operations, but the forced correction coordinate is 1 and hence not small. This is a sharp universal iff, not just a sufficient rank condition.

The ideal criterion is independent of chosen diagonal basis, although the actual coordinate register B/d is essential. Mere product of the Smith factors, or even knowing their multiset without the named column operations, does not determine compatibility for a particular U.

## 2. A failure even for actual norm-preserving homogeneous data

Let k=Ψ=Q and L=Ω an algebraic closure of Q(t), O the valuation ring of an extension of the t-adic valuation, so Over k O. Use y=(1,t), H the identity homogeneous map (d=1); it is norm preserving universally. The geometric projective closure over Ψ is P¹ and both z₁=(1,0), z₂=(1,t) are legitimate homogeneous specializations. The witness matrix and two hyperplane rows can be

    Z=[[1,1],[0,t]],
    U=[[0,1],[t,1]].

Both columns have sup norm one, and every entry of UZ=[[0,t],[t,2t]] has norm <1. Each witness separately admits the exact source correction. But Z has rank two in L, rank one modulo m, with Smith diagonal (1,t). Any U' annihilating both columns is zero, and U' cannot be congruent to U modulo m because U has unit entries. In fact the minimum correction norm is exactly 1. This is a failure of the NEW simultaneous-witness extension even under the source's actual norm-preserving H premise, not a counterexample to w208937: the Lean theorem only requests an existential witness. For arbitrary precision replace t by t^h; the lost second channel can be arbitrarily deep while both columns are individually normalized.

## 3. Meaning for gluing

Local one-point valuation incidence can be transported using the already proved homogeneous finite algebraic lift. But a multi-point comparison requires the *row-lattice saturation* of the actual named images. A family of individually near-incidences cannot be lifted jointly unless its residual lies in I times the image lattice, as opposed to merely I times the ambient free module. One finite Smith register gives the exact extra cost. It is still single-place, not a global simultaneous solution across all primes or an unpowered Chow scalar.

[Cauchy's marked E6 glue and coprime scalar certificate](https://github.com/eliottcassidy2000/each-problem/commit/f1aa45eb7009c4bc62dd326c51c0d759b85f2a17) makes an analogous distinction: projecting to a degree-zero lattice introduces a factor 3 even when the ambient line lattice is generated integrally; several certificates help only for the same unpowered divisor contrast. Here the failure is a local nonunit pivot for named incidence witnesses. It does not give a second coprime transport exponent, nor remove the earlier scalar torsion.

Three fresh archives:
- [One marked integral primitive companion and same-frame height split](https://github.com/eliottcassidy2000/math/blob/5c9e70b400b472b06488c7ca22d9030f7cc5a211/05-knowledge/results/same_frame_integral_lift_height_dichotomy_20261209.md): one primitive direction allows exact common correction, while unrelated local frames can fail; our row projection is a different nonarchimedean metric.
- [One six-edge ternary/thirteen-adic seam](https://github.com/eliottcassidy2000/math/blob/5c9e70b400b472b06488c7ca22d9030f7cc5a211/research/cyclic-thirteen-joint-sparse-frieze-repair.md): common physical support and full rank of a named local column bank, rather than independent optimal support sizes, drive persistent lifts.
- [THM-2506 primitive module saturation and pushforward no-go](https://github.com/eliottcassidy2000/math/blob/5c9e70b400b472b06488c7ca22d9030f7cc5a211/01-canon/theorems/THM-2506-punctured-stalk-primitive-module-saturation-and-thirteen-primary-pushforward-no-go.md): a nonzero primitive Fourier module can disappear under a different pushforward. Likewise full rank before residue is insufficient after residue, but these carriers are not identified.

No fresh Lean build or geometric absolute-shtuka definition. Next source edge v387518's valuation-maximizing tuple and whether the same tuple can realize several normalized Chow coefficient tests at once; retain the actual common-witness register rather than swapping existential quantifiers.
