# Project 03: shifted tangent progressions at the sharp scale

The [source obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2dac8f7bb293080b0fdf90bf389f954eed133829/sources/project03-tangent-window-progression-length-and-bad-approximation.md) leaves sufficiency for translated windows open. There is a category–measure split at the sharp scale on a sparse subsequence of good steps.

Let α be irrational, let h(n)>0 with n h(n)→τ>0, and call n accepted at offset β if the principal representative of σ(nα−β) lies in (0,h(n)), for a fixed sign σ. Work in a fixed tail where h(n)<min(1/4,K/n) with K>τ. Put e=||dα|| and c=d e. Assume α is not badly approximable. Choose an increasing sequence of d with c→0, with fixed sign of the principal steps, and take σ so the signed step is −e. Fix 0<a<2√τ and set L=floor(a/√c).

**Category:** For a residual (dense Gδ) set of offsets there are accepted progressions of length L for infinitely many selected d. No larger asymptotic constant than 2√τ is possible for any offset.  
**Measure:** The offsets admitting even one progression of length L in the fixed tail at a selected d have total Lebesgue measure at most 4K/(L−1). Consequently, if the sequence is thinned to make Σ1/L finite, almost every offset has such a progression for only finitely many of these d. This does not exclude progressions at steps outside this subsequence.

### The sharp construction

For each n in [d,2d], choose β so the initial signed error is L e. Along n+jd, 0≤j<L, the signed errors then equal (L−j)e, without wrap for large d. Their products with their respective times are at most
```
(n+jd)(L−j)e ≤ c(2+j)(L−j) ≤ c(L²/4+2L).
```
The right side tends to a²/4<τ. Every inequality is strict, so each β has an open neighborhood with the same witness. At each d the centers are a translate of d+1 consecutive irrational-rotation points, and their maximal gap tends to zero (by density of the forward orbit and translation invariance of gaps). Thus every tail union of these neighborhoods is open dense. Baire gives the claim; a countable intersection over a increasing to 2√τ gives sharp limsup along the same sequence on a residual set. The upper constant follows from the source bound c floor((L−1)²/4)<K and taking K↓τ in progressively later tails. For progressions starting in a fixed earlier tail, discarding any fixed finite initial range costs at most that many terms and does not affect the scaled limsup.

### The same windows are small in measure

The principal signed representatives have constant real increment of magnitude e: each successive difference lies in (−1/4,1/4). From the first and last, (L−1)e < K/n. Write n=r+qd with 0≤r<d and q≥0. If t=n+(L−1)d is accepted, β lies within distance K/((L−1)d) of tα mod 1. Relative to the center rα+(L−1)dα, the endpoint has moved by at most qe≤K/((L−1)d). Hence all offsets for this residue r lie in one circle ball of radius 2K/((L−1)d). Summing over d residues gives measure at most 4K/(L−1), for either orientation. Borel–Cantelli applies without independence. Choosing the sparse subsequence once for any a>0 (e.g. c≤4^−j) works simultaneously for a countable set of a's. Thus the sharp-scale limsup can be topologically generic and measure zero.

The factor 4 in the sharp progression bound comes from maximizing j(L−j), just as in a parabolic tangent band, but here the second ingredient is orbit spacing: grouping by n mod d turns many overlapping candidates into d short arcs. For background on the single-hit version see [Bugeaud–Harrap–Kristensen–Velani, On shrinking targets](https://www.cambridge.org/core/journals/mathematika/article/abs/on-shrinking-targets-for-zm-actions-on-tori/C037DEA8485D7CEEFC0CFA898A9F3DE6). The argument neither determines the Diophantine type of the specific Lean rotation nor settles whether its particular translated minimum admits long runs.
