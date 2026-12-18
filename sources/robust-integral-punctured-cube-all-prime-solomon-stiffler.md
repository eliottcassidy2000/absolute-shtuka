# Coordinate-punctured cube banks attain the Solomon–Stiffler count over every prime

Take all nonzero binary columns in k coordinates, then delete the nonzero columns from coordinate subcubes on pairwise disjoint coordinate blocks of sizes u₁,…,u_h. Over **every** prime field, every hyperplane misses at least

    2^(k−1) − ∑_i 2^(u_i−1)

remaining columns. Thus ordinary binary Solomon–Stiffler puncturing along disjoint coordinate blocks works integrally, not just modulo 2. The binary fields already attain the bound if all blocks are active under the evaluating form.

This turns the [rank-five high-margin replay](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cbedfb4d58571393f64a217bf9c648406aa07dca/sources/robust-integral-lattice-gluing-exact-rank-five.md) into a proof without finite-field enumeration and extends it to arbitrary rank. It concerns local lattice recovery, not cross-prime Frobenius transport.

## The cube proof

Write N=2^k and N_i=2^u_i. Include the origin when counting the full cube: it evaluates to zero, so has no effect on outside counts. An active block contains some nonzero coefficient of the form. A pivot coefficient pairs the cube assignments, showing at least N/2 nonzeros in a whole active cube. In a binary field an active block has exactly N_i/2 nonzeros, an inactive block none, so the claimed deletion cost is immediate.

For odd characteristic we use one additional fact: for any three nonzero coefficients, any affine level meets at most three of the eight triple assignments. If four met it, pairing along the first bit would give one hit in every pair. The set of sums of the other two bits would then have at most two values. But for two nonzero coefficients in odd characteristic those four sums have at least three distinct values. Fixing all other bits gives the uniform upper bound 3/8 for a level whenever three coefficients are active.

**If one deleted block A has at least three active coefficients**, count all slices along A except the slice where all coordinates outside A are zero. Losing that whole slice costs just N_A/2 against the target baseline. Every other slice contains at least N_A/2+N_A/8 nonzeros. Any other deleted block i removes at most N_i−1 individual nonzeros, so its excess above the allowed N_i/2 is at most N_i/2−1. The available surplus is (N/N_A−1)N_A/8, at least ∑_(i≠A)(N_i−1): the product of the sizes of all other blocks is at most N/N_A, and N_A≥8. It therefore pays for all the other deletions.

**If no deleted block contains three active coefficients but there are at least three active coefficients overall**, the full cube has a surplus of at least N/8. A block with zero or one active coefficient has no extra deletion cost. A block i with exactly two active coefficients can cost at most 3N_i/4 nonzeros, hence an excess of at most N_i/4. If there is only one such block, at least one other coordinate is active, so N≥2N_i. If there are at least two such blocks, their sizes are all at least four and their product is at least twice their sum (start with 4·4=2(4+4) and induct). Hence N/8 covers the total excess here as well.

**If there are at most two active coordinates**, each block has cost at most N_i/2 unless it contains both. In that latter case all nonzero cost comes from this one block; the full cube consists of N/N_i identical slices, so the excess of the full cube above N/2 is exactly N/N_i times the block's excess above N_i/2. Again it covers the deletion.

## Exact Griesmer banks in every rank above a finite threshold

Let d be the required margin, S=2^(k−1), c=ceil(d/S), and expand cS−d as a sum of distinct powers 2^(u−1). If these dimensions u can be packed among c groups of sum at most k per group, use c full cube banks and delete the corresponding coordinate subcubes in each group. The margin is at least d by the theorem. The number of reports is

    c(2^k−1) − ∑ (2^u−1) = ∑_(j=0)^(k−1) ceil(d/2^j).

The equality follows by subtracting floor((cS−d)/2^j) from each cS/2^j and summing by the binary digits. The binary Griesmer bound therefore makes this bank optimal simultaneously over all primes. This is the same packing condition as the [classical binary Solomon–Stiffler construction, quoted in Theorem 1.2](https://research.tue.nl/nl/publications/436dc8ac-05f7-4470-af50-7d7203a7f156#page=3), with the stronger integral guarantee.

In particular I can always pair dimensions u and k−u among {1,…,k−1}, leaving a single middle dimension if needed; hence the exact all-prime Griesmer budget holds whenever c≥ceil((k−1)/2). For rank six, groups (1,5), (2,4), (3) prove all d≥65 without enumerating any prime or minor. This theorem does not settle lower margins not covered by the dimension packing condition.
