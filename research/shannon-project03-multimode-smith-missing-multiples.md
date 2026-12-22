# Exact raw Smith ladder for incomplete wild packets in large characteristic

This lifts the [two-mode odd staircase](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3cde72148e41ff78a99f9565eb14c00c1fecb87e/research/shannon-project03-two-mode-odd-smith-large-characteristic.md) to n arbitrary marked modes with pairwise distinct exponents mod p. Let n>=2, D>=0, T=n(D+1), and p>D+T-1, with v_pi(1-zeta)=1 for a primitive p^a-th root. Assume p^a divides L. Inputs P_i have degree <=D, and the full raw bank is all coefficients of sum_i zeta^(lambda_i c) P_i(LX+c), 0<=c<L. Then the Smith exponents are **D+1 zeros followed by the positive integers below T that are not divisible by n**, each once. Thus the maximum raw loss is T-1, independent of the wild order and the valuation of L. The result is local; low-characteristic factorial carries are not included.

## Weighted coefficient matrix

The case D=0 is the normalized Vandermonde staircase (each pair of modes has unit exponent difference mod p, hence root difference of valuation one). For D>=1 truncate mod pi^T. Positive raw coefficients vanish because v(L)>=p-1>=T. After a common unit phase factor set lambda_0=0. With the truncated formal logarithm t of zeta, v(t)=1, the constant rows become evaluations of
```
sum_i P_i(Y) sum_(h=0)^(T-1) (lambda_i t Y)^h/h!.
```
As before, this is a formal polynomial truncation; the actual p-adic logarithm of zeta is not used. The degree is at most D+T-1, so the first D+T phase constants determine all coefficients by an integral unit Vandermonde. Extra phase rows are redundant modulo pi^T. The first D+1 coefficients give unit pivots on P_0. In the remaining block the rows have indices j>=D+1; columns (lambda,i) use one of the n-1 nonzero modes and degree 0<=i<=D; entries are t^(j-i) lambda^(j-i)/(j-i)! when j-i<T and zero otherwise.

For any k minor the valuation is at least the sum of its row indices minus the sum of its column degrees. The smallest conceivable value uses the first k rows and the k largest degrees (each degree has n-1 copies). It remains to prove this bound is attained; summing individually optimal entry costs is not enough.

## A unit confluent minor at each size

Write k=(n-1)q+r with 0<=r<n-1. Choose every column of degree D,D-1,...,D-q+1 and choose r further columns of degree D-q if r>0. For r=0 use D-q+1 as the common lowest degree i0; for r>0 use D-q. After extracting the common valuation, multiply each row j of the matrix of leading coefficients by the unit (j-i0)!. There are no truncated entries in this corner since max(j-i)<=T-1. The resulting transpose evaluates derivatives of the monomials X^(j-i0) at the n-1 distinct nonzero lambda's over F_p, with derivative order i-i0.

If r=0, this is usual Hermite interpolation at the n-1 lambda's with orders 0 through q-1, on the span X^q times polynomials of degree <k. An element in its kernel would be divisible by X^q and by the product of (X-lambda)^q over all n-1 nodes, exceeding the available degree q+k-1. Hence the square minor is a unit.

If r>0, the input space is X^(q+1) times polynomials of degree <k. We must take derivative orders 1 through q at every node and find r independent value tests at distinct nodes. Differentiation is an isomorphism to X^q times polynomials of degree <k, since the greatest degree q+k is <p. The mandatory derivative tests therefore have rank (n-1)q by ordinary Hermite interpolation after multiplying by the invertible local factor X^q at all nonzero nodes. Adding all value tests makes the map injective: its kernel would vanish to order q+1 at every node and at 0, i.e. degree at least n(q+1)>q+k. Thus r additional value tests can be selected to complete a basis. These are precisely columns of the next largest degree. This proves the lower minor bound is attained.

Taking successive differences, the positive exponents are k+floor((k-1)/(n-1)), for k=1,...,(n-1)(D+1). The largest is T-1, below the truncation; this determines the actual Smith list. For three modes the positive valuations are 1,2,4,5,7,8,..., omitting multiples of three. The missing slots come from repeating each chosen degree n-1 times, while the existence of a unit minor uses joint interpolation over all marked mode nodes.
