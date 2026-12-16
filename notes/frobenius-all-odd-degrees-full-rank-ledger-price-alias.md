# Full pure rank ledgers miss the price in every odd degree at least five

The [quintic two-price example](frobenius-quintic-full-meet-join-alias-different-median-price.md) extends to **every odd degree n=2m+1≥5, over every finite base field**. There are two genuine cyclic coefficient-Frobenius orbits agreeing on the ranks of all pure meets and joins and on every mixed expression using fewer than n distinct labels. Their exact repair prices differ by the central binomial coefficient

    binom(m−1, floor((m−1)/2)).

The first gaps are 1, 2, 3, 6, 10, 20, 35. One mixed expression using all n labels separates the witnesses. This is a noncoordinate construction: the [odd coordinate cancellation](https://github.com/eliottcassidy2000/abstract-structures/blob/cd182a5b0503350674ba76db513eb2fd86c0d454/abstract-concepts/frobenius-proper-rank-parity-trade-and-catalan-price.md) is not contradicted. No global or cross-prime assertion follows.

## Local geometry and exact prices

Over a sufficiently large finite field L, take two arrangements of n planes in dimension three. In arrangement A no line belongs to three planes. In arrangement B a line belongs to the planes of one prescribed consecutive set S of m+1 labels; no different line belongs to three. In the dual plane one can choose the A normals on a nondegenerate conic, or greedily avoid the lines through existing pairs. For B first choose m+1 normal points on one dual line, then greedily avoid every line through any previous pair. A field of size greater than binom(n,2)+1 is sufficient by counting projective points.

Mask the planes by a label set J: keep those in J and replace the rest by zero. Put k=|J|. To minimize the summed distance to all n charts, maximize 2Σ_i dim(W∩X_i)−n dim W. In A the best gain is

    g(k)=max(0, 4k−3n, 2k−2n+2),

where the second and third terms come from the whole ambient space and one of the live planes; the third term may be ignored at k=0. A line gains at most 4−n<0. In B the sole new competitor is the distinguished line, and it has positive score precisely if all S is present; its score then is 1. Consequently the increase in the best gain is exactly one on masks with S⊆J and k≤floor(3n/4), and is zero otherwise.

Form parity banks comparing even(A)⊕odd(B) with odd(A)⊕even(B). For any expression missing a label, toggling that label pairs the two mask parities within each arrangement. The full pure meet is zero in every block; the full pure join has rank 0, 2, or 3 according as k=0, 1, or ≥2, independently of type. Thus the full pure ledgers are equal as well. Additivity of the optimum follows by filtering a trial W along the direct-sum block prefixes: each graded piece of W∩X_i maps into the intersection of the corresponding projected W with the block's X_i. This bounds the score by the sum of the block optima, attained by splitting the trial across blocks.

The common base price 2k cancels after summing, and the price difference for the two banks is therefore

    Σ_{j=0}^b (−1)^(m+1+j) binom(m,j)
       = (−1)^(m+1+b) binom(m−1,b),
    b=floor(3n/4)−(m+1)=floor((m−1)/2).

## Real Frobenius and a fixed small base field

Take n copies of a bank, rotating the chart labels on copy b by b. In an extension of degree n, realize the copies using a conjugate-column basis tensored with the rational bank. Coefficient Frobenius shifts the copies. The same rational optimal trial, insensitive to the circular relabeling of the charts, in every copy gives a Frobenius-fixed repair. Division of the summed distance by n cancels the number of copies, so the above price gap is unchanged. A singleton-mask block distinguishes distinct rotations, ensuring the orbit has exact length n.

Now fix any finite base field F, possibly too small for the original plane arrangements. Construct them over large finite extensions L_d/F of degrees d and d+1, and restrict scalars to F before making the Frobenius carriers. All ledger ranks scale by the corresponding extension degree. The local price also scales exactly: the objective on F-subspaces has a greatest maximizer by supermodularity; multiplication by every element of L_d^× permutes the maximizers because it fixes every chart. The greatest maximizer is therefore L_d-linear, so relaxing the candidate spaces to F-linear ones does not help. After extending the carrier to the degree-n field K, the same invariance makes a greatest maximizing K-space a module over L_d⊗_F K. This finite étale algebra is a product of fields. On each factor the plane arrangement is a scalar extension of a conjugate of the original arrangement. All its line concurrences are unchanged (they are determinant-zero conditions), so the elementary optimum above is unchanged apart from the factor's K-dimension. The factor dimensions sum to d. Hence the lower bound on the optimum price still holds over K, and the choice of the original rational optimizer attains it. For each extension use opposite orientations of the pair of banks. Their direct sum has signed gaps (d+1) times the unscaled gap and minus d times it, giving the unscaled gap over F. Over a sufficiently large F no restriction of scalars is needed.

To separate the ledgers with one mixed rank, pick a label a outside S and read

    rank( (meet_{i∈S} X_i) ∧ (meet_{b∉S, b≠a} (X_a ∨ X_b)) ).

The read vanishes in A. In B the distinguished line can survive only if S is live and every remaining label is live: if an outside label is missing, one tested sum is zero or a single outside plane, which does not contain the line. With all labels live the line survives. Only one rotation aligns the consecutive marked subset. The odd full mask therefore contributes one on the B side that owns it and zero on the other; the restriction-of-scalars subtraction again leaves one.

The signed mask sum was checked for odd degrees five through seventeen against the displayed central binomial formula. The argument uses the exact finite same-prime subspace carrier, not a new Lean compilation or a reconstruction of the complete geometric object.
