# The ordinary Smith defect interval for any number of identified source blocks

The [two-source alignment audit](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7a8d4b6ad138a7ffb11263899479a59ae9fbf0f3/research/heraclitus-source-block-defect-diagonal-matching-smith-spectrum.md) distinguishes the explicit independent sources in the Lean block-sum clause from multiple maps reading a **single** source. Here is the arbitrary-block extension of the ordinary shared-source calculation.

Let M be a free rank-r module over a discrete valuation ring with uniformizer p. For each of m blocks fix its nondecreasing Smith exponent list a_(s,1),…,a_(s,r). Allow arbitrary independent integral basis alignments in the common source, but do not change those individual lists. Then the possible ordinary shared-source defects are **all the integers** between:

- **Minimum:** the sum of the r smallest exponents anywhere among the m lists, counting multiplicities.
- **Maximum:** the sum of the coordinatewise minima after aligning all m lists in their nondecreasing order.

In particular for three rank-two lists (0,2), (1,3), (2,4) the separate defects are 2,4,6, while their shared-source defect can be 1,2,3. The independently sourced sum 12 is not a possible shared-source value here.

## Proof

Pull back the local saturation through each injective rational map to an overlattice U_s of M. With a common source all tests must hold on the same vector, so the uncorrected ordinary defect is the length of (intersection of U_s)/M. Duality gives the length of M* divided by the sum of the dual sublattices L_s. Each L_s has a generator matrix whose columns are p^(a_(s,i)) times an integral basis of M*.

**Lower endpoint.** A full-size minor of the concatenated generator matrices uses r columns, and its valuation is at least the sum of their exponents. This is at least the stated global bottom-r sum. The index valuation is the minimum valuation of all such minors. Choose the r globally smallest columns and assign them distinct coordinate axes. Inside each block this assigns distinct axes to a subset of its basis; complete the rest of that block's basis using its unassigned axes, independently of the other blocks. The selected minor now attains the lower bound, and every block is represented in a coordinate alignment.

**Upper endpoint.** The quotient by the sum is a quotient of M*/L_s for every s. Thus in each p-power layer its dimension is bounded by the minimum of the corresponding dimensions in the individual quotients. Matching the sorted lists in shared coordinates attains all those bounds simultaneously, giving the stated sum.

**No gaps.** Move from the minimizing coordinate assignment to the maximizing one by adjacent transpositions within individual blocks. The other m−1 blocks stay diagonal, and their sum along the two affected axes has exponents a≤a′ after renaming axes. Let b≤b′ be the two exponents being moved. The two coordinate endpoint defects are the aligned and opposed two-list values, in either order. Intermediate alignments use columns (p^b,p^(b+t)) and (0,p^b′), with integer t≥0. The valuation of the index in those two axes is the minimum of a+a′, b+b′, a+b′, a′+b, and a+b+t, by the two-column minors. At t=0 it equals the opposed endpoint; as t rises, it increases one unit at a time to the aligned endpoint. Other axes contribute the same amount throughout. The resulting integer intervals share an endpoint with the next swap interval, hence span every integer between the global endpoints.

## Replay and scope

For three ordinary rank-two blocks over Z₂, tested all 216 triples of sorted exponent lists with entries in {0,1,2}. Normalize block one to the coordinate basis and run each other alignment through all 96 invertible matrices mod 4. In 1,990,656 combined matrices the valuation from the 2-column minors matched the exact interval for each triple. Mod 4 lifts suffice here because all sublattices contain 4M*, so their sum and its index are determined by the images modulo 4.

This classifies total length, not the full list of joint Smith exponents, and not the additional predicates of the source-specific extended defect or a Frobenius comparison map. The independent-source Lean clause remains exactly as cited in the two-block audit; no new Lean theorem or absolute-shtuka gluing is claimed.
