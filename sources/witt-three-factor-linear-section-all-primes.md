# An explicit three-factor linear section at every sufficiently deep prime step

The [binary changed-section construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7573c2bbe0ee3ecc7b188278ffc992601a8a0449/sources/witt-binary-cubic-corner-equality-and-descent.md) shows how changing the old *linear* section can reduce named-product arity. Here is a uniform elementary three-factor construction at arbitrary prime when m≥3p−1 and p≥3. Work in K[x]/x^(pm) and reduce onto K[x]/x^m. Keep the low monomials 1,x,…,x^(m−p), and for j=1,…,p−1 send x^(m−p+j) to
```
x^(m−p+j) + x^(jm).
```
This is a linear section. Its products of at most three elements linearly span the entire new box.

First, any old power x^a with a≤m−1 occurs in the span of products of at most two unchanged monomials as soon as 2(m−p)≥m−1, i.e. m≥2p−1. Subtract those powers to get every x^(jm), j=1,…,p−1, also in the two-product span. This proves coverage of each interval [jm,jm+m−p] by at most three factors. To cover the last p−1 powers of each interval, one can instead recover x^(jm) with the old lift from the bank, multiply by two unchanged factors with exponents summing to the desired remainder b≤m−1, and subtract the unshifted contamination. For a simple uniform proof of that subtraction, require the slightly stronger depth m≥3p−1: then 3(m−p)≥2m−2. The unshifted contamination has degree at most 2m−2, so it is always itself a product of three unchanged monomials. Thus under m≥3p−1 the claimed spanning holds, without iterative elimination or a field-size assumption.

In particular the conclusion holds at every odd prime with m=p^r and r≥2. It tensors to any number of coordinates: choose expressions in each coordinate using at most three factors, pad by the unit up to exactly three and tensor the factor slots. This standard tensor construction preserves the linear section property. The result gives a constant upper bound on probe arity as the prime grows, compared with the named monomial cost p+1. It does not show that three is necessary, that two is impossible, or that the section preserves multiplication. No improvement is asserted at m=p.
