# Exact distance-four budgets for the unknown-scale Project 04 sign model

In the [binary projective sign model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c21ff3d3917d881a5c158c4de8383188dd12c69b/sources/project04-binary-projective-sharp-one-error-label-budget.md), suppose there are r independent signs, known rational base and lane coefficients, and an unknown common scalar. All character labels must be distinct. Distance four corrects one wrong report plus one flagged erasure, or three erasures.

Put q=r+1. Let s be the first check rank satisfying N=q+s≤m=2^(s−1). **For every s≥7, the exact distance-four budget is N or N+1**, according to the following rule:

* If N is even, use N unless N=m−2.
* If N is odd, use N exactly when N≤5·2^(s−4)−5.
* Otherwise N+1 is necessary and sufficient.

For example r=27 takes 35 labels, r=29 takes 38, and r=54 takes 63. The last example skips 62 by a zero-sum obstruction; its optimal 63-column check bank is not contained in an affine hyperplane. This is a finite sign model after the base is known, not a field-height or global comparison bound.

## Translate the constraints to a cap

An affine evaluation code has dimension q, contains the all-ones word, and has no weight-two word in its dual because the character labels are distinct. In a rank-s parity-check matrix, distance four means that the columns are a sum-free subset A of F₂^s not containing zero, with no repeated columns. The all-ones word is equivalent to the XOR of A being zero. Finally every linear hyperplane must miss at least four columns: rank excludes missing zero, zero-sum excludes missing an odd number, and distinct character labels exclude missing two. Conversely these conditions recover the required code and labels. The translation bound |A|≤2^(s−1) follows since A and a+A are disjoint for any a∈A.

The size calculation uses the [Davydov–Tombak structure theorem](https://www.mathnet.ru/php/archive.phtml?jrnid=ppi&option_lang=eng&paperid=669&wshow=paper), in the [sum-free quotient formulation recorded by Lev](https://math.haifa.ac.il/seva/Papers/SFF5n.pdf#page=2). Writing u=2^(s−4), above size 9u/2 it says that A lies in a nonzero affine hyperplane coset or in a pullback of a five-point cap in a four-dimensional quotient. Indeed the possible nonaffine quotient sizes are 2^(k−2)+1, and k≥5 yields density at most 9/32 in the original group.

## Exact feasibility at the first rank s

Minimality of s gives N≥m/2+2. If N=m−2, the cap must lie in a hyperplane coset by the structure theorem; the two omitted columns cannot sum to zero whereas the full coset does. For every other even N in the range, choose a zero-sum subset in that coset. One can delete the even-sized complement using disjoint four-point affine planes, with a six-point zero-sum seed when the size is 2 mod 4 (two disjoint three-point lines in a reserved four-dimensional space). The complement has size 0 or between 4 and m/2−2, so there is enough room. Any other hyperplane cuts the coset in at most m/2 points. The only possible weight-two dual obstruction would include an entire half coset and exactly two other columns. The half coset sums to zero, but those two distinct columns do not, so there is no obstruction.

If N is odd, a nonzero affine coset is impossible for a zero-sum set. Above 9u/2 the structure theorem gives the pullback of five nonzero points. An odd-cardinality sum vanishing in the quotient has to use all five fiber counts odd: one or three quotient points cannot sum to zero, and there are at most five. Since each fiber has even size u, N≤5u−5. For u≥8 the largest odd integer at most 9u/2 is also ≤5u−5, so this bound applies unconditionally. It is attained, and so is every odd N in the first-rank range below it. Take a five-point circuit (a basis of F₂^4 and its sum) and choose odd fiber sizes between u/2+1 and u−1 adding to N; their smallest total is 5u/2+5≤4u+2. In each fiber translate the chosen H-coordinates by their XOR to make that XOR zero (the fiber size is odd). A hyperplane nontrivial on H misses at least one point from each fiber, hence at least five. A nonzero hyperplane trivial on H misses whole nonempty fibers, hence at least four points. This ensures valid labels in addition to zero sum.

## One extra label always suffices on failure

Use rank s+1. If the failed N was m−2, the new length is m−1=4u'−1, with u'=2^(s+1−4), which fits the same five-circuit construction. If the failed N was odd, the new length is even. In a nonzero affine coset of dimension s, take parallel two-dimensional planes whose quotient positions form an affine basis, to charge four outside any hyperplane missing a whole plane. A hyperplane cutting the planes misses two points from each plane and hence at least four. There are s−1 basis planes. Add disjoint further planes to get the needed size; if the size is 2 mod 4, also take a six-point zero-sum seed in a reserved four-flat. The basis planes can avoid that reserve: the quotient points outside its two-flat still affinely span the quotient. The lengths in question are at least m/2+3, enough for 4(s−1)+6 when s≥7, and at most m, half the new coset, so the reserve and additional planes fit. Zero sum and distinctness hold throughout.
