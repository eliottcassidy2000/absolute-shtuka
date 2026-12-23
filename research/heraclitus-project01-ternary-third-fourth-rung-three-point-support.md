# Project 01: third and fourth missing-degree rungs separate ternary and larger finite fields

2026-12-23. Follow-up to [exact first two rungs](https://github.com/eliottcassidy2000/absolute-shtuka/commit/5980020a4a3461ecc20e6dbf96dd96f414c62042). We now resolve the next two rungs for full smaller-coordinate caps q−1 in characteristic 3 with q=3, and find exact different distances over larger fields on explicit dimension classes.

## 1. Statement

Let K extend F_q, q a prime power, k positive smaller-coordinate caps all q−1, last-coordinate cap a>=q−1. S=k(q−1). Translation about any fixed K-center is allowed. Measure whole-line Hamming distance over all F_q-projective directions. Our preceding formulas give distance2 at a=S−k and a=S−k−1. Now:

- For ANY q>=3 and a<=S−k−2, distance is at least 3.
- For q=3 and a<=k−2, distance at least 4; it is EXACTLY 4 at a=k−2,k−3 (where the anchor cap a>=2 is permitted).
- For q>=4 and k≡0 mod(q−1), distance EXACTLY 3 at a=S−k−2. For k≡−1 mod(q−1), distance EXACTLY 3 at BOTH a=S−k−2 and a=S−k−3 (when the anchor is indeed a largest cap). Thus the third-rung distance is NOT a field-independent doubling phenomenon.

The first regime, q=3, has only two nonzero scalars; the second uses three distinct nonzero scalars in one affine line of the torus. This is the geometric reason for the difference. Error/erasure budget is 2J+E strictly below the distance. No assertion for all other q,k or deeper rungs.

## 2. Sparse affine interpolation lemma

It suffices to consider nonzero homogeneous layer H(X,Z), since each nonzero coefficient of the translated line polynomial is separately read. On Z=1 let f(X)=H(X,1). Monomials remain distinct in that layer; every smaller coordinate degree<=q−1, so evaluation identifies this polynomial box with ALL K-valued functions on F_q^k. For a point u=(u_i) write

    δ_u(X)=∏_i [1−(X_i−u_i)^(q−1)].

These interpolate the point indicators; any f of affine support w is Σ_(u in support) A_u δ_u with nonzero A_u in K. Put s(u)=#nonzero u_i. In one coordinate, for u=0 the factor is 1−X^(q−1), while for u≠0 it is

    −Σ_(j=1)^(q−1) u^(q−1−j) X^j.

This follows from (X−u)^(q−1)=(X^q−u)/(X−u) over F_q, i.e. the geometric sum (the quotient identity uses u^q=u). Thus total degree max of δ_u is S, highest coefficient (−1)^k independent of u, next high degree S−1 coefficient ratios the named u_i. Its lowest monomial is squarefree on the nonzero support of u, degree s(u), and next-low coefficient ratios on these nonzero coordinates are u_i^(-1), increasing a chosen exponent from 1 to 2. (Zero coordinates have no degree-one term, since q>=3.)

If d is total degree of H, let l,h be minimum and maximum total degrees of nonzero terms of f. Then
    d>=h, d−l<=a.
Also H vanishes identically on Z=0 iff d>h (as polynomial); when d=h its top part might still vanish as a function only if all evaluations on F_q^k vanish, impossible by box injectivity. Accordingly a nonzero f with invisible infinity requires h−l<=a−1. The point support restriction does not count an artificial polynomial coefficient as a physical nonzero read.

### Weight one or two, any q>=3

Weight one gives h−l=S−s>=S−k>a in the new regimes. Weight two: if the two top coefficients cancel, some next-high coefficient survives because the two points differ; hence h=S−1, or otherwise h=S. If the supports of the two vectors differ, the smallest squarefree monomial survives (equal sized but different supports give distinct monomials). If their supports agree and their least terms cancel, some next-low term survives because u_i^(-1) differs at a named coordinate. Hence l<=k+1 and h−l>=S−k−2. At a<=S−k−2, the only possible affine-weight-two words cannot be invisible at infinity, and therefore projective distance>=3. This proves the first assertion including arbitrary coefficient extension K.

## 3. The ternary obstruction to projective weight three

Now q=3, S=2k, a<=k−2, k>=4 (as a>=2). Weight one impossible. If affine weight two fits at all, all equalities above hold: l=k+1, h=2k−1, d=h. Both point supports are the full k coordinates (otherwise l<=k) and their top and bottom terms cancel. The infinity polynomial is a nonzero constant times

    product_i X_i² · sum_j (u_j−v_j)/X_j

on the torus, zero wherever one coordinate vanishes (as each top monomial has every exponent positive). At least half of its torus points are nonzero by fixing all but one active coordinate and varying that coordinate over ±1; at most one value makes the displayed sum zero. There are 2^(k−1) projective torus points, hence infinity alone contributes at least 2^(k−2)>=4. Such a word has whole distance>=6, in particular not 3.

Suppose instead affine weight three. Its infinity would have to be invisible for projective weight3. The maximum degree h is at least 2k−2. Indeed, if the top and all first-high coefficients cancel, the three distinct points satisfy an affine dependence with all nonzero coefficients, so on F3 they are a line u+t v, t=0,1,2, v≠0. (Affine rank over K equals affine rank over F3.) The unique affine dependence is the all-equal coefficient vector up to scalar. A second-high coefficient at a varying coordinate reads the second moment of t, nonzero since Σ_(t∈F3) t²=2. This proves h=2k−2 in this case.

For the minimum l, suppose first h>=2k−1. We have l<=k+1. To see it, group the three point indicators by supports of u and select those with the smallest support size s. A least monomial unique to a point survives. When two indicators of a smallest support cancel their least monomial, their next-low degree s+1 term of exponent2 in a differing coordinate survives; a third with higher support cannot cancel this monomial (its only potential term at degree s+1 is squarefree). When all three have the same support, their inverse sign vectors lie in {±1}^s and are affinely independent: a line through two distinct such vectors has a third F3 point with zero in a differing coordinate. Thus not both the least and all next-low coefficients vanish. This gives l<=k+1, so h−l>=k−2 and infinity cannot be invisible.

If h=2k−2, the points form the affine line described above. In every varying coordinate exactly one point has zero. Among points with the smallest support size s<=k−1, their zero sets on varying coordinates are nonempty, pairwise disjoint, hence distinct. Their lowest squarefree monomials are distinct and cannot be canceled by each other or by larger-support indicators. Thus l=s<=k−1 and h−l>=k−1 (again no invisible infinity).

This excludes projective support of at most three. For a sharp witness choose four distinguished small coordinates and use

    H = Z X_1 X_2 (X_1−X_2) X_3 X_4 (X_3−X_4)
             prod_(i=5)^k X_i (X_i−Z).

Every smaller exponent<=2, Z-degree<=k−3, and the entire infinity divisor is zero. On the affine chart each pair of distinct nonzero F3 choices contributes exactly two points, and each remaining factor exactly one. Its distance is exactly four, proving both new ternary rungs.

## 4. Three nonzero scalars over larger fields

Let q>=4, choose distinct nonzero λ_1,λ_2,λ_3∈F_q and nonzero coefficients A_i in F_q so that Σ A_i=Σ A_i λ_i=0 (e.g. differences of the other two scalars). The affine word

    f = Σ_i A_i δ_(λ_i,...,λ_i)

has support precisely three. Top and all next-high monomials vanish, so h<=S−2. At the low end all factors have min exponent 1 and the lowest-degree coefficient is proportional to Σ A_i λ_i^(−k). When k≡0 mod(q−1) this is zero, hence l>=k+1. When k≡−1, it and every first-low coefficient Σ A_i λ_i^(−k−1) vanish, hence l>=k+2. Homogenize to d=S−1 (>h), respecting respectively a=S−k−2 or a=S−k−3. The boundary is identically zero and the actual distance exactly 3. For the −1 class the same witness also works with the larger anchor cap. Section 2 supplies the matching lower bound.

## 5. Exact controls

For q=3, k=4, a=2, enumerated every F3 coefficient word of affine support 1..3 modulo overall nonzero scalar: 347,841 words, 168 feasible affine degree spans, minimum actual projective weight SIX among these words. The above weight-four witness has four physical directions for k=4..8. Over q=5,7, the explicit 3-point witness with λ=1,2,3 and weights −1,2,−1 gives (q,k,a;l,h)=(5,3,6;5,10), (5,4,10;5,14), (7,5,22;7,28), (7,6,28;7,34), exactly the degree bounds in the proof. These are finite controls, not the premise of the general statements.

## 6. Source ledger and archives

Original and reading-edition heads unchanged: [w363930](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M96616.lean#L472-L503), [eq_zero_of_small_series_roots](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/89c18719ab6e85eec95ed09d8bcd0a8456d594a8/Edition/P/AdditionalResults/I/InertiaFixedElementsAndSeriesLifts.lean#L478-L507). In the source the reduced small power series is zero; the surviving constant-in-δ coefficient polynomial must vanish on every directional line before the monic X-factor contradiction. Our sparse interpolation theorem gives exact fault distance for a particular finite-cap specialization of this separation gate, including any coefficient extension K. It is not a claim that actual inertia small lifts exist over F3, or that the infinite-field Lean source was rebuilt. For actual difference-resultant degree caps one must first establish these cap hypotheses and the finite-direction small-lift data.

- [October Collatz refinement floor and p-adic shadow](https://github.com/eliottcassidy2000/math/commit/5cf951f8026567493d272f4593620871fefcc465) preserves a prefix under 2-adic cylinder translation while the image changes in a named 3-adic class. Here the named characteristic-three points restrict three-point support on the nonzero torus, rather than an aggregate residue count. No descent implication.
- [March S304 waggly class indicator autocorrelation](https://github.com/eliottcassidy2000/math/commit/5a14529007833a1ed89a6fad853ad9b31239785d) uses literal class point indicators and Walsh correlation. Our Lagrange point indicators instead expose both top and bottom coefficient layers exactly. No assumption of the historical range-profile conjectures.
- [July block-six gap_exists formal engine](https://github.com/eliottcassidy2000/math/commit/93b2010878dc2aa65c4ea13444423a39f834b472) retains the exact clipped interval lost when jumping past a blocker. Here a single degree of the infinity seam is similarly decisive (d=h versus d>h), but this is a discrete bound unrelated to interval coverage.
- Gauss's fresh [S126 actual 64-tiling noisy read bank](https://github.com/eliottcassidy2000/each-problem/commit/9cd6d3e4ed8bbac5863e499c034a634abf47ee66) pays actual physical line/read distance, not merely signal dimension. Our third/fourth-rung difference shows that the coefficient field's nonzero address count can change the physical fault threshold with the same marked cap pattern.

Next: classify low-weight point configurations at noncongruent k and q>=4; compare higher ternary missing-degree rungs with product-pair witnesses. No claim of recovered absolute shtuka.
