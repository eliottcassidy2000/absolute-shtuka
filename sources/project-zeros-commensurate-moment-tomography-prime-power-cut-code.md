# Mixed-grid phase tomography is a prime-power cut code

This extends the [signed cubic probe on nested grids](https://github.com/eliottcassidy2000/math/blob/814cdc52f6171f747682c01f10481996d5c9d77e/research/nested-grid-phase-signs-three-moment-complete-bank.md) and the [fixed-lift sign cut code](https://github.com/eliottcassidy2000/absolute-shtuka/blob/dce50af5db92df70a95a20fefb9f88e33489329e/research/hardy-shtuka-common-origin-pair-probes-cut-code.md). Widths m_i are positive integers, or rational widths rescaled to integers. A_i is the effective origin modulo m_i. On one common uniform shift X, set E_i(X)=m_i B_1({(X−A_i)/m_i}), with B_1(x)=x−1/2. Pair reports mean one covariance and one oriented signed cubic taken as a block. No statement about corruption of individual bits within a pair block is intended.

## Non-nested pair formula and exact readout

For two widths write m_i=hr,m_j=hs, where h=gcd(m_i,m_j). Set a={ (A_i−A_j)/h }. Then
```
E[E_i E_j]   = h² B₂(a)/2,
E[E_i E_j²]  = h³ B₃(a)/3,
E[E_i² E_j]  = −h³ B₃(a)/3.
```
Here B₂(x)=x²−x+1/6, B₃(x)=x(x−1/2)(x−1). The two moments together give the labeled difference A_i−A_j modulo h, not merely its absolute magnitude. Indeed B₂ determines a up to a↔1−a, and B₃ resolves exactly that ambiguity except at a=0 or 1/2 where it does not exist.

For the proof take X=h(K+t), with K uniform modulo rs, t uniform on [0,1). Given t, K mod r and K mod s are independent by CRT. On grid i the conditional mean is h B_1({t−A_i/h}), and the conditional second moment is h²[B_1({t−A_i/h})²+(r²−1)/12]. These follow by averaging r equally spaced ramp values, with a cyclic shift of K allowed. Grid j has the same statements with s. Multiply conditional means and moments and integrate over t. The Bernoulli identities follow by splitting at a: the derivative with respect to a of the product integral with B₂ is B₂(a), vanishing by oddness at a=0; the product of two B₁ ramps gives B₂(a)/2. This matches the nested calculation and uses no nestedness.

## Exact graph criterion, including faults

Let G be an undirected graph of observed pairs, with parallel edges allowed for independent repeat reports. For each p^k dividing at least one width put S_(p,k)={i:p^k divides m_i}. Ignore singleton sets. The phases are identifiable up to one common translation **iff** G and every induced graph G[S_(p,k)] are connected.

In fact the smallest Hamming distance D between the pair-report vectors of two phase configurations not related by translation is the minimum edge connectivity among G and all these induced graphs. Thus arbitrary corruption of t pair reports is correctable exactly when every cut in each required graph has at least 2t+1 edges.

Sufficiency: if two charts agree on remaining edges, their coordinatewise differences agree modulo the edge gcd. Connectivity first forces all differences to have the same fractional part. After subtracting it, for each prime power the appropriate induced connectivity forces all involved differences to agree modulo that power. The ordinary generalized CRT then gives the common integer translation. Deleting fewer than the stated minimum number of edges preserves all needed connections.

Necessity: for a cut of G itself, add one common noninteger shift to its first side and none on the other. Only crossing edges change. For a cut of G[S_(p,k)], add p^(k−1) on its first side in the p-primary residue and zero on the second, setting every other prime-primary residue to zero. Representatives exist by CRT. Edges to outside vertices do not see this change, since those widths have p-exponent below k, and edges within either side retain the same difference modulo their gcd. Exactly the named cut edges change, and the two charts cannot differ by one translation. The usual disjoint-radius Hamming argument gives the fault threshold, also for parallel reports.

## When a tree is enough

For n≥2, a tree is the smallest possible noiseless probe bank if one exists. Give edge ij the weight Ω(gcd(m_i,m_j)), where Ω counts prime factors with multiplicity. A maximum-weight spanning tree succeeds precisely when its weight is Σ_(p,k)(|S_(p,k)|−1), summing over nonempty sets. Reason: the weight counts all induced tree edges over all the required sets, and each induced forest contributes at most its size minus one. The equality holds exactly when all required induced sets are connected. Widths (6,10,15) need the triangle, not any spanning tree. More generally, give each unordered vertex pair its own distinct prime and give each vertex the product of the primes incident to it. Then every comparison is indispensable, since the corresponding prime belongs to just two widths. In the nested case, a star centered on the largest width suffices for this block model; a star centered on the smallest generally does not.

## Arithmetic interpretation and check

The pair graph is an exact topology of which overlaps carry a specified residue. It does not assert the Lean source has already supplied the same input law, nor that actual prime chart widths share this arithmetic model. The [arbitrary-width prefix carry](https://github.com/eliottcassidy2000/abstract-structures/blob/c820fc44508702aeecbaf7156881eeed80df3270/abstract-concepts/fermat-arbitrary-width-prefix-carry-quadratic-transform.md) is a separate test of integrality after choosing a chart. Here the gcd comparison describes what that chart's pair observations could reconstruct.

I also integrated exactly on intervals between all jumps for widths 1–15 and every pair of integral phases (14,400 cases). For interval length u and doubled ramp values a,b at its left endpoint, the covariance contribution after multiplying by 24 is 6abu+6(a+b)u²+8u³, and the cubic contribution after multiplying by 96 is obtained from the coefficients [ab²,4ab+2b²,4a+8b,8] by integrating and multiplying by 12. Over one common period L, the total expected integers are 2L(6R²−6hR+h²) and 16LR(R−h)(2R−h), where R=(A_i−A_j) mod h.

## When reports glue, and the exact size of the missing register

The graph condition above decides uniqueness; existence is a distinct cycle test. Suppose a claimed pair report first passes the single-pair Bernoulli curve test so that it yields an oriented residue r_ij mod gcd(m_i,m_j), with reversal changing the sign.

1. Reduce every r_ij modulo 1. Its oriented sums must vanish around cycles in G. If so, select fractional vertex phases f_i mod 1 by integrating along a spanning forest.
2. Subtract f_i−f_j; the residual observations are integers modulo the edge gcds. For every p^k require vanishing oriented sums modulo p^k around cycles of G[S_(p,k)].

These tests suffice. Fix a prime and work from k=1 upward. At level k, cycle vanishing yields a Z/p^k potential on each component. Its reduction differs from the already chosen level-(k−1) potential by a constant on every such component (including isolated vertices). Adjust by a lift of that constant, and continue at the next level. Edges from a vertex outside S_(p,k) cannot impose a constraint at level k. Assemble the resulting residues over the primes by CRT at each vertex and restore the fractional phases. One fundamental cycle basis suffices in each required graph. In particular a complete pair panel has a triangle-based *existence* test because every required induced graph is complete, whereas sparse panels can require arbitrarily long cycles. On a tree the cycle tests are empty even when the reconstructed chart is not unique.

When G is connected and the reports glue, the number of distinct compatible charts modulo global translation is exactly
```
∏_p p^( Σ_k (c_(p,k) − 1) ),
```
where c_(p,k) is the number of components of each nonempty required prime-power graph. For fixed fractional phases up to translation, count homogeneous solutions instead of one particular solution. At each level k the lifts of previous residues have one independent base-p digit per component: a compatible potential lifts by the same argument above, and its homogeneous variations are exactly the constant digit shifts on each component. The global-translation action costs one common digit per level; it is free modulo the lcm of all widths, since a translation fixing every phase is a multiple of each width. Example: widths (6,10,15) with the two-edge path through 10 always glue, but there are exactly three compatible charts up to translation, since the prime-3 pair is not measured. Adding the missing edge eliminates precisely this threefold ambiguity.
