# M82773: height-one prime and converse unit-kernel ramification

Original [M82773 lines 1231–1301](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M82773.lean#L1231-L1301), edition [PlacesValuationsAndZeroDensity lines 1237–1308](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/ebfb7833ed6b1d16a628033b1788a0b22f8dde2b/Edition/P/AdditionalResults/P/PlacesValuationsAndZeroDensity.lean#L1237-L1308).
- w521298 = maximalIdeal_ne_bot, a direct use of the previous DVR nonfield instance.
- w926566 = height_one_prime_eq_maximal: a height-one prime in the local Dedekind ring induces the original normalized place. The proof shows inclusion of valuation subrings via p.intValuation_le_one, excludes the top ring, uses valuation-ring comparability, and compares two surjective normalized valuations.
- w689151 = liesOver_tower_aux: an actual extension with additive scaling e>0 preserves both weak and strict valuation-ring membership, including zero via injectivity and separate zero clauses.
- w151543 = exists_prime_over_place: a height-one prime of the integral closure gives a place of the extension. Its restriction is trivial on the base field k because both c and c^(-1) lie in the integral closure, making their valuations <=1 multiplicatively and product1. The next source edge is w447767 / prime_over_place_liesOver.

No standalone Lean compilation claimed.

## Independent converse and exact witness

Let v:K*→Z be a normalized nontrivial additive nonarchimedean valuation, pi a uniformizer, and w:K*→Z another nonarchimedean valuation, not necessarily surjective. Write U_v={x:v(x)=0}. Then
```
U_v subset U_w  iff  w=e v for some integer e>=0.
```
If w is nontrivial, e>0; if w is surjective, e=1. This is strictly the rank-one situation.

Proof: each x factors as pi^v(x) times a v-unit; unit-kernel inclusion gives w(x)=w(pi)v(x). To rule out negative e without assuming a valuation-ring orientation predicate, use just the two v-units 1 and 1−pi. Their sum/difference is pi, so the nonarchimedean inequality gives w(pi)>=0. Conversely scaling by e>=0 preserves the unit kernel. Surjectivity of w makes eZ=Z, forcing e=1. In an extension L/K, restrict w on L to K: its image need not be all Z, and e is exactly the ramification index whenever the restriction is nontrivial. This supplies a converse to the source's preservation-of-membership direction, with the nontriviality clause explicit.

Finite witness form: fix pi and any named x. If w(x) != v(x)w(pi), the element x*pi^(-v(x)) is a v-unit but not a w-unit. If w(pi)<0 then 1−pi is another witness. Thus any actual disagreement with scaling has a unit-only certificate of one of these two forms. Agreement on a finite multiplicative bank does not show agreement on all of K: its relative index may be larger than 1, as in the earlier [relative normalization note](https://github.com/eliottcassidy2000/absolute-shtuka/commit/5f02ded522e95811ce8723ba29735860bfcfccaa). For global gluing one must certify the primitive valuation subgroup or independently fix the ramification scale. See the [joint degree budget](https://github.com/eliottcassidy2000/absolute-shtuka/commit/7b9109beb4c2458dfc3d75eda4cb7fa893bc8f22).

The source's behavior is therefore not a merely numerical correspondence: actual local unit compatibility forces the rank-one restriction, and absolute normalization removes the residual integer scale. This is local valuation theory only, not a construction of the missing absolute shtuka/cohomology object.
