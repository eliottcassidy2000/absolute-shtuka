# Project 04: exact first-denominator records and a Hilbert-series blind spot

Work on a smooth projective curve (X) of genus (g\ge2) over an algebraically closed field (k) of characteristic zero. For a genuine pole divisor (B), put (V_m=H^0(X,mK_X-B)) and write (R_m) for its ratio field when (V_m\ne0). This is the [pinned valuation-to-section model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4699fa2d2e60db2248b17452243694008639f610/sources/project04-pluricanonical-pole-divisor-exact-model.md) below Project 04's [algebraic-vs-full field distinction](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M28560.lean#L97-L137). The new claims below are geometric statements in that model, not Lean rebuilds or arithmetic estimates.

## Genus two: all five records, not just the maximum lag

Let m₀ be the first nonzero marked degree, and (L=m_0K_X-B) its residual line bundle. Write A for the hyperelliptic ratio field and K for the full function field. The complete list through first full generation is:

| Residual L at m₀ | Ratio record starting at m₀ | Algebraic onset minus m₀ | Full onset minus m₀ |
| --- | --- | --- | --- |
| Trivial | k, A, A, K | 1 | 3 |
| Degree 1, effective | k, A, K | 1 | 2 |
| (L\simeq K_X) | A, A, K | 0 | 2 |
| Degree 2, effective, noncanonical | k, K | 1 | 1 |
| Degree 3 with (H^0(L-K_X)=0) | cubic rational subfield, K | 0 | 1 |

There cannot be residual degree ≥4 at first denominator: (L-K_X) would have degree at least 2 and hence a section by Riemann–Roch. Degrees 0 and 1 have one section when effective. At degree 2 the canonical pencil has two sections, and every noncanonical bundle has one, again by Riemann–Roch. For degree 3, the complete pencil has two sections. A fixed point P would leave a degree-two pencil, necessarily canonical, so would make (L-K_X\simeq\mathcal O(P)), contrary to first occurrence. The degree-three pencil is therefore basepoint-free and has index exactly 3.

A degree-four bundle has three sections. If its map is not birational, removing the fixed part and factoring through the normalized image gives map degree at least 2 and an image hyperplane bundle of degree at least 2 (it has three sections). Hence both degrees are exactly 2, there is no fixed part, and the image is rational because the three-section degree-two complete series has genus zero. Thus the only failure is (2K_X), a pullback of `O(2)` by the hyperelliptic pencil. Also (K_X(P)) has the two canonical sections with fixed point P. All bundles of degree at least 5 are very ample by [Riemann–Roch point separation](https://stacks.math.columbia.edu/tag/0H2V). These facts give the table and refine the [sharp worst-lag theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/eca403b1dab8004234eed9d51ef8adef26b3af0f/sources/project04-marked-denominator-to-field-sharp-unmarked-transfer.md).

All five rows occur on every genus-two curve for sufficiently large m₀. In the fifth row choose (L-K_X) outside the effective Abel curve in `Pic^1(X)`; Riemann–Roch still makes L effective. For any of the five L, the complementary bundle (m_0K_X-L) has degree at least 5 for m₀ sufficiently large. Choose a section cutting out B and another avoiding all points of B. Their ratio has actual pole divisor B. The stated first occurrence follows from (H^0(L-K_X)=0) and negative degree at every earlier shift (or multiplication by a nonzero canonical section). No formal divisor with unavailable poles is needed.

## On the same curve, identical marked dimensions can hide one step of full-field lag

Take a nonhyperelliptic bielliptic curve of genus (g\ge5), with (pi:X\to E) a double cover. Choose (L_1=\pi^*N) of degree (2g-2), with (deg N=g-1) and (L_1\not\simeq K_X). There are infinitely many choices because the composite of pullback and norm on elliptic degree-zero classes is multiplication by 2. Choose (L_2) of the same degree noncanonical and outside the degree-two elliptic pullback loci. Each locus has dimension at most 1 and there are only finitely many involutions of a genus-(ge2) curve. The [high-degree exception theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2d227bbe977dec2ecf37867dc900a10792f2e00b/sources/project04-marked-curve-high-degree-exception-dictionary.md) says their initial readouts are respectively `k(E)` and `k(X)`. In both cases the next degree is very ample.

Realize both as actual marks in the same large m₀ as above. Both have *identical dimensions in every marked degree*: zero before m₀ (at m₀−1 the residual degree-zero bundle is nontrivial), (g-1) at m₀, and ((j+1)(2g-2)+1-g) at m₀+j for j≥1. But only the first mark waits an extra degree for full field generation. Both already meet the algebraic predicate at m₀. Thus the **entire marked Hilbert series**, even together with the exact algebraic onset and the pole degree, cannot decide full generation. Such curves exist in every genus (g\ge5): take a smooth double cover of an elliptic curve with (2g-2) simple branch points. If it also had a degree-two rational quotient, the two distinct index-two subfields would generate (k(X)); the product map would be birational onto a bidegree-(2,2) curve in (E\times\mathbb P^1) of arithmetic genus 3 by adjunction, impossible.

## The largest index a positive-dimensional complete read can hide is g+1

For any line bundle L whose ratio field R is nonconstant, let (h=h^0(L)), (d=\deg L), and (e=[k(X):R]). After removing the fixed divisor, the map factors through the normalized image carrying a line bundle of degree δ with at least h sections. Since (h\le\delta+1), this gives (e(h-1)\le d). For (d\le g) it gives (e\le g); otherwise Riemann–Roch gives (h-1\ge d-g) and hence
```
e ≤ d/(d−g) ≤ g+1.
```
Equality forces a basepoint-free complete degree-(g+1) pencil, and such pencils attain it on every curve over k. Indeed a general degree-(g+1) bundle has two sections (the special locus is translated effective degree (g-3)); the locus with a base point P is contained in bundles of the form (K_X+P-D) for effective (D) of degree (g-2), of dimension at most (g-1). The same general pencil satisfies (H^0(L-K_X)=0) since its degree there is (3-g) (genus 2 and 3 have the small proper effective loci already described). It can therefore occur *right at the first marked denominator*, with a genuine pole divisor. This sharp unrestricted index is compatible with the quadratic-only rule at high residual degree.

Archive transfers: the [boundary torsion supplier](https://github.com/eliottcassidy2000/math/blob/98f8f343610795f6fe5de3d2393cfebdbd0898ee/05-knowledge/results/planar_jc48_sep08_unit_torsion.md) suggests recording every onset rather than the maximum lag; the [rhombus carrier](https://github.com/eliottcassidy2000/math/blob/a002004e161acf040918b01521e92b00f5f93efb/05-knowledge/results/rhombus_overlap_elliptic_20261011.md) motivates insisting on actual denominators; and the [primitive-element gate](https://github.com/eliottcassidy2000/math/blob/1adf599e635f60ba0ea5e35b4f4d1050f804c0b7/01-canon/theorems/THM-3236-contact-spectrum-primitive-element-and-root-reconstruction-gate.md) separates hidden field index from observer size. The proofs here use complete linear series, not those analogies.
