# Project 03: sharp uniform period 12 for integer recurrences of order at most three

For the rational characteristic-polynomial caller, the order-at-most-three branch can use **period 12**, rather than the general factorial torsion bound. This remains sufficient for the released grouping premise that *every* root of unity in the original splitting field is killed, not just the ratios that happen to occur. It is also **sharp as a uniform ultimate zero-set period**. The proof changes the source-level specialization, not the released Lean theorem.

## The field marks the quotient that controls torsion

Let K be the splitting field over Q of the monic characteristic polynomial of degree at most three; [M50225:24–55](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M50225.lean#L24-L55) has this exact field, before passing to the abstract bound that knows only a factorial degree ceiling. The action on the distinct roots is faithful, so Gal(K/Q) is a subgroup of S3. If a primitive mth root of unity belongs to K, restriction to Q(ζ_m) is onto its abelian Galois group. The possible abelianization sizes of subgroups of S3 are 1, 2 and 3. Therefore φ(m) divides one of 1, 2, 3. Since φ is even for m>2, only φ(m)=1 or 2 can occur. These give m∈{1,2,3,4,6}: any prime dividing m satisfies p−1≤2, and the possible powers of 2 and 3 then give this list. Every m on the list divides 12.

This replaces precisely the general torsion supply step [M28172:29–41](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M28172.lean#L29-L41), where the released proof uses a factorial multiple obtained from the field degree. With L=12, the existing grouping hypothesis in [M75280's w525530](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M75280.lean) still holds literally. The coefficient cap w103718 is already parameterized by L at [M40951](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M40951.lean); to exploit the smaller choice, use that cap with L=12 in both the common-polynomial root bound and in the nondegenerate height budget, and use L=12 for the quotient/remainder decomposition. This needs an explicit source-local proof or a period-parameterized wrapper; the released theorem still states its old general bound. In the lower-order reduction for a zero last coefficient, one index shift preserves an eventual period of 12.

## Sharpness from actual integral recurrences

For m=3 or m=4, put u_n=2−ζ_m^n−ζ_m^(−n). These are integer sequences with monic characteristic polynomials
```
m=3: (X−1)(X²+X+1)=X³−1
m=4: (X−1)(X²+1)=X³−X²+X−1.
```
Their zeros occur exactly when m divides n. This follows because two conjugate unit-circle numbers sum to 2 only when both are 1. Any ultimate period for both zero sets must therefore be divisible by 3 and 4, hence by 12. This is sharpness of the uniform period, not the uniform bound on where periodicity begins.

The distinction from a degree-only argument is essential: some unrelated degree-six fields have more roots of unity than this list, but a faithful marked three-root action disallows their larger abelian cyclotomic quotients. This is analogous to keeping the actual comparison action rather than only a degree count. The [grouped-field normalization](https://github.com/eliottcassidy2000/absolute-shtuka/blob/670828dff45111a2a29f7f1cfccfd6ff8f846a01/sources/fermat-project03-grouped-field-no-height-penalty.md) can be composed with this smaller-period step; neither uses a new estimate for nondegenerate zeros.
