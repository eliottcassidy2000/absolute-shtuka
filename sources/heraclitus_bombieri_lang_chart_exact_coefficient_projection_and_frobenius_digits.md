# The exact coefficient-space size of a cleared Bombieri–Lang chart

The new [reading guide passage on chart equations](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/fa63111ece654071fbca719c60e99759fdeaea95/Guides/UniformBombieriLang.md#L14854-L14886) follows [original M60002:8–46](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M60002.lean#L8-L46). The proof of `v467982` uses all k-linear functionals L→k to split an equation into equations over k. `v477196` applies it to the ratio-chart equation after clearing one common denominator, with total degree at most D+1. [M89462:24–30](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M89462.lean#L24-L30) calls this exact declaration when it transfers a general-type subfield to a bounded chart, using characteristic zero from line 16. The denominator nonzero test in M60002 remains essential. This is source verification, not a newly compiled Lean theorem.

## One finite rank replaces the full dual family

For any polynomial E over L, let C be the k-span of its finitely many coefficients. Choosing a k-basis c₁,…,cᵣ gives E=Σ cᵢEᵢ with Eᵢ over k. On k-valued parameter tuples, E vanishes exactly when all Eᵢ vanish; componentwise equality also makes sense after base change to the tensor coefficient algebra. The projected polys have degree at most the original degree, and their span is exactly the span of the entire functional family in M60002. Indeed restrictions of functionals to C exhaust C*, and the coefficient matrix has full row rank. In particular r is the **minimal number in a k-linear coefficient decomposition**. This is not a lower bound for the number of arbitrary equations cutting out the same k-point zero set.

In the marked ratio chart, put V=spanₖ{β_l}, with β_l as in M60002, and let V^D mean the span of products of D elements of V (V⁰=k). Write a₀,a₁,… for the independent coefficient blocks, each the linear form with the β_l as coefficients. The cleared polynomial in the source has the form

```
H = Σ_(γ in τ) t_γ a₀^(D−|γ|) ∏_j a_j^γ_j .
```

Assume τ is nonempty. In characteristic zero **C(H)=V^D**. Inclusion in V^D follows by multiplication. Conversely, choose any one γ. Allocate the factors of any D-fold product of β_l among the blocks, with multiplicities D−|γ| and γ_j. The corresponding monomial of H has exactly that product as coefficient times a nonzero multinomial integer. Distinct γ carry distinct variables t_γ, so no other block can cancel the witness. Thus the exact number of projected equations is dimₖ V^D, not just a crude count of parameter monomials. For m=dim V it is at most binom(m+D−1,D), with equality for m algebraically independent β_l. For V=span(1,t,t²), t transcendental, the dimension is just 2D+1. The value changes with the coefficient carrier even if the degree bound D+1 is unchanged.

## What reduction modulo p changes

In characteristic p>0, write each block exponent d_b (the list D−|γ|,γ₁,…) as Σ_s d_(b,s)p^s. Define V^[p^s] as the k-span of the p^s-th powers of the given β_l. The exact coefficient span is the sum over γ of the products of the following spaces:

```
for each s:  (V^[p^s])^(Σ_b d_(b,s)).
```

To see this, expand each a_b^d_b as a product of powers of its Frobenius twists. Inside each digit the multinomial coefficient is nonzero because its factor count is <p. The digits of each variable exponent are determined uniquely, so there is no cancellation between different digit assignments within a block. This gives equality, not just a dimension bound.

For example, take V=span(1,t) over k with t transcendental and set D=p. If τ contains only the constant exponent, the only block is a₀^p and its coefficient space has dimension **2** (1 and t^p), rather than the characteristic-zero **p+1**. Adding the exponent 1 gives the block exponents (p−1,1), which now recover all 1,t,…,t^p and restore the dimension p+1. The rank lost by reduction depends on how the total exponent is allocated across blocks, not on the total alone. This comparison isolates a precise Frobenius-sensitive feature of a checked source construction; it does not identify the unreleased descent or the full source coefficient-size predicate.
