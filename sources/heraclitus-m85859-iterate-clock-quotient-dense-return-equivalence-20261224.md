# M85859 clock resampling is reversible on divisible quotient exponents and preserves return finiteness

2026-12-24. Completed [original M85859 L235–EOF](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M85859.lean#L235) and [reading edition ValuationModelsAndSchemeIterates L235–EOF](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/4519bc8ca7e223b48dbb5d26e9d5467464bdf840/Edition/P/AdditionalResults/V/ValuationModelsAndSchemeIterates.lean#L235). Independently located and read the actual [original M33801](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M33801.lean) from M83732→M28284→M33801, compared with [PolarizedDynamicalSystemDefinitions](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/4519bc8ca7e223b48dbb5d26e9d5467464bdf840/Edition/P/AdditionalResults/P/PolarizedDynamicalSystemDefinitions.lean).

## Exact crosswalk

w252381 = ideal_le_defectIdeal_map; w202297 = aeval_iterateCoordinates; w337520 = iterateCoordinates_isHomogeneous; w564616 = bind_iterateCoordinates_mem_ideal; w931700 = iterateCoordinates_pole_scaling; w446377 = iterateScheme; w681182 = iterateScheme_map_iterate; w776160 = quotOfIterate. The actual base type w911996 = Scheme2, w662836 = On2 (just ideal annihilation), v527894 = HasDenseRange, w731249 = HasFiniteHypersurfaceReturns, w069986 = jet_block_map_eq_top of Quot. Note On2 does not add a nonzero condition. These are explicit source definitions, not names guessed from prose.

The positive-iterate scheme S_b keeps I, n, M, the field and all homogeneous coordinate data types; degree changes to d^b and coordinate map to F^b. w681182 gives (F^b)^j = F^(bj) on every field-valued point; pole scaling follows by exact powers. w776160 reuses T, m, D, both contractions, scale, transcendence, fibre data and only multiplies the quotient exponent by b. This is a clock change, not a construction of the previously missing map F.

## 1. The exact inverse of quotOfIterate

At the data level there is a natural bijection

    Quot(S_b)  <-->  {Q in Quot(S): b divides Q.b}.

Forward is the actual w776160; reverse: for Q with exponent e=b c>0 put new exponent c and leave every other field fixed. The degree constraint T.d=d^e=(d^b)^c holds; the only two clock-sensitive hypotheses (step and w069986) are identical under w681182, including the field-of-ratios inclusion in step. All other fields have the same carrier by construction. The two transformations are inverse on records modulo proof irrelevance. In particular the images for b and c intersect exactly at the image for lcm(b,c). For b|c they are nested in the expected direction. No assertion is made that a quotient at one exponent can have its exponent changed with the target map fixed: d≥2 makes the exponent uniquely determined by T.d whenever it exists.

This is a direct mathematical/data-level extension, not a newly compiled Lean declaration.

## 2. Sampled strong orbit density is exactly preserved

For x on S, write f=F, and let Dense_b(x) mean HasDenseRange for S_b literally as defined in M33801: each arithmetic progression of sampled times meets the nonvanishing locus of every homogeneous P not in I. Dense_1 implies Dense_b by replacing a+j l by ba+j bl.

Conversely assume Dense_b. For any homogeneous P not in I and any a≥0, the pulled-back homogeneous P_a=P∘f^a is not in I. If P_a were in I, since f preserves the zero locus, P(f^n x)=0 for every n≥a. In particular all sufficiently late sampled times would vanish, contradicting Dense_b for P with clock step 1 and late start. So P_a not in I, homogeneous of degree d^a deg(P) by w337520. For an arbitrary positive step l, apply Dense_b to P_a at sampled clock start 0, step l; some j gives P(f^(a+blj)x)≠0. These times lie in the original progression a+lℕ. Thus Dense_b implies Dense_1. No dominance assumption is added; density itself forces the specific pullbacks nonzero modulo I. Also Dense_1 is preserved by forward shift since On2 is preserved and every arithmetic progression after that shift is a progression before it.

## 3. Finite hypersurface returns is equivalent at every positive sampling period

If S has finite returns as defined by w731249, each S_b does, by the density equivalence and injectivity of j→bj. Conversely if S_b has finite returns, consider any Dense_1(x), homogeneous P not in I, and split the original zero-time set into b residue classes. Each shifted point f^a x (0≤a<b) is Dense_1 and hence Dense_b. In the a-th residue the times correspond to the finite sampled return set at that shifted point. The finite union is finite. Therefore w731249 for S iff w731249 for S_b.

This is precise invariance of the *strong progressions-based* density notion and finite returns, not a declaration about ordinary Zariski density sampled once (which would require separate argument), an orbit period, or absolute shtuka geometry. In an attempt to find the original theory's clock, passing to a positive Veronese time period changes neither this strong density nor this finite-return property. The actual global height/comparison object still needs construction. Next source audit: identify actual downstream uses of w776160/quotOfIterate; neither this inverse nor the preceding [scalar normalization obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/commit/85239353146ee7dc2588e40a243043bb6d54e393) supplies the source map or a global cohomology theory.
