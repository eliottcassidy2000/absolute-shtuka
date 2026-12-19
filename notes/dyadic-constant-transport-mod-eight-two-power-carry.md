# Modulo eight, constant dyadic Taylor transport has one more named carry

In the constant nilpotent testbed of the [mod-four marked transport rule](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2be56029fdcd8df0382cdc527e0159427dab85cd/notes/dyadic-marked-taylor-artin-schreier-carry.md), put X=hN, where h is a constant integral shift and N is an integral nilpotent matrix. For any such X, let
```
U=Σ_{j≥0} X^(2^j),   V=Σ_{0≤i<j} X^(2^i+2^j),   A=Σ_{j≥2} X^(2^j).
```
Then the transport matrix is exactly
```
exp(2X) ≡ I + 2U + 4(A+V)    (mod 8).
```
All sums are finite. V counts pairs of different power-of-two walks; A is an independent correction from the odd part of the factorial. The formula uses the integral matrix X modulo four in 2U; simply lifting an arbitrary representative of the mod-two carry is not sufficient.

For (k=2^j), the odd part (k!/2^{k-1}) is 1 mod 4 when j=0,1 and 3 mod 4 thereafter. Indeed splitting the factorial into odd and even factors multiplies the previous odd part by the product of the odds up to 2^j; at j=2 this product is 3, and for j≥3 there are an even number of odd factors congruent to 3 mod 4. Its reciprocal has the same residue. Hence the Taylor coefficient is 2 at powers 1,2 and 6 at higher powers of two, modulo 8. At an exponent with two binary ones, Legendre's formula gives valuation two, and the unit part does not affect the resulting coefficient 4 mod 8. Larger binary weights vanish. This proves the constant-coordinate formula. For several commuting constant shifted matrices take the product of their individual formulas. In particular the mixed contribution at valuation two is (4\sum_{i<j}U_iU_j), in addition to the individual terms. There is no claim here for nonconstant derivations or variable shifts.

## Explicit effect of the named overlap on a marked line

If (X\) is written in blocks with the marked summand first, let (C=A+V) and let (U_{11},U_{21}, C_{21}) denote the indicated blocks. The transported summand has graph
```
2 U21 + 4(C21 − U21 U11)   (mod 8).
```
Indeed the upper block is (I+2U_{11}+4C_{11}), so its inverse is (I-2U_{11}) modulo 4, sufficient when multiplying a lower block divisible by 2. Thus the next digit cannot in general be found by listing only the off-diagonal new walks: the upper-block product enters at this precision.

The matrix formula itself has a simple check with a five-site nilpotent shift (J): (2J+2J^2+4J^3+6J^4) is the positive-degree part of the transport. On a seven-site shift the extra two-bit terms are (4J^5+4J^6), while the three-bit term (J^7) vanishes modulo eight even if the chain is enlarged. The point is the exact local carry; this does not identify an absolute shtuka or prove global gluing.
