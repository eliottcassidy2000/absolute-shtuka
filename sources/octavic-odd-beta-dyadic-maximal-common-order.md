# Odd octavic parameters: the exact maximal dyadic common order

For odd integer β, the [shared signed/height order](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0968ef3ce0839dda9548ea847d223c5ca333ce70/sources/octavic-one-marked-quartic-order-two-operators.md) is one dyadic index step short of maximal. Adjoin
```
t = s(z+1)/2,    z²=2s−1,    s²=(2−β)s+β−3.
```
The resulting order has integral basis (1,z,s,t). At 2 it is exactly the maximal order, the product of an **unramified quadratic** and a **ramified quadratic of discriminant exponent 2**. The extra digit restores a nontrivial dyadic Frobenius read on the unramified factor. It does not create comparison maps between primes.

## Integral closure at the dyadic place

The basis enlarges the old basis by determinant 1/2, since zs=2t−s. Products close over Z:
```
zt = s²+t−s,
st = (2−β)t + ((β−3)/2)(z+1),
t² = st + (s/2)[(1−β)s+β−3].
```
The last two divisions have integral coefficients because β is odd. Both the signed and height functions still act integrally; the latter now reads g=2t+(β−3)z+β−4−s.

The polynomial of s is s²+(β−2)s−β+3. Modulo 2 its two roots are 0 and 1, both simple, so the s-algebra splits over Z₂. The odd root s_o is 3 mod 4: substituting 1 gives 2 mod 4, and substituting 3 gives zero. Then d_o=2s_o−1 is 5 mod 8. In that component y=(z+1)/2 satisfies
```
y²−y+(1−s_o)/2 = 0,
```
whose reduction is y²+y+1. It generates the full unramified quadratic order and retains the Frobenius transposition. Since s_o is a unit, adjoining t adds exactly this y.

For the even root s_e, d_e=2s_e−1 is 3 mod 4. The polynomial of z−1 is Eisenstein at 2: its constant is 1−d_e≡2 mod 4 and its linear coefficient is 2. Thus z already generates the full ramified quadratic order, and t adds nothing there. Its field discriminant valuation is two, while the first component's is zero.

In particular the conductor of the previous shared order into this maximal dyadic order is 2·O_unram × O_ram: on the odd branch the old order is Z₂+2·O_unram, and on the even branch it was already maximal. The trace discriminant of the new global order is `4(9−2β)(β²−8)²`; this has exact dyadic exponent 2 for odd β. We make no global maximality claim at the odd primes.
