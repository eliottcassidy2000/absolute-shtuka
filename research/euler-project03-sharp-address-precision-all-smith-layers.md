# Sharp address precision for all truncated Smith layers

Let p be prime, d>=2, L=floor(log_p(d−1)), and beta a unit in an unramified DVR with uniformizer p. For a named bank of distinct nonnegative integral addresses S consider entries binom(j,i) beta^(j−i), 0<=i<d. To determine the Smith exponents capped at s>=1 (including infinity capped at s), knowing each named address modulo p^(L+s) is sufficient and is necessary uniformly over banks. The unit-root power does not enter this budget: remove it by unit row and column scaling. At d=1 the row has all units and no address precision is needed.

## Upper bound

If y=x+h with x,y nonnegative, order them so h>=0. For 1<=i<d, Vandermonde gives binom(y,i)−binom(x,i)=sum_{t=1}^i binom(h,t)binom(x,i−t). For h>0 the identity binom(h,t)=(h/t)binom(h−1,t−1) gives v_p(binomial)>=v_p(h)−v_p(t), with the zero terms harmless. If h is a multiple of p^(L+s), all terms vanish modulo p^s, since t<=d−1<p^(L+1). Matrices equal modulo p^s have isomorphic presented modules over R/p^s; integer Smith diagonal entries reduce to unit multiples of p^min(e,s). Equivalently the ranks at every successive layer through s are unchanged.

## Sharpness

Fix two labeled columns at 0 and p^H, with H>=L. Use the constant row and subtract the first column from the second. Its second Smith exponent is the minimum valuation of binom(p^H,i), 1<=i<d. This is H−L: the preceding inequality gives the lower bound, and at i=p^L one has binom(p^H−1,p^L−1) a unit by Lucas (including H=L). Choosing H=L+s−1 versus H=L+s gives the same two labeled address residues modulo p^(L+s−1), but the second exponents are s−1 and s. This matches the upper precision exactly.

This complements the [arbitrary-depth Lucas unit rank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e51a2cd86bf624384ff378a4ae78e82ddbcf4db2/research/euler-project03-arbitrary-depth-pascal-trie-unit-rank.md), [Erdos's deep-cluster theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/58b5197f2463c49be8cf279d3a9be3cd9953c956/research/erdos-project03-deep-cluster-exact-low-minors-and-triple-discount.md), and [Shannon's normalized Bockstein](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1e6640e3233ff44f1e99c18fc141264abce029ab/research/shannon-project03-dense-second-digit-bockstein-correction.md): it controls raw-input precision even when no special bucket hypothesis is imposed, but it does not compute or split the integral layers. No mixed-root or global descent claim.
