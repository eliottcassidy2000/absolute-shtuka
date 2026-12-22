# Two consecutive wild modes: the odd Smith staircase in large residue characteristic

This extends [Gauss's exact linear-degree calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/715ac308ba7268ecf3a913a5c00b3cd4a942980a/research/gauss-project03-two-consecutive-modes-linear-degree-exact-smith.md) to every degree D when the residue characteristic p satisfies p>3D+1. Let zeta be primitive of order p^a, R=Z_p[zeta] normalized by v_pi(1-zeta)=1, and p^a|L. The two input polynomials A,B have degree at most D. For the full raw bank A(LX+c)+zeta^c B(LX+c), 0<=c<L, the exact 2(D+1) Smith exponents are
```
0 repeated D+1 times; then 1,3,5,...,2D+1.
```
The normalized two-mode price is just one digit. The raw price grows linearly in degree in this range, not with the conductor or with v(L). If the wild root has a nonzero initial mode index, divide out the common known unit from each phase.

## Truncate without losing any proposed exponent

Set T=2D+2. For D>=1 the characteristic hypothesis gives v_pi(L)>=p-1>=T (D=0 is the ordinary normalized one-digit separation directly), so mod pi^T all positive raw coefficients vanish. Put u=zeta-1 and take t=sum_(j=1)^(T-1) (-1)^(j-1)u^j/j, an element of valuation one. Denominators are units. The formal truncated identity gives zeta^c=sum_(h=0)^(T-1) (ct)^h/h! modulo pi^T for all integer c. No convergent p-adic logarithm of the root of unity is used.

The remaining constant reads therefore evaluate the single polynomial F(Y)=A(Y)+B(Y) sum_(h=0)^(T-1) (tY)^h/h!, of degree <=3D+1. The bank includes c=0,...,3D+1, whose interpolation matrix is unimodular (all pair differences are units). Hence modulo pi^T the readout is equivalent to observing every coefficient of F; any other constant reads are redundant. The low D+1 coefficients give unit pivots for A. Above degree D, the remaining block has rows j=D+1,...,3D+1, columns i=0,...,D, and entry t^(j-i)/(j-i)! when 0<=j-i<T, otherwise zero.

## Exact determinantal valuations of a lift of the block

In any k minor each nonzero Leibniz term has valuation sum of row exponents minus sum of column exponents, at least k^2. Equality is possible using the first k rows and the last k columns in reverse order. Its coefficient after removing t^(k^2) is det[1/(1+r+s)!], 0<=r,s<k. Multiply row r by (r+k)!, a unit as r+k<=2D+1. The resulting column s is a monic polynomial in r of degree k-1-s. Its determinant is the unit Vandermonde on r=0,...,k-1 up to sign. Hence the k-minor minimum is k^2 and the successive exponents are 2k-1 for k=1,...,D+1.

Every computed exponent is <T. Since matrices equivalent modulo pi^T have identical Smith exponents below T (from their reduced kernel lengths), the original raw bank has exactly those exponents and the unit directions already removed. This produces the full list, not just the maximum precision. The low-characteristic carry failures, and packets with more than two modes, do not follow from this calculation.
