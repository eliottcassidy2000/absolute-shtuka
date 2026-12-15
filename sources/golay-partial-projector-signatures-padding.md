# Golay cosets hide the entire commuting-cut padding from seven-cut reports

[Commuting-projector joint signature padding](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e83f05100eefca886e1bef58c34a95789547aa15/sources/commuting-projector-joint-signature-padding.md) shows that the minimum padding is the sum of the maximum local signature multiplicities minus the number of named slots. Here is an exact hierarchy of which partial joint reports can detect that cost for code cosets.

Let C be a binary linear code on k bits. At each of m primes, choose a distinct coset u+C. Give its 2^dim C words one named slot each; projector i is diagonal with the i-th bit of that slot. The prescribed local projectors commute and are integral even before reduction. Full signatures are disjoint between primes, so optimal simultaneous padding is exactly (m−1)|C|.

Fix a report size t, and let D_t be the binary span of the words of C^perp whose Hamming weights are at most t. Two cosets u+C and v+C agree on *every* joint report of size at most t iff u−v belongs to D_t^perp. Thus exactly 2^dim D_t different report profiles are possible; all cosets are identifiable iff D_t=C^perp.

Proof: the projection of a uniform coset onto any coordinate set S is uniform on the translated projected image of C, with every fiber the same size. The annihilator of that projected linear image consists precisely of the dual words supported on S, read on S. The shift is therefore visible iff one of those words pairs differently with u and v. Taking all S of size at most t gives the assertion. The same criterion says which chosen reports suffice: their supported dual words must span the desired subspace. It compares entire rank histograms, not just marginals of individual bits.

## Extended binary Golay example

For a self-contained code description, start with the polynomial g=1+x+x^5+x^6+x^7+x^9+x^11. Use the 12 shifted generator words x^i g for 0≤i≤11, on 23 coordinates, and append the even parity bit to each. Their leading distinct positions on the first 23 bits give independence. Dot products of all generator pairs vanish, so this dimension-12 code is self-dual. Exhausting the 4096 XOR sums gives the weight counts 1,759,2576,759,1 at weights 0,8,12,16,24 respectively; no other weights occur. Each generator already has weight 8. Equivalently the 24-bit generator masks in hex are:
    800ae3 8015c6 802b8c 805718 80ae30 815c60
    82b8c0 857180 8ae300 95c600 ab8c00 d71800

Thus *every* report on at most seven cuts is identical for all 4096 cosets, yet 12 specific eight-cut reports (the generator supports) recover the coset. Twelve is optimal among banks of reports of size at most eight: a set of eight coordinates supports at most one nonzero dual word, since a weight-8 word with that support must be all ones there. Thus each such report provides at most one independent binary mark. With all 4096 cosets assigned to different primes, the seven-cut reports suggest no discrepancy, but the full lift needs 16,773,120 extra slots. Even two primes already need 4096 extra slots, the largest possible cost for two at this named dimension.

The radius-three syndrome count for length 23 and this length-24 joint signature result concern different observations. The analogy to the Project 11 cut decomposition is conditional: actual factor-membership projectors have not been shown to commute or form these cosets. This example prices a possible loss of joint transport, not the actual Witt padding.

Replay: the generator masks above suffice to regenerate the full weight enumeration (XOR the masks at each of the 4096 binary coefficient choices), pairwise dot products, and rank 12 of the weight-8 subspace.
