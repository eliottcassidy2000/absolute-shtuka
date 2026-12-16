# A two-state refinement lowers the standalone carry threshold

The [upper-half Horner obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0ab8f853fca112194e672469f9de0538af901fb8/sources/bombieri-lang-upper-half-multiplication-table-all-windows.md) is exact for C>M²/2+1, with M=2^g−1. The same multiplication-table criterion holds a little earlier at every size g≥3, under the two explicit inequalities
```
(2C−M(M−1))(C−1) > 2M²,      (C−1)² > M³.
```
These give thresholds 24,108,468,1956 at M=7,15,31,63, respectively. For instance at size 4 the old result starts at 114, but 109 and 113 are already provable missing entries even if more than two terms fit. The criterion remains for a standalone integer multiplier, not for joint donor ideals.

## Proof

Write δ=M/(C−1). The second inequality says δ<1/√M. For a nonzero equal-exponent block, strip its lowest monomial power to get a polynomial in C of degree n. Its highest coefficient α has |σ(α)|<δ for all complex embeddings. As in the upper-half proof, the primitive minimal polynomial has leading coefficient at most M. If α had degree ≥2, its nonzero integral constant would have magnitude at most Mδ²<1. Thus α is rational. The first inequality gives C>M(M−1)/2+δM, hence δ<2/(M−1): rewriting C−M(M−1)/2>M²/(C−1) in particular gives C−1>M(M−1)/2, since M≥7 and in the only integer boundary case C=M(M−1)/2+1 the right side exceeds 1. A reduced rational with numerator at least 2 has denominator at most M−1 at this gate. Hence α=±1/b with b≤M.

At a nonterminal Horner step the residual is n/b with |n|/b<δ. If nonzero, the next coefficient is within δ of −Cn/b at every embedding. Its magnitude therefore exceeds C/M−δ>(M−1)/2 by the first inequality. For every M≥7, (M−1)/2>√M. Thus this coefficient has degree one and, by its rational mass bound, is an integer of magnitude at most M. The residual denominator stays b.

Because (M−1)δ<2, the only live numerator magnitudes are 1 or, **only if b=M**, 2. At the first zero residual one has b dividing Cn and |Cn/b|≤M. For |n|=1 this is the desired factorization. For |n|=2 the only possible b is M, odd; then M divides C, and C/M≤M/2 is also a table factorization. The ordinary bounded carry binomial gives the converse.
