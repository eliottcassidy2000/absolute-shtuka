# Exact-order fiber count after erasing the binary and odd coatom orbits

Let m be even, q an odd prime dividing m, and erase just the complex conductor orbits 2 and q. The rank R is trusted. Write L=m/(2q), N=floor(R/L), and F(N) for the [unrestricted maximum fiber count](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ff96ad7a2e1d90fd2802a479c44e30941546d526/sources/artin-complex-binary-odd-coatom-largest-fiber-all-ranks.md). Requiring **every counted factor to have exact order m**, the maximum is
```
R not divisible by L, or N odd:       F(N)
R divisible by L, N>0 even:           F(N)−1−1_(2q divides N)
R=0:                                 0.
```
This resolves the divisible-rank cases left open by the unrestricted count. At order 30 the exact-order maximum is 14 at rank 12, 15 at rank 15, and 126 at rank 30.

## Concentrated rank and exact order

As in the unrestricted proof, compress the multiplicities to their minima in the cells indexed by parity and residue modulo q. Every cell contains L eigenvalues. Write the two minima in column j as u_j,v_j and the difference as d_j=v_j−u_j. A fiber translate uses row shifts (a,−a), independent column shifts b_j with sum zero, and leaves within-cell deviations unchanged.

If R is not divisible by L, attain the unrestricted maximum at rank LN, then pad with a common primitive eigenvalue. This forces exact order for all factors and preserves all surviving-trace coincidences. If R is divisible by L and the total of the cell minima is N, there are no deviations: every occupied cell is filled constantly. For a prime l dividing m other than 2 or q, any occupied cell already contains an exponent prime to l, by CRT. Thus exact order is equivalent to **some occupied cell in the odd row and some occupied cell outside column 0**. At least one occupied cell exists when R>0. This criterion also works when m has higher prime powers: an exponent indivisible by l supplies the full l-power of m to the eigenvalue order.

## Odd N: choose the orientation of the unique imbalance

The optimal pattern has d zero except for one ±1 in a nonzero column. This precludes a spectrum supported on column 0: that would require d_j−2a=0 for every j outside 0, incompatible with the two different values in those columns. For a spectrum supported on the even row, the sum of its row differences would be −N. Consequently it is necessary that N+Σd_j be divisible by 2q. Choose the sign of the lone imbalance to avoid this congruence (the two choices differ by 2 and 2q≥6). This realizes the full unrestricted count with exact order.

## Even N: one forced bad column, and sometimes a bad row

The unrestricted balanced pattern has all d_j=0 up to a common even translation, which is absorbed by a row shift. For d=0 there is exactly one spectrum supported in column 0, with N/2 in each of its two cells. A spectrum supported only in the even row is possible exactly if 2q|N, and is then unique: it has N/q in each cell of that row. For positive N these are different spectra. Removing them gives the claimed lower bound.

No other pattern can do better. Write x=N/2≥1 and
```
G(z)=Σ_(j≥0) binom(z−qj+q−1,q−1)
```
with zero for a negative budget. Then F(2x)=G(x)+G(x−q) and F(2x−1)=G(x−1)+G(x−q). A fiber whose minima sum to at most N−1 is behind by at least G(x)−G(x−1)≥q−1≥2, even before filtering for exact order.

If the minima sum to N, balance d by repeated smoothing as in the unrestricted proof. If the balanced vector is a constant even vector but the original was not, the centered row shift where the balanced vector has deviation zero had absolute deviation at least two for the original vector. On that shift alone the count loses at least
`binom(x+q−1,q−1)−binom(x+q−2,q−1)≥2`;
on no shift does smoothing hurt. If the balanced vector is nonconstant, translate by an even integer and reflect if necessary. It has s even ones and q−s zeros, 2≤s≤q−1. The resulting count is G(x−s/2)+G(x−q+s/2). Convexity says the gap from F(2x) is at least the gap at s=2, namely
```
ΔG(x)−ΔG(x−q+1),   ΔG(t)=G(t)−G(t−1).
```
This is at least two: using only the j=0 binomial term, its first difference is binom(t+q−2,q−2) for t≥0 and zero otherwise. For x≥1 the difference over q−1 steps is at least two; all j≥1 terms are nonnegative by convexity. Thus every competing pattern has *at most* F(N)−2 even without the exact-order filter. This proves the sharp count in all cases.

The mechanism is a local unit filter on a maximized complex trace fiber. It does not say these spectra occur as Frobenius operators of one global Artin representation or produce an absolute shtuka.
