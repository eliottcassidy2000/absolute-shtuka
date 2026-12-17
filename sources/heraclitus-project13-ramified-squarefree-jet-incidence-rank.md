# Project 13: at a ramified prime, the squarefree jet becomes an incidence map

## Pinned reading edge

Original [M29457:264–329](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M29457.lean#L264-L329) has the squarefree exponent w219115, coefficient isolation w871552, and realization w059807. The last is the third component of w327221 / w423952, with the exact interface w567924 in [M97681:81–88](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M97681.lean#L81-L88). In the [unchanged reading edition at b6040c98](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/b6040c98eccabf26088d5d03974e504d9521325a/Edition/P/NumberFields/W/WeightedPolynomialCoefficientBounds.lean#L312-L335), these are exists_bounded_multilinear_poly and weighted_polynomial_estimates. The input is a **given coefficient vector** c on subsets with a weighted bound; the output is an integral multilinear polynomial with the same marked evaluation. Nothing here gives recovery from a finite-prime observation. This is source inspection, not a new Lean build.

The [unramified sign-cube comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/076d7b9386f1f3fdc6fadb61ab18ea59b4f474f8/sources/heraclitus-project13-multiquadratic-squarefree-jet-covering-radius.md) computes rational rank by orbit covering radius. Here is an exact different rank when both embeddings coalesce at the ramified prime.

## Ramified test, including p=2

Let p be prime, F=Q(sqrt(p)), and s_i=u_i sqrt(p) with every u_i an integer prime to p, i=1,...,r. Use the map from the 2^r squarefree coefficients to the coefficients of P(s+X) in total degree less than m, with integral output in O_F. Reduce this Z-linear map modulo p, retaining the *whole rank-two residue algebra*, not just its residue field. Indeed O_F/p O_F is F_p[ε]/(ε²), with ε the class of sqrt(p); for odd p the possible order index two is a unit at p, and for p=2 the integral basis is 1,sqrt(2).

For J of size <m, write the coefficient read as two F_p coordinates:
```
[ X^J ] P(s+X) = c_J + ε Σ_(i not in J) u_i c_(J∪{i}).
```
The first coordinates read every coefficient below m exactly. For |J|≤m−2, the second coordinates depend only on data already read. For |J|=m−1 they give the inclusion map from m-subsets to (m−1)-subsets. All degrees >m are invisible. The unit u_i can be removed by scaling column L by the product of the u_i on L, and scaling each row by the inverse product on J.

Thus for 1≤m≤r the rank is
```
Σ_(j<m) binom(r,j)
  + Σ_(0≤i≤t, p does not divide t+1−i) [binom(r,i)−binom(r,i−1)],
t=min(m−1,r−m).
```
Here binom(r,−1)=0. If necessary, complement all sets and transpose to get consecutive layers t,t+1 with t≤r−(t+1). [Wilson's diagonal form, Theorem 2](https://www.sciencedirect.com/science/article/pii/S0195669813800467/pdf#page=2) gives multiplier t+1−i with the displayed multiplicities. At m=0 the rank is zero, and m≥r+1 reads all coefficients from constant coordinates alone.

For seven repeated roots the strict-depth ranks through m=7 are:
```
p=2   2,14,44,84,114,126,128
p=3   2,15,49,93,119,127,128
p=5   2,15,50,99,120,127,128
```
Over Q the first four ranks are 2,16,58,128, by covering radius. Over the full ramified algebra the sharp recovery depth is r: at any smaller depth the top monomial is entirely invisible, and at depth r some last-layer coefficient sees it with a unit multiple of ε. Over the reduced residue field alone the top monomial instead requires depth r+1.

Direct elimination on the full mod-p Taylor coefficient matrix matched 216 cases (r=1,...,9, p in {2,3,5,7}, all positive depths through r+1). The loss at p=3 on the middle layer of a seven-variable frame is 6 relative to the same incidence layer at p=5, on top of the coalescence loss. This distinguishes a ramified arithmetic obstruction from a generic rational one. The statement is a single finite-precision rank theorem, not a p-adic Smith classification or a recovered absolute-shtuka transport.
