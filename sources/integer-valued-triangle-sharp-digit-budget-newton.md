# The sharp input-digit budget for integral phases and their triangles

Start with the [shared power phase](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bff8bd1997fa69ff3d56df0b795bf6146f72e437/sources/integral-power-triangle-prime-depth-and-carry-class.md) and [cyclic carry test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/490b91df6740711719d166bc72e3f9d7eabadb68/sources/integer-valued-triangle-periodic-carry-normal-form.md). For every integer-valued h∈Q[X] with h(0)=0 and degree at most d≥2, an output modulo p^k requires at most
`phase:    k+floor(log_p d) input digits;
triangle: k+floor(log_p(d−1)) input digits.`
These are sharp at every k≥1, separately for each degree cap. Hence the first allowable degree incurring an e-digit loss is p^e for the phase and p^e+1 for its triangle (e≥1). A pure first-occurrence loss can therefore be erased from the triangle input *period* without erasing its winding.

## Finite precision proof

Write h=Σ a_n binom(X,n) with integral Newton coefficients. At input period p^j, Vandermonde gives increment coefficient at binom(X,i)
`c_i=Σ_(l≥1) a_(i+l) binom(p^j,l).`
For 1≤l≤p^j, the binomial valuation is j−v_p(l): use binom(p^j,l)=p^j/l·binom(p^j−1,l−1), whose last factor is a unit by Lucas (all lower digits of p^j−1 are p−1). For l>p^j the coefficient vanishes. Phase descent tests every c_i; triangle descent tests only i≥1. The last assertion follows directly from δh(x+p^j,y)−δh(x,y)=I(x)−I(x+y), with I the phase increment. This yields both exact upper budgets for every k using the degree bound on l.

For a sharp phase take h=binom(X,p^e) at degree p^e; the constant increment term at j=k+e−1 has valuation k−1. For a sharp triangle take h=binom(X,p^e+1); at the same j its index-one increment coefficient has valuation k−1. A smaller input chart would also imply descent on the displayed failing chart, so the failure is sharp. This compares whole families of integer-valued phases, not just monomials.

## One fixed phase at high precision

Expand h' in the Newton basis with rational coefficients c'_i. Set α=min_(i≥0) v_p(c'_i), β=min_(i≥1) v_p(c'_i). For a nonlinear h these are finite. The least input depths are eventually exactly k−α and k−β respectively; negative losses are allowed. To see this, let B be a nonnegative p-denominator exponent for the monomial coefficients of h. Taylor at increment p^j gives p^j h'(x) with remainder of valuation at least 2j−B, uniformly in x; for triangle increments the leading term is p^j(h'(x)−h'(x+y)). The sharp value valuations of h' and of its differences are α and β because passing Newton coefficients and passing all integer evaluations are equivalent by the triangular finite-difference basis. At the proposed depths and one below them, for k large the Taylor remainder is strictly more divisible than the corresponding extremal leading term. Thus the depths are exact.

If α<0≤β, the phase requires more digits but the triangle descends on Z/p^k. Its winding is −h(p^k), of valuation k+α for large k (the nonconstant derivative coefficients are integral, so v_p(h'(0))=α). The order of that winding is exactly p^(−α). This recovers the earlier seventh-power example in the same marked integral frame. It describes only the cyclic polynomial sector, not full arithmetic descent or an absolute shtuka.
