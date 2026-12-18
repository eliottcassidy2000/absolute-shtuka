# The sharp universal gap above a square-zero mark box is half a box

For every k>=3 over F2, if a nonempty family of marked k-fold square-zero products cannot be served in dimension 2^k, it needs at least **3·2^(k-1)** dimensions. This improves [Shannon's arity-dependent forbidden gap](https://github.com/eliottcassidy2000/abstract-structures/blob/fd697a6920e0a68d140aa8fb4be29b2253083b20/abstract-concepts/witt-hypergraph-no-three-dimensions-above-box.md), and is sharp at every arity over F2. The lower bound holds over any field of characteristic two and for filtered as well as graded quotients.

## Filtered projection

Suppose C has dimension less than 3·2^(k-1), with radical J. Every radical element squares to zero. A nonzero product of k marks embeds a k-box B: any nonzero ideal of that box contains its top monomial. Similarly J^(k+1)=0, as a nonzero product of k+1 would embed a box of dimension 2^(k+1).

Use the B-linear retraction p:C→B obtained by extending the top-coefficient functional and using its perfect pairing. Let M=ker p and I=rad(B). The projection is filtered: p(J^h)⊂I^h for 1<=h<=k, since I^(k+1-h) J^h=0 and the annihilator of I^(k+1-h) in a k-box is I^h. (A monomial of degree less than h can be tested by its complementary monomial.) Thus M⊂J, and dim M<2^(k-1).

## Maximal mixed layer

Suppose some k-product involving at least one element of M is nonzero. Choose such a product with the maximum possible number j of I-factors, and write it b_1···b_j u_1···u_m with m=k-j>=1 and u_i in M. We allow j=0 if only a pure M product survives.

If m=1, multiplication of the single u by the sub-box on the b_i injects a full (k-1)-box in M: the top product on u is nonzero. This contradicts dim M<2^(k-1).

For m>=2, let T run over all subsets of [j] and S over every nonempty proper subset of [m]. Put w_(T,S)=b_T u_S and subtract its projection, so v_(T,S)=w_(T,S)-p(w_(T,S)) belongs to M∩J^(|T|+|S|). These 2^j(2^m−2) vectors are independent. In a nontrivial linear relation choose a pair (T,S) with nonzero coefficient of smallest total degree and multiply by the complementary product b_[j]\T u_[m]\S. All higher-degree terms vanish by J^(k+1)=0. In that same total degree, every different unprojected term has a repeated factor and vanishes; only the chosen unprojected term gives the original nonzero top product. Every projected term lies in I^(|T|+|S|) by filteredness, and after adjoining the complementary box factors belongs to I^(j+|S|). The complementary M factors are nonempty because S is proper. Thus it is a sum of k-fold mixed products with strictly more than j box factors, all zero by maximality. This proves independence. But 2^j(2^m−2)>=2^(k-1) for m>=2, again a contradiction.

Hence every k-fold term containing an M component vanishes. Projecting all named labels to B preserves every marked k-product, and their images generate B since one marked product is nonzero. This proves the gap.

## Sharp examples at every arity

For k=3 use the fourteen [Paley(7) directed triangle marks](https://github.com/eliottcassidy2000/abstract-structures/blob/3db5ad7e803d832dc84e00f0b58d2431c1f1a786/abstract-concepts/paley-two-fano-shores-shared-witt-collision-quotient.md): they cannot all be bases in one binary three-space, but have a twelve-dimensional quotient. For general k append the same k−3 new labels to every triple and tensor its twelve-dimensional quotient with the square-zero box on those new labels. This has dimension 12·2^(k-3)=3·2^(k-1). A putative dimension-2^k quotient would have to be a k-box. Top products in a k-box depend on the wedge of the degree-one classes, so every marked k-set would give a basis. Quotienting their linear classes by the span of the shared k−3 directions would give exactly the forbidden three-space solution to Paley. Therefore the upper construction attains the first possible size above a single box.

The proof is about preserving chosen products in a finite quotient. It neither asserts a multiplicative retraction nor identifies the arithmetic witness.

## Sharpness over every finite even field

There is also a direct example over each F_q of characteristic two. Start with every pair on q+2 labels. No four-dimensional box can serve it, because pairwise independent linear directions in F_q² number at most q+1. But six dimensions suffice: on a four-dimensional vector space take any nondegenerate alternating form, use its value as the sole degree-two product with output in a one-dimensional socle, and kill degree three. The [pair-mark chromatic law](https://github.com/eliottcassidy2000/abstract-structures/blob/9832b9f23d612be7895b86a2b20b08e1dfae6e89/abstract-concepts/witt-pair-mark-budget-chromatic-thresholds-even-fields.md) supplies q²+1 mutually nonorthogonal directions in such a quotient, so select q+2 of them. Append k−2 shared labels and tensor by their box. Quotienting out the shared linear directions would force the impossible q+2 directions in a two-space, so the resulting dimension 6·2^(k−2) is sharp.
