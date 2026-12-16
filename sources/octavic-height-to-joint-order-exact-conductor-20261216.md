# Conductor of the octavic height order inside the joint marked order

The [two Smith losses](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bcd4478112eff1be37e613e91df8a3ab4e218eef/sources/riemann-octavic-marked-companion-smith-defect.md) measure a quotient of additive lattices. The [joint integral order](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0968ef3ce0839dda9548ea847d223c5ca333ce70/sources/octavic-one-marked-quartic-order-two-operators.md) makes it possible to locate the loss as a **multiplicative conductor**, including at 2.

Take integral β≠0,3. In the rank-four étale rational algebra of the signed companion set
```
s=(z²+1)/2,       s²+(β−2)s+3−β=0,
z²=2s−1,         g=β−4+z(s+β−3).
```
Let C=Z[s,z] be the joint order and B=Z[g] its height suborder. Both have full rank. Then
```
(B:C) = β(s+β−3) C,
[C:B] = 2 |β|² |β−3|.
```
Here (B:C) denotes the ideal of elements x with xC⊂B. This is relative to the named joint order, not necessarily to the maximal order of the quartic field.

## Proof by tracing through the quadratic tower

Write T=s²+(β−2)s+3−β and y=g−(β−4). There is an identity
```
y² = βs + (β−3)(β−6).
```
It follows by reducing (2s−1)(s+β−3)² modulo T. The minimal monic polynomial P of g is obtained by taking the product of the quadratics in y for s and the other root s' of T; they have no common root because β≠0, and in each branch y is nonzero because β≠3 and β is integral. Thus
```
P'(g) = 2y·β(s−s') = β(s+β−3)·2z(2s+β−2).
```
A monogenic étale order with generator t and monic relation F has trace dual F'(t)⁻¹ times that order. One proof uses interpolation: the coefficient of t^(n−1) of a degree <n representative b is Σ b(t_i)/F'(t_i), and this coefficient pairing on the power basis is unimodular (zeros below the antidiagonal, ones on it). Use this first on z over Z[s] and then on s over Z. By trace transitivity
```
B^∨ = P'(g)⁻¹ B,       C^∨ = [2z(2s+β−2)]⁻¹ C.
```
Now xC⊂B iff x B^∨⊂C^∨, by biduality of finite free lattices. Since 1∈B⊂C, this is equivalent to x belonging to β(s+β−3)C. For the index, the norm of s+β−3 in the quadratic address algebra is T(3−β)=2(3−β), and in the quartic algebra that norm is squared. Hence the conductor has index 4β⁴(β−3)² in C. Multiplication by P'(g) identifies C^∨/B^∨ with (B:C)/B, of order [C:B] by duality. Therefore [C:(B:C)]=[C:B]².

## What the branches see at odd primes

- If p divides β but not β−3, then s+β−3 is a unit and the conductor is p^(v_p(β))C_p. For odd p this case excludes 3. Put k=v_p(β); the two height residues satisfy y²≡(β−3)(β−6) mod p^k, a unit. Hensel lifts y in C_p to a root with that exact square. The lift generates a quadratic étale suborder E. Consequently B_p=E+p^k C_p: modulo p^k the named signed sheets are glued in pairs over the height labels. This is not the statement that the signed algebra itself has only two sheets.
- If p divides β−3, then T reduces to s(s+1) modulo p, so Hensel separates two address factors C_{s≈0} and C_{s≈−1}. The norm formula puts every extra β−3 digit on the first factor: the depths of the conductor are v_p(β)+v_p(β−3) there and v_p(β) on the second. When p≠3, the height polynomial separates the address factors too (its two values of y² are 0 and −3 mod p). Therefore on the collapsed factor the suborder is Z_p+p^(v_p(β−3)) C_{s≈0}, and on the other it is the full signed order. At β=10,p=7, this identifies the collapsed Z²+1 factor and leaves the Z²+3 factor intact. The conductor-depth statement also holds at 3, without making the same claim about height idempotents.

## At 2 an additional address-uniformizer depth survives

For even β, the quadratic address order Z₂[s] is already maximal. Its discriminant is β²−8: for β≡2 mod 4 its square-free unit part is 7 mod 8 and its discriminant exponent is 2; for β≡0 mod 4 the valuation of the discriminant is 3 and the field is ramified of discriminant exponent 3. The norm formula v₂(N(s+β−3))=1 then makes s+β−3 an address uniformizer. As an ideal extended from the address order, the exact dyadic conductor is its (2v₂(β)+1)-st power in C₂. This does not assert that C₂ itself is the maximal quartic order. It identifies the extra half-step in the joint frame, invisible to the original Smith calculation after inverting 2.

## Exact conductor in the maximal order at 2

For a larger order O containing C one has (B:O)=β(s+β−3)(C:O), by the same trace-dual argument above. At 2 the available maximal bases therefore locate the defect in the actual local fields:

- For even nonzero β, the [maximal quartic basis](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e77cf14ec191839d6c7d40791948bd40acd2df7e/sources/riemann-octavic-dyadic-maximal-basis-and-height-order-smith.md) is (1,t,t²/2,t³/4), with t=z+1 and normalized valuations 0,3,2,1. Only the last coefficient has to be even for membership in C. Thus the conductor from C to maximal is the square of the maximal ideal: all valuations at least two belong to C, but t³/4 does not. The address uniformizer above has valuation two in the quartic field. The height conductor in the maximal order therefore has exponent **4v₂(β)+4**.
- For odd β≠3 use the [odd-β maximal basis and conductor](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c49acb7c3f3415d434b1538ab2f5ff11d9bd60a4/sources/octavic-odd-beta-dyadic-maximal-common-order.md). The odd-s unramified branch has s+β−3 a unit, so the height conductor there is still 2 times the maximal unramified order. On the even-s ramified branch C was maximal, while v₂(s+β−3)=1+v₂(β−3) by the norm formula and the odd branch being a unit. Its height conductor exponent in the ramified uniformizer is **2+2v₂(β−3)**.

This compares two orders on the same finite marked sheets. It does not construct comparison arrows between different primes.
