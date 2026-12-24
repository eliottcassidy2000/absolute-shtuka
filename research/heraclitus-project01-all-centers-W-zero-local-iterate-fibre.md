# Project01: complete W=0 local-iterate fibre law, including all singular strata

Dec 24 2026. This extends the [W-unit factorial formula and generic W divisor computation](https://github.com/eliottcassidy2000/absolute-shtuka/commit/01e369bb7c7ed25f0b0016186c99ad83e0ab91fd) to EVERY higher-codimension center on W=0 in the explicit normalized alternating-root model. It completes the actual near-fibre census for this fixture, not the global shtuka reconstruction.

Original MIT archive [M33801 L54–100](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M33801.lean#L54-L100), [M95907 L1–70](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M95907.lean#L1-L70) and reading-edition main, still pinned at 4519bc8ca7e223b48dbb5d26e9d5467464bdf840, [PolarizedDynamicalSystemDefinitions L60–105](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/4519bc8ca7e223b48dbb5d26e9d5467464bdf840/Edition/P/AdditionalResults/P/PolarizedDynamicalSystemDefinitions.lean#L60-L105) and [LocalMultiplicitiesAndBackwardOrbits L1–130](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/4519bc8ca7e223b48dbb5d26e9d5467464bdf840/Edition/P/AdditionalResults/L/LocalMultiplicitiesAndBackwardOrbits.lean#L1-L130) actually read; reading-edition blob hashes ad6353205bfc7acb3e30babf57bb0c77f24b3c59 and 002e552ac7a2d15e14ac6877d40d494380921dd4. w305471=localIterateFiber; Loc is uniform in all valuations with fixed center, and w835282=local_multiplicity_add_and_zero. No Lean build asserted.

## Complete formula

Use the [model](https://github.com/eliottcassidy2000/absolute-shtuka/commit/33076d7ded1a6effbda4d74004dd37b3e5e24439) A=k[W,S_1,...,S_r], S_j=e_j(u)/W^(j−1), B=A[H]/(H²−δ), H=V(u)/W^a, a=(r−1)(r−2)/2. The map is powering by d on W and ordered roots; N=d^l, and the characteristic hypothesis is the same as in that fixture. Valuation written additively, extended to ordered roots, generic coordinate point over an algebraically closed ambient field. Consider any center where W has strictly positive value w.

Let h=min{j: reduction S_j≠0}, or h=r+1 if no such j. For h≤r, let z_1,...,z_(r−h) be the residual normalized small-root multiset defined in §1; equivalently
```
Q=bar S_h nonzero, bar S_(h+j)/Q = e_j(z_1,...,z_(r−h)).
```
Write z=#zero members, n_b multiplicities of distinct nonzero residues b, m_c=Σ_{b^N=c}n_b the multiplicity of each Nth-power class. Then
```
Loc(l,D) = N^(h+z) ∏_c (m_c!) / ∏_b (n_b!) · ε_h,
ε_h = 1/2 exactly if h=1, all small normalized residues
      (INCLUDING zero) are pairwise distinct, and some m_c≥2;
      otherwise 1.
```
At h=r+1, the whole special origin has Loc=N^(r+1). At h=1 with generic distinct normalized small roots this recovers N. At h=r, Loc=N^r. At h≥2 even an isolated two-element power merger among the small normalized residues costs its full factor 2; orientation has already disappeared at the special center.

## 1. Split the roots without assuming a rank-one valuation

Put v_i=u_i/W and consider
```
P(Z)=W Z^r−S_1 Z^(r−1)+...+(-1)^r S_r = W ∏_i(Z−v_i).
```
If some S_j is a unit, the minimum of coefficient values is zero. Partition the v_i into those with negative value and those with nonnegative value. Let t be the number of negative-value roots. In the coefficient of Z^(r−t), the product of ALL negative roots is the unique term of smallest value; in every higher degree it is impossible to include them all and the value is strictly larger. No coefficient can have smaller valuation than the one with this unique product. Therefore
```
t=h,   w+Σ_(i≤h) val(v_i)=0.
```
This is the Newton/Gauss minimum argument in an arbitrary ordered value group; no real-valued normalization or division by valuation scalars is required. Call these h roots large relative to W, and call the remaining r−h roots small. For i≤h put d_i=−val(v_i)>0, so Σd_i=w and val(u_i)=w−d_i. For h≥2 every d_i<w, hence every large root itself has strictly positive value, while for h=1 that unique root is a unit. For i>h the normalized small roots v_i are integral; write their residues z_i.

The coefficient of S_h has residue Q=bar(∏_(i≤h)u_i/W^(h−1)). For any j<h, every j-fold product omits at least one of the large roots and gains valuation, so S_j reduces to zero. For j≥h, a term of smallest allowed valuation must include all h large roots and the remaining j−h normalized small roots; terms omitting a large root have higher valuation. Hence bar S_(h+j)=Q e_j(z). This holds even when the latter elementary function vanishes by cancellation. Thus h and the small normalized multiset are determined by the residue field of the center, not by the chosen valuation extending it.

## 2. Orientation disappears strictly at h≥2

Let s=r−h. Large-small pair differences have value val(u_i)=w−d_i; small-small differences have value at least w. Large-large pairs have value at least w−max(d_i,d_j). Since
a=binom(s,2)+s(h−1)+binom(h−1,2),
subtracting a w from the sum of pair values gives
```
val(H) ≥ (h−1)w − Σ_(i<j≤h) max(d_i,d_j)
        = Σ_(i<j≤h) min(d_i,d_j) > 0       (h≥2).
```
This is stronger than a generic Newton polygon statement: every valuation in the stratum, with any further equal-root or mixed-scale degeneration, kills the orientation residue. The same bound holds after multiplying any roots and W by roots of unity, since their values do not change. For h=1 instead the orientation residue equals, up to the fixed ordering sign, the unique unit large root to power r−1 times the Vandermonde of the small normalized residual roots. This is exactly the orientation record from the generic W divisor.

## 3. Actual near-iterate count

At a generic point all Nth-power root images are distinct. Every generic fibre point is uniquely represented by phases (ω,η_1,...,η_r)∈μ_N^(r+1) acting on W and u_i; the output orientation fixes the ordering sign when ordering by those distinct Nth-power images. The phase transforms act on the residue Q by the factor ∏_(i≤h)η_i / ω^(h−1), and small normalized residues by η_i/ω. Preserving Q therefore imposes exactly one product equation on h+1 phases, leaving N^h. Any given allowed assignment of target small residues is independent of the choice of ω: ratios η_i/ω are still free phases. Zero residues permit N choices each; each nonzero power group allows m_c!/∏ n_b! named choices. This proves the product except for ε_h.

For h≥2 orientation automatically has zero residue by §2. For h=1 the large phase is forced to 1. If any small residual roots coincide, H vanishes and imposes no constraint. If all are distinct, H agrees precisely for even permutations of the small residues. A nontrivial power class provides a transposition involution pairing opposite signs, so exactly half the assignments survive. All singleton power classes already have sign +. This proves the claimed ε_h, without an extra factor for the auxiliary coordinate.

At h=r+1 all W and S_j vanish on reduction. The normalized map on A is homogeneous with no common nonzero base zero, and H²=δ has positive ordinary homogeneous degree 2(r−1). All generic preimage coordinates are integral, by finiteness of the map, and a preimage reducing to a point with nonzero base coordinates could not iterate into the origin. Thus all N^(r+1) histories have all coordinates reducing to zero. This verifies h=r+1 rather than extrapolating from a nearby stratum.

## 4. Multiplicativity and mass conservation

Under powering by d, Q→Q^d and z_i→z_i^d, and h is unchanged (including the origin). The zero count is unchanged and power-class factorials telescope. For h=1 the sign half is paid only at the first merger of previously distinct small residues; from then on the Vandermonde is zero. Thus the formula verifies w835282 for every center in the model, including W units from the preceding paper and W positive here. Cardinalities are determined by the residue coordinates at the center (up to embedding), so this is exactly uniform Loc.

Also the local counts sum to full generic degree over the special fibre, not merely across a selected subset of phase lifts. For a given target with h≤r, Q has N nonzero preimages. Zero small roots remain zero; each nonzero target class of multiplicity m can split among its N preimages in all multiplicity vectors with sum m. The sum of multinomial coefficients over these vectors is N^m. When h=1 and target small roots are distinct, all source small residues are distinct and the target fixes one orientation, with ε=1. When target has a repetition but source small residues remain distinct, there are two source orientations, each with ε=1/2; their sum restores the multinomial count. When source small roots repeat, orientation is uniquely zero and ε=1. For h≥2 orientation is always zero. Hence summing over actual special-point preimages gives N·N^(h+z)·N^(r−h−z)=N^(r+1). At the origin the result is immediate. This calculation is a model-specific mass law, not an asserted finite-flatness result for arbitrary maps.

## Exact controls
In F97 used W=t^12 and h large monomial roots with positive deficits summing to 12 (the first deficit is 13−h and the rest 1). Small roots have exponent 12 when residue nonzero and 13 if zero; origin uses all roots of exponent 12. Enumerated independent W and root phases; computed residue S_j directly by selecting subsets with exponent 12(j−1), and H by the elementary pair difference leading term at exponent 12a. Tested r=3,4,5, all h=1..r+1, N=2,3,4 and four residue patterns including zero, collision, opposite and other phase classes. 148,964 actual phase vectors across 180 cases agree exactly; 360 composition tests for subsequent d=2 or3 verify multiplicativity. These are exact finite checks of the residue formula, not a Lean run.

## Connections
Read [THM-1650 Newton polygon small/large branch duality](https://github.com/eliottcassidy2000/math/blob/e9e86d1d974d07eeac93efbc3370073c61bc2a5a/01-canon/theorems/THM-1650-newton-polygon-of-the-effective-dvdk-bound.md#L1-L70); our Gauss minimum handles arbitrary ordered value groups and zero-residue center rather than a fixed two-edge polygon. [Riemann's factorial quadratic chart histogram kernel](https://github.com/eliottcassidy2000/math/blob/e9e86d1d974d07eeac93efbc3370073c61bc2a5a/05-knowledge/results/riemann_factorial_quadratic_chart_histogram_kernel_20261211.md#L1-L70) shows an unlabelled valuation histogram can miss splitting and discriminant; here it is the normalized residual multiset and Q, not valuations alone, that determine local cardinality. [THM-2864 quartic edge/orientation sextic lifts](https://github.com/eliottcassidy2000/math/blob/e9e86d1d974d07eeac93efbc3370073c61bc2a5a/01-canon/theorems/THM-2864-quartic-edge-orientation-sextic-resolvents-and-d8-radicand-product.md#L1-L70) isolates a distinct sign observer and its collision wall. Our strict inequality for H identifies its entire h≥2 degeneration. Earlier weighted cyclic inertia is a field-cover observation, whereas this is exact actual local iterate multiplicity, now complete on every center of one normalized alternating fixture. Not a reconstruction of the missing absolute shtuka.
