# Every unit mark has a complete two-anchor frontier with a logarithmic tail

The [mark-one frontier](https://github.com/eliottcassidy2000/absolute-shtuka/blob/26aaa503066ae448b139697521aaad3982c5ec62/sources/two-anchor-prime-power-complete-height-determinant-frontier.md) stops below height D, and [modular shortest products](https://github.com/eliottcassidy2000/absolute-shtuka/blob/863d6377279741aa1b2d1bd0da1e0b079d82cc01/sources/two-anchor-modular-shortest-product-hard-marks.md) identify the determinant minimum for arbitrary unit marks. The whole Pareto frontier is also explicit. Its part above height D contains only logarithmically many points.

Let D=p^k, N=p^e dividing D, p odd, and prescribe 1+Dκ modulo DN with κ a unit modulo N. Free choice of bad primes away from p. Write r for the representative of −κ⁻¹ in [1,N−1] and s=min(r,N−r).

1. The low part has exactly D/N points, one per d in (0,D) with d≡r mod N. The pair is (max(d,D−d), d(D−d)). Sort by increasing height.
2. Starting with determinant s(D−s), scan packet indices j=2,…,s. Set n to the least absolute residue of jr modulo N. Discard unless gcd(n,j)=1, p∤n, and jn≤s. The candidate point is (jD−n, n(jD−n)). Keep it only if it strictly improves the best determinant so far.
3. At most 2 floor(log₂ s) points are appended. For D=N=625 and r=272 (κ=517 mod 625), the four pairs are (353,96016), (1169,94689), (14369,86214), (67499,67499).

## Proof

Use the primitive normal form d>0, a=d+Dc, gcd(c,d)=1. We have c≡κd mod N, so c≠0 and |c|=j is prime to p. A same-sign frame has positive a,d; if its smaller magnitude is h, then the pair of magnitudes is h and h+jD. Replace h by its representative h' in (0,jD) modulo jD and give the opposite-sign frame magnitudes h', jD−h'. In detail, if c=+j use d'=jD−h' so that d'≡jr mod N; if c=−j use d'=h', also congruent to jr. Gcd with j is unchanged and p∤h'. Both costs improve strictly. Thus only opposite signs matter.

An opposite-sign frame has c=−j, 0<d<jD and d≡jr mod N. At j=1, all points lie below D and on the strictly decreasing half of I=H(D−H); heights are distinct because a collision would imply 2r≡0 mod N. Every packet j≥2 starts above D: H≥jD/2, and equality at j=2 would have p dividing d.

Let n=min(d,jD−d). To be on the frontier for j≥2 requires n(jD−n)<s(D−s). First H≥jD/2≥D gives n<s. Then jn<s+(n²−s²)/D<s (the weaker cutoff jn≤s is harmless). In particular n<N/2, so it must be the least absolute residue of jr modulo N. This leaves at most one pair per packet. Packet heights increase strictly, since n≤s<N/2≤D/2. Keeping just strict determinant records now gives all and only the remaining frontier points.

To bound their number, split retained packets by the sign of the least residue. For two packet indices i<j of the same sign, i n_j−j n_i is divisible by N and cannot vanish: the fractions n_i/i and n_j/j are reduced. Both products are positive and i n_j≤j n_j≤s<N. Consequently j n_i≥N, and i n_i≤s gives j/i≥N/s>2. Each sign therefore has at most floor(log₂ s) packet indices (they start at 2 and stop at s).

**Replay.** Exhaustively compared the rule with direct primitive-matrix enumeration for 578 marked (D,N,r) triples, p≤31, N≤125, D≤150. The D=N=625 example additionally illustrates three genuinely distinct higher packets (j=2,23,108). For the special case N=D, see also the [continued-fraction candidate filter](https://github.com/eliottcassidy2000/absolute-shtuka/blob/391f97d3c05fd509b21344751f62b8df3652b4cb/sources/two-anchor-multiplier-frontier-continued-fractions.md). This is the fixed two-anchor, unit-mark sector, not unrestricted gluing.
