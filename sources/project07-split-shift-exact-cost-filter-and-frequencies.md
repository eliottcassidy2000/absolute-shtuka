# Project 07: a constant and one extra bit give the exact split-shift cost

In the fixed two-pole example with leading degree eight, [the sharp nine-digit floor](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ba1060c3dd6dec93e6673817f21cb15cb1226366/sources/project07-split-shift-sharp-nine-digit-floor.md) gives the possible costs 9–12. Here is the complete filter on the integral perturbations of degree at most six. The constant alone can report a false saving: even an **exact zero** constant need not give the best cost.

Use the same units θ₁, θ₂, scale and core H₀, so the translated polynomial is 2^−12 H(4U+θ₁,2V+θ₂), with

    H₀ = U⁴V⁴ − 4θ₁U³V⁴ − 4θ₂U⁴V³,
    H = H₀ + Σ_(i+j≤6) 2^(12−2i−j) a_ij U^i V^j.

Write C=H(θ₁,θ₂) mod 8, and B=a_51 mod 2. The exact cost is:

| C | B | cost |
|---|---|---|
| odd | either | 12 |
| 2 mod 4 | either | 11 |
| 4 mod 8 | either | 10 |
| 0 mod 8 | 1 | 10 |
| 0 mod 8 | 0 | 9 |

The readout itself is small:

    C ≡ −7 + a_60 + 2θ₁⁵θ₂ a_51 + 4(a_50 + a_42) (mod 8).

Only those four low monomials have unshifted valuation below 3. At the constant, an odd fourth or sixth power is 1 mod 8 and any odd product is 1 mod 2, giving the displayed reduction.

## Why the extra bit is exactly the right one

All translated monomials of weight 2u+v≥3 have valuation at least 3, since their pre-substitution Taylor coefficients are integral. Below that weight the only nonconstant outputs are U, V and V².

- **U.** The factor 4 already gives two digits. Only U⁶ can have a unit coefficient in the lower-degree part of H, and its U-derivative introduces an additional factor 6. The core U-derivative is −24 times a unit and so cannot lower this bound.
- **V.** The factor 2 adds one digit. Among perturbations containing V, only U⁵V can have scaled valuation below 2. It contributes 4θ₁⁵a_51 after the substitution, while the core contributes −48 times a unit. Hence this output is 4B mod 8.
- **V².** Its valuation is exactly 3, by the rigid second coefficient: the core contributes 4(−30)θ₁⁴θ₂², and all lower-degree corrections that contain V² after translation contribute multiples of 16.

Taking the smallest output valuation proves the table. In particular one may hold the constant exactly at zero by adjusting the U⁶ coefficient (its coefficient in the constant read is a unit), then set a_51 odd or even. Those two polynomials have the **same exact constant** but cost 10 and 9 respectively. This holds on the local lattice. It also holds with rational integral symmetric perturbations for equality of the constant *modulo 8*, by adding U⁵V+UV⁵ and adjusting U⁶+V⁶.

For the full local integral coefficient lattice with Haar measure, B and C are independent uniform mod 2 and mod 8: conditional on all the other coefficients, a_60 translates C uniformly. Thus the exact probabilities of costs 9,10,11,12 are respectively 1/16,3/16,1/4,1/2. The frequencies also count the choices of a_60 mod 8 and a_51 mod 2 with every other coefficient fixed. This is a marked local Smith-style filter, not a cross-prime gluing theorem or a definition of a global shtuka.
