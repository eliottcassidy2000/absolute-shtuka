# The one-erasure width-four all-prime constant is 17/48

On consecutive integer addresses 0,...,n−1, require the physical records of a four-site chart bank to imply every integral four-site test at every prime, after any **one record erasure**. Allow repeated site sets as distinct records. The sharp asymptotic minimum is

    (17/48 + o(1)) n²/log n.

The [clean width-four result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6694e59ba6d5292b127aa59d690ad3048b5f1d0a/notes/unrestricted-all-prime-four-site-chart-bank-23-over-96.md) gives 23/96. Doubling that entire bank is wasteful. In a large residue class, one added chart protects all the old tests, not just one of them.

## Erasure on a single large class

At each prime p>max(2,sqrt(n−1)), the intra-class valuations equal one. Let a class have m>=4 sites. The clean proof gives a lower bound of m−3 charts wholly in the class. Erasing one of those records makes m−2 necessary. This remains true if other classes have any number of observations.

For the matching upper bound fix two anchor sites a,b and use the other m−2 sites as vertices of a cycle, using a two-edge multicycle when m=4. Every cycle edge {i,j} prescribes the chart {a,b,i,j}, so there are exactly m−2 records. After one erasure the cycle is connected. To see that its surviving tests suffice, take an integral interpolant f0 of degree at most one on a,b, furnished by any surviving chart. At a nonanchor x, put

    g(x) = (y_x − f0(x))/((x−a)(x−b)).

An anchored chart passes exactly when its two g-values are integral and agree mod p: divide the difference polynomial by the two monic anchor factors. Every nonanchor is still incident to a surviving edge. Since the remaining graph is connected, all g-values are integral and congruent mod p. Hence all anchored tests pass. The [closest-anchor exchange](https://github.com/eliottcassidy2000/absolute-shtuka/blob/aec87281354075920aecd708e91e9459513bb474/notes/sparse-k-chart-bank-arbitrary-valuation-boards.md) then gives every four-site test, since all distances tie and the full anchored family includes an arrival bank with three fixed anchors. The same argument uses b−2 anchors and m−b+2 cycle records for any chart size b>=3 on an equidistant class.

## Combine the duties

Use D,T,E from the clean proof: D counts the clean dedicated large-class charts; T and E count size-three and size-two duties. Let J count the large classes of size at least four, so the dedicated cost becomes D+J. Each smaller duty must occur twice. Dedicated charts cannot do any other duty at a different large prime. A chart covering a triple duty can absorb at most one pair duty by the same spatial-half and parity argument; a remaining chart absorbs at most four. Thus the lower bound is

    D + J + 2T + (2E−2T)/4.

For the upper bound, use one protected anchor cycle per large class, and duplicate only the clean padded-triple and pair-duty banks. They cost 2T+(2E−2T)/4+O(n^(3/2)) by the clean packing argument. At primes up to sqrt(n−1), duplicate the sparse local banks, costing O(n^(3/2)/log n), a lower-order term.

The new count J has leading coefficient

    integral_0^(1/4) u du + integral_(1/4)^(1/3) (1−3u) du = 1/24:

at each large prime its summand is max(0,min(p,n−3p)). The other coefficients remain D=1/6, T=1/24 and E=1/6 by the prime number theorem calculation in the clean proof. Substitution gives 1/6+1/24+2/24+(2/6−2/24)/4=17/48.

If instead every site set may be read at most once, **no such one-erasure bank exists for all sufficiently large n**. A prime in (n/4,n/3) gives a class of exactly four sites. Its sole dedicated chart is mandatory and its deletion cannot be repaired by any mixed chart. In particular the asymptotic constant concerns distinct records, not necessarily distinct site sets. This is inference of local tests, not a claim about global shtuka descent.
