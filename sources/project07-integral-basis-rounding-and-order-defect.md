# Project 07: separate ramified rounding from a nonmaximal-order defect

The [odd-ramified calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/00d440c61b50bc0b55aedf793837c8262d6f0352/sources/project07-ramified-rational-lattice-rounding-tax.md) used the opposite parity of two valuations. The correct general reason for the rounding is the **integral basis**, so the formula applies also at a wildly ramified dyadic prime. Choosing a smaller order introduces a separate, quantifiable defect.

Let R be a complete DVR and let a quadratic local algebra have maximal integral lattice O. This can be a quadratic field extension or the split algebra K×K. Choose an R-basis (1,ω) of O. Under the two conjugate coordinates U=X+ωY and V=X+ω'Y, a conjugate translating point (b,b') is the rational shift (s,t) with b=s+tω. The operator pole depth on degree-one affine coefficients is
```
D0 = max(0,−v(s),−v(t)).
```
For a field of ramification index e this is exactly ceil(max(0,−v_E(b))/e), with v_E(π)=e. The proof is just π^D b∈O iff π^D s,π^D t∈R. In the split algebra it is the maximum of the two ordinary pole depths. No parity argument and no division by 2 is required. The full total-degree Smith spectrum is the [same symmetric-power spectrum](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e92cedf4fa37b71321894c4214ca68a0cbc3c4f5/sources/project07-translation-full-smith-spectrum.md) with this D0.

Now use an integral nonmaximal generator θ=a+π^c uω, where a is integral, u is a unit and c≥0. If b=s0+t0ω, the shift in the new rational coordinates is
```
tθ = t0/(π^c u),       sθ = s0 − a tθ.
```
The triangle inequality in both directions gives the exact depth
```
Dθ = max(0, −v(s0), c−v(t0)).
```
Thus D0≤Dθ≤D0+c, and the excess is determined solely by the depth of the nonconstant coefficient t0 in the maximal lattice. This is the same integer c that measures the index of R+Rθ in O. Therefore changing from an integral basis to a chosen order can add as many as h c digits on a full degree-h operator, even when b itself is integral.

## Dyadic example with an actual coefficient-killing shift

Take E=Q₂(√5) and ω=(1+√5)/2, an integral basis generator. In the radical chart θ=√5=2ω−1, one has c=1. Take b=ω, so D0=0 and Dθ=1 (both rational shift coordinates in the radical chart are 1/2). With m=1 choose
```
G(U,V) = UV − b V − b' U.
```
The displayed two linear coefficients prescribe the shift (b,b'), and the translated polynomial is UV−bb'. Here bb'=−1, so it becomes UV+1, or X²−5Y²+1 in the radical chart. The marked polynomial has **no** denominator, even though the degree-two rational translation operator in that same chart can cost two digits.

In the ramified field case (including residue characteristic two), under the same integral conjugate-coordinate hypothesis as in the earlier note, the marked polynomial of leading term (UV)^m has base denominator depth md when e=2. Its constant term still witnesses that depth, and any integral choice of θ leaves that constant unchanged. Thus rounding from e and loss from c belong to the full rational operator; neither can be inferred from the marked polynomial alone. This is a statement about specified local lattices, not a global descent.
