# Realizing all nested Frobenius enlargement Smith profiles

Let Λ_j=sum_(0≤i≤j) σ^iΛ under a finite unramified Galois action. Let a^(j) be the descending positive Smith list of Λ_j/Λ_(j−1), j≥1, padded with zeros. The [successive quotient theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4f8c850dbd4cdd649102bce8a74288408b5f5220/research/euler-orbit-sum-successive-smith-defects.md) says these lists decrease componentwise. The converse holds: **every such finite list of lists occurs** in a sufficiently large unramified extension and rank.

For each i with a_i^(1)>0, make a basis block of length l_i=1+#{j:a_i^(j)>0}. Let σ apply coefficient Frobenius and rotate the basis by one. Choose the extension degree divisible by all l_i, so this gives a genuine finite Galois action. Give the initial lattice on this block basis exponents

    (0, a_i^(1), a_i^(2), …, a_i^(l_i−1)).

The exponent at position t after j conjugates have been added is the minimum of its j+1 most recent entries in the cyclic word. For t>j all those entries are positive, with minimum the original exponent at t since the positive entries decrease. For t≤j the window includes the zero. Therefore the j-th enlargement clears precisely basis position j, of exponent a_i^(j), for blocks with j<l_i; other blocks are already stable. Taking the direct sum gives exactly the desired Smith lists. The required rank in this construction is the sum of the l_i; optimal rank is not claimed.

For instance [(5,2),(3,1),(3)] is realized by blocks (0,5,3,3) and (0,2,1), in rank 7 and unramified degree divisible by 12. The final defect multiset in this model is the concatenation of the positive enlargement lists and two zeros. Other realizations need not have this same multiset, since the consecutive quotient extensions can change it.

This lifts the [residue-profile theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8a15de17301ed76772d884362aaa6fe0173d7c14/research/riemann-frobenius-orbit-window-sharp-profile-classification.md) to integral increments when rank and unramified degree are allowed to grow. It differs from the [hidden Smith-depth assignments](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3049eb986ffdf9d64301fec42cc40a364b3276e3/research/frobenius-all-increment-profiles-hidden-smith-depth-assignment.md), which keep the residue profile fixed. No ramified or cross-prime descent is assumed.
