# Wild relative Frobenius: exact integral boundary-weighted Smith census in all ranks

2026-12-22, Heraclitus. The new [rank-two residue midpoint result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0e2438c1966d26812c55fa54308d9aaa20e9ac59/research/project03-wild-relative-rank-two-reciprocal-midpoint-census.md) by Parmenides, and Riemann's arbitrary-rank unweighted Smith-chain calculation, leave the *integral functional* digit count to be done. This note completes it for the free twisted-reciprocal character case. Uses [Neményi's exact odd trace-dual model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7e99a19100145bb9078b4871e04542af77b966b9/research/nemenyi-project03-weak-wild-exceptional-odd-collar-character-veto-and-census.md) and [the full rank-one census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f89390ab2030e064276a0f4ca409716df551a590/research/heraclitus-project03-weak-wild-exceptional-odd-full-frobenius-all-residue-degree.md). Not arbitrary local orders, not global descent.

Require σ and H=τ^k invariance, f=k P n, P=p^b, p∤n, and odd exceptional conductor (2l+1)p+2. Fix γ∈F_p^× with γ^n=1 and nonsquare in μ_n (exact condition: v₂(ord γ)=v₂(n)). Thus γ≠1. Every irreducible factor Q of X^n−1 has a primary module R_Q^k where R_Q is isomorphic as a ring to F_(p^deg Q)[t]/t^P. Its ordinary Jordan multiplicity is k. Relative normal basis gives this because H permutes the original f normal basis coordinates in k cycles of length Pn. Twisted reciprocity α↦γ^(-1)/α is free. In particular there is a single named linear pair {1,γ^(-1)}.

## Weighted formulas

For a partition λ with k padded parts 0≤λ_i≤P in descending order, let a_j=λ'_j, a_(P+1)=0. Over a residue field of size q define
`F_(k,P,q)(λ) = ∏_{j=1}^P q^[a_(j+1)(k−a_j)] [k−a_(j+1) choose a_j−a_(j+1)]_q.`
This is the classical submodule count (rederived below). Define
`T(k,P,q)=Σ_λ F(λ), quad U(k,P,p)=Σ_λ F_(k,P,p)(λ) p^(a_1−a_P).`
For every free twisted character γ, the exact number of integral Galois-subgroup-fixed odd collars in the stated model is

`p^min(b,l) · (p^k−1)p^((k−1)l)/(p−1) · p^k U(k,P,p) · ∏_(all other reciprocal pairs Q,Q') T(k,P,p^deg Q).`

The new factor is U instead of T in the named linear pair; all other residue midpoint pair counts remain unweighted. At P=1, a_1=a_P and U=T, recovering the tame relative formula. At k=1, p^k U=2p+(P−1)p², recovering the full Frobenius formula. For p=3,k=2,P=3,n=2, γ=−1, residue-midpoint count is 76, but U=188; normalized primitive unramified register contributes 4 at l=0. Total actual collar count is 6768 at l=0 and 60912 at l=1 (the latter multiplies by 3 for new v digits and 3 for character lifts). For P=3,q=3 the unweighted/weighted pairs by ranks 1,2,3,4 are 4/8,76/188,5776/17216,2222704/6915824 respectively.

### Why the weight is exactly p^(a_1−a_P)

The odd inertia description has v∈O_U/p^(l+1) primitive, w∈W^⊥, z∈F/W^⊥ for ordinary trace. The relative eigencondition is H(v)=ρv, H(w)=γw, H(z)=γz in their indicated carriers, and ρ^(Pn)=1 reduces to γ. There are p^min(b,l) choices of ρ above each γ. The relative integral normal basis of O_U over its fixed unramified degree-k field (valid by lifting a finite-field normal basis and Nakayama), makes H a cyclic permutation of length Pn; a ρ-eigenvector is determined by its first coordinate in that fixed ring modulo p^(l+1). The eigenvector is primitive exactly if this coordinate is a unit. Thus the primitive coefficient register modulo free target-unit scaling is (p^k−1)p^((k−1)l)/(p−1). The trace requirement is automatically satisfied because γ≠1, so ρ−1 is a unit; Tr(v)=0, Tr(w)=0, including the exceptional p=3 compensation.

The maximal B_v-isotropic midpoint W is equivalent, on each twisted reciprocal pair, to an arbitrary R-submodule on one side and its unique annihilator under the perfect pairing on the other. No freeness constraint. In the named linear pair put λ equal to the type of W on γ^(-1). In an ambient block of k chains of length P, the ordinary trace identifies the γ block with the dual of the γ^(-1) block. Its annihilator W^⊥ therefore has cyclic lengths P−λ_i, by the Smith normal form of the inclusion W⊂R^k; its quotient has lengths λ_i. The γ-eigenspace dimensions in these two actual carriers are k−a_P and a_1, respectively: each nonzero cyclic Jordan chain contributes precisely one fixed eigenvector. Thus the independent two physical digit choices have cardinality p^[k+a_1−a_P]. The constant eigenregister has already fixed the free scalar gauge, so no other identifications or constraints remain. This proves the exact integral weighted sum, including all nonfree midpoints.

### Counting submodules: direct injection/automorphism proof

For M=⊕ R/(t^λ_i), an R-map M→R^k takes its generators into t^(P−λ_i)R^k. It is injective iff its socle restriction is injective, since any nonzero kernel over a finite-length chain ring has a nonzero socle vector. Put r=a_1, s=Σλ_i. The independent socle images have ∏_{i=0}^{r−1}(q^k−q^i) choices, and the remaining generator digits q^[k(s−r)] choices. The automorphism group has size q^(Σ a_j²)∏_{j=1}^P∏_{i=1}^{a_j−a_(j+1)}(1−q^(-i)). Indeed an endomorphism matrix coordinate between lengths x,y has q^min(x,y) choices, and its induced matrix modulo t is triangular by length; Nakayama gives invertibility iff each same-length diagonal block is invertible. Their exact GL proportions yield the formula. Divide injective maps by this action; simplifying the prime powers and Gaussian factors gives F above. This is equivalent to the rank-path transfer formula independently found by Riemann, but our weighted sum retains the endpoints a_1,a_P which that unweighted total discards.

## Independent finite replay

For rank2 directly enumerate Hermite lattices in F_q[t]^2 containing t^P F_q[t]^2, with columns (t^a,u),(0,t^c), 0≤a,c≤P, deg u<c and t^(P−a)u divisible by t^c. The invariant exponents of the lattice are s=min(a,c,v_t(u)), a+c−s; the submodule in the length-P quotient has lengths P−s,P−(a+c−s). Each smallest/large length in (0,P) earns an extra q factor. Nine independent unweighted/weighted counts for q=3,5,7 and P=1,3,5:
q=3: 6/6, 76/188, 722/1970;
q=5: 8/8, 232/712, 5856/18912;
q=7: 10/10, 532/1780, 26142/90078.
These match the partition expression and establish the actual boundary weights in the first wild rank-two control; arbitrary k and l follow algebraically.

## Three genuinely older mechanisms

* [October Session110 module enumeration and shared palette ports](https://github.com/eliottcassidy2000/math/blob/db9682fa7585db97c9bfe408819a3cb5c4ab0bfd/05-knowledge/results/session110_overnight_20261030/MODULE_ENUMERATION.md) applies the classical Birkhoff formula to real tournament modules and separately prices the fixed subspace for named port functionals. Here exactly two actual digit ports require a nonfree Smith endpoint weight.
* [October cyclic attachment lattices / shared alignment](https://github.com/eliottcassidy2000/math/blob/db9682fa7585db97c9bfe408819a3cb5c4ab0bfd/05-knowledge/results/attachment_lattices_square_sum_20261023/lattice/README.md) uses unique integral Hermite basis with two independently marked cyclic periods; the rank-two replay uses the analogous polynomial Hermite basis, with a genuinely different physical carrier.
* [Nim39 simplex socle / 56 nilpotent index](https://github.com/eliottcassidy2000/math/blob/db9682fa7585db97c9bfe408819a3cb5c4ab0bfd/05-knowledge/results/nim39_fraction_dynamics_20261210/SOCLE.md) distinguishes nilpotent Jordan index from rank and actual cyclic monodromy. Our two boundary eigenline dimensions depend on both endpoint sizes of the Smith partition, not just the maximum nilpotence length.

Remaining: selfpaired square-character wild relative factors (especially odd tame order and the ramified trace condition) and global arithmetic descent. No announced shtuka definition or conjecture is proved here.
