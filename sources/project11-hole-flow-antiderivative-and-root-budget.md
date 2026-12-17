# One polynomial carries the hole charges, top mark, and packet budget

This takes [the finite-log flow](https://github.com/eliottcassidy2000/absolute-shtuka/blob/acca50f8943be88d454c1869c688e7e2beb38031/sources/project11-split-wild-finite-log-hole-flow.md) and [Euler's half-support rank result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cfc7cdbc771d915143d7e75afbe5d33057ca2de3/sources/project11-finite-log-hole-charge-and-top-mark-rank.md) into an explicit coefficient chart. The new mark is the packet budget modulo p, carried in the same chart as the hole charges and obstruction. This is still the first-wild split determinant interface.

Let m be the packet populations modulo p, as a function on F_p^*. Use the unique interpolating polynomial m(x) of degree ≤p−2. Its canonical antiderivative G has G(0)=0. Then the exact identifications are
```
hole charges                 G(c), c∈H;
packet budget W modulo p     −G′(0);
nontriviality g              [x^(p−1)]G.
```
The higher-moment test is precisely that the first values agree; this common value λ costs one normalized-zero root with first displacement −λ unless λ=0.

To prove the first identity, on functions on F_p^* use the Mellin operator T(f)(c)=Σ_{d≠0} f(d)ℓ(d/c). The monomial x^j, 0≤j≤p−2, has eigenvalue 1/(j+1): summing t^j ℓ(t) over t≠0 selects degree p−1, with factor −1 from the sum. Thus T is the inverse of 1+x∂_x on this canonical basis. Since T(1)=1, the hole charge is c(Tm)(c)=G(c). The two other claims follow by summing m(x) and x m(x) over x≠0, respectively.

## Uniform common-charge chart

Set B(x)=∏_{c∈H}(x−c), k=|H| and D=p−1−2k. If G satisfies the test then every hole is a double root of G−λ. Hence the whole chart is
```
G=λ+B(x)^2 P(x),       deg P≤D,
P(0)=−λ/B(0)^2,
P′(0)=(−W−2B(0)B′(0)P(0))/B(0)^2,
[x^D]P=g.
```
Conversely every such P gives the mod-p solution; require that m=G′ is nonzero on the designated support and that the sum of its least positive residues is exactly the intended integer budget. The last requirement is substantive: a residue budget can hide extra multiples of p.

Since D is even, if the occupied support exceeds the holes by one or more, D≥2. The three marks λ,W,g are then independently prescribable, leaving D−2 coefficients (zero free coefficients at the first strict support size). If they tie, D=0, and both charge and budget are forced by g:
```
λ=−g B(0)^2,        W=−2g B(0)B′(0),        m_u=2g B(u)B′(u).
```
Thus at the tie a nonzero g always forces the spare. The formulas also expose another exclusion: if B′(u)=0 at an allegedly occupied u, that whole support is invalid at the half threshold, regardless of how many lifts are permitted.

## Unequal named charges and an explicit decoder

For arbitrary values λ_c, require G(c)=λ_c and G′(c)=0 at all holes. Also require G(0)=0 and G′(0)=−W. The unique Hermite interpolant of degree ≤2k+1 gives a particular solution. At strict support, the residual polynomial is a multiple of x²B(x)^2 of degree ≤p−1; precisely its top coefficient enforces g. This gives a direct simultaneous decoder from arbitrary hole-charge reads and the two marks without a dense linear solve. At threshold D=2 there is no free polynomial after decoding, so the least-residue budget can be checked by evaluating one explicit polynomial per proposed charge/budget/top triple.

The [Mirimanoff mirror](https://github.com/eliottcassidy2000/math/commit/b3dea1b19f3efa4cc48de8bc8d1efb81a140b4ae) supplies the finite-log kernel, the [marked smoothing witness](https://github.com/eliottcassidy2000/math/commit/6084f3b0f7c77b1e89286fcffa84c32f995aa89d) is the reason to keep the actual common state, and the [square-peg affine cube](https://github.com/eliottcassidy2000/math/blob/99bf424dd5b0107273824beba774caa3f24cccf2/research/square-peg-transverse-four-arc-sharp-noise-threshold.md) is a separate finite-dimensional instance separating an exact joint chart from the existence of a small witness within its parameter bounds. No bound on the terminal weighted null-space follows from the polynomial chart alone.
