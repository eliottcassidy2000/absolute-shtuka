# The first ramification shell of a complete raw wild root packet

This complements the [maximum-valuation formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/25131c926a8562016ef67eacde58e89a60ddb98a/research/shannon-project03-complete-packet-raw-sharp-precision.md) and the [square-bank reflection test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/59e6228edeea7da621144d20d51cfac6ca9bc74e/research/heraclitus-project03-raw-smith-reflection-binomial-defect.md). It obtains exact individual valuations in the low range even for taller banks.

Let Q=p^a with a>=1, zeta primitive of order Q, e=v_pi(p), Q|L, and take all Q input modes P_i of degree <=D. Observe all raw coefficients of
```
G_c(X)=sum_(0<=i<Q) zeta^(ci) P_i(c+LX)
```
for any bank of phases c meeting every class modulo Q. When D>=p-1, the list of Smith valuations **strictly below e** is precisely p copies of the multiset
```
p * sum_(j=1)^k p^v_p(j),  k=0,...,Q/p-1,
```
retaining only entries below e. All other valuations are at least e. This works in any DVR extension containing zeta, with the factor p in the displayed formula replaced by v_pi(1-zeta^p) when a>=2, and the inner terms interpreted relative to that valuation. If a=1 the sum index k is only 0, so no lower root uniformizer is needed. In the primitive 8th-root DVR, every complete bank and every D>=1 has exactly two valuations 0 and two valuations 2 below the first ramification boundary e=4.

## Proof

Work modulo pi^e, so p is zero. Because p|L, every coefficient of positive degree in X is zero. Write c=r+pj with 0<=r<p; then P_i(c)=P_i(r) in this quotient. For D>=p-1 the p evaluations P_i(r) are independent split coordinates for each i: use the degree <=p-1 Vandermonde whose determinant is a product of differences r-s, all p-adic units. The remaining D+1-p polynomial coordinates never appear.

For each r the observed phase constants are
```
sum_i (zeta^r)^i (zeta^p)^(ji) P_i(r).
```
The scalar (zeta^r)^i is a unit that can be absorbed independently at r. The index i modulo Q/p determines the remaining factor; summing coordinates over that class is a split surjection, and the redundant coordinates do not appear. What remains is the full Fourier matrix for the root zeta^p, because all j mod Q/p occur for each r. Repeated rows within a class c mod Q may be dropped in this quotient. The normalized Newton staircase [computes this Fourier block](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f1457f20778ed23326b064811e0b7dac56b74ba5/research/heraclitus-project03-consecutive-wild-root-smith-staircase.md). The smaller conductor's uniformizer is p times as deep in the primitive full-conductor normalization. Reading its block exponents relative to the ambient uniformizer gives the stated p identical blocks. An equivalence modulo pi^e determines the original exponents below e: the successive kernel lengths after reducing further modulo pi^t for t<=e give their counts. No square-bank assumption is used.

For D<p-1 the residue evaluations do not split independently, giving a coupled truncated evaluation code instead. At depth e the actual p-carry in c=r+pj first becomes relevant. The result is thus the exact part preceding that carry, not a generic tensor-sum law for the full matrix.
