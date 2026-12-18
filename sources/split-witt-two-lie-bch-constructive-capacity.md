# A finite-field circle gives complete two-lie continuations

The [balanced-prefix construction](https://github.com/eliottcassidy2000/math/blob/59354a6351f4a21954f7e896d4cd69fa098e974b/research/split-witt-two-lie-ridout-balanced-linear-prefix.md) approaches the sphere bound in every branch but does not supply continuations. A complementary complete construction at all scales is available by keeping a norm-one circle of syndromes.

For q=2r fresh parity checks, r>=2, one can recover up to 2^r−2r native determinant bits against two lies anywhere. For q=2r+1 the same construction with one total-parity extension keeps the same native capacity and additionally corrects one flagged erasure. These are lower bounds, not a claim of asymptotic optimality. At even q the number of usable native bits is asymptotically 1/sqrt(2) of the volume ceiling.

## A two-error Sidon set with one more column than the cubic graph

In F_(2^(2r)) let C={x:x^(2^r+1)=1}. It has 2^r+1 points by cyclicity of the finite multiplicative group. Any sum s≠0 has at most one unordered representation as a pair of distinct elements of C. Indeed a+b=s implies
```
s^(2^r)=a^(-1)+b^(-1)=s/(ab).
```
So ab=s/s^(2^r) is determined, and a,b are the two roots of the resulting monic quadratic. Translate C by one of its points so that it includes zero. Translation in characteristic two preserves pair sums. Use the 2^r nonzero points after translation as columns of a 2r-row binary parity-check matrix. No one or two columns sum to zero; a three-column dependence would give equal pair sums by pairing the third with zero; a four-column dependence would directly give two distinct pairs. Thus the resulting linear code has distance at least five. In contrast the graph (x,x³), with zero removed, has 2^r−1 columns.

Choose a maximal independent set of columns as parity coordinates and put the remaining coordinates in systematic form. At most 2r parity replies are needed for at least 2^r−2r native bits. If the rank is smaller, shorten the systematic code to the displayed native capacity and use no more than the specified budget. Every parity is realizable at a fresh prime as in the determinant-check model. The extra total parity gives distance at least six (odd weights gain one; even weights were already at least six). This handles two errors and one erasure. The construction supplies full fixed linear decoding, not just transcript volumes.

The norm-one relation is the exact pair certificate: the sum fixes the product before the pair is forgotten. This is independent of the restricted-denominator analysis of near-perfect adaptive spheres, and it does not determine general frame transport.
