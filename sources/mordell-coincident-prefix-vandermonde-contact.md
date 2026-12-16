# The local Mordell prefix jets have a Vandermonde determinant

The [first-derivative ledger](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9280e400f6009270b0e7718f800ba1495df8493a/sources/mordell-prefix-sparse-hasse-jets-and-denominator-contact-ledger.md) says that one derivative separates any two equal-valued prefixes. There is an all-orders version: **any r distinct prefixes in a single value class, after subtraction of one reference prefix, have linearly independent Hasse jets through order r−1** (there are r−1 difference columns and rows of orders 1 through r−1). It quantifies exactly what gluing several coincident candidates costs. This is characteristic zero in the norm chart, not a new global Mordell height estimate.

Let (P_j(t)=c+\sum_{l=1}^j t^{hl}), fix a nonzero branch point (b), and suppose (P_{j_i}(b)) is the same for (i=0,\ldots,r-1) with distinct (j_i). Put (q=b^h). Necessarily (q\ne1) and (q^{j_i+1}=q^{j_0+1}). In the local coordinate (u=(t/b)^h-1) the differences are exactly
```
P_ji(t)-P_j0(t) = C(u) [(1+u)^(ji+1) - (1+u)^(j0+1)],
C(u)=q^(j0+1)/(q(1+u)-1).
```
The unit factor C acts triangularly on positive Hasse orders with constant diagonal C(0). The change from u to t−b is triangular with diagonal (h/b)^s in order s. After removing both factors, the matrix has entries binom(ji+1,s)−binom(j0+1,s). Add back the reference column and the constant row of ones. The determinant is the ordinary evaluation Vandermonde times the product of the leading coefficients 1/s! of the binomial polynomials. Thus in the raw t-coordinate the determinant is
```
 C(0)^(r−1) (h/b)^(r(r−1)/2)
     · product_(0<=i<j<r) (jj−ji) / product_(s=1)^(r−1) s!.
```
This also gives the exact valuation of the full determinant at any finite place in the coefficient field. It does not say that the separate Smith losses are determined by that valuation.

Consequences: a nonzero linear combination of the r−1 differences has contact at b at most r−1; a unique line of such combinations has contact exactly r−1. For indices along one arithmetic progression the coefficients on all r prefixes are the alternating binomial row. Indeed their numerator is a unit times (((1+u)^L-1)^{r-1}), where L is the index spacing. Equivalently, the unique relation killing jets of orders 0 through r−2 is the barycentric vector with entries proportional to (1/\prod_{j\ne i}(j_i-j_j)), since this annihilates every polynomial of degree at most r−2. So the familiar third difference (1,-3,3,-1) is forced for four equally spaced marked candidates, not merely a numerical match to the four-vertex tournament switch chart.

The reach is local: it distinguishes contact after taking *signed combinations*. Such combinations are not themselves the source's zero-height binary shifts unless separately shown to meet that coefficient constraint. The determinant formula can be applied before comparing with any actual sheet germ.
