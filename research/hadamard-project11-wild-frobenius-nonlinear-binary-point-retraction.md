# Wild clocks admit nonlinear point retractions, with a sharp binary cutoff

The [intermediate-clock obstruction](https://github.com/eliottcassidy2000/abstract-structures/blob/3b7360a6dd3d960a310599487ab7752c231f70c5/abstract-concepts/witt-point-retractions-intermediate-frobenius-steps.md) forbids *additive* point retractions in the wild case. At one depth-one lane with target F_p, there is nonetheless an invariant nonlinear retraction. Its least possible reduced polynomial degree for the coordinate function is exactly

    ((p^g−1)/(p^(g/s)−1)) p^(g/s−1),

where d=gcd(e,g), s is the p-part of g/d, and the required clock is σ=Frob^e on F_(p^g). The full point register has a related exact formula for *every* p and every target subfield fixed by the clock, proved below. For p=2 and target F₂ the two formulas coincide.

## Remove the wild exponent orbits, not the field points

Let F:F_(p^g)→F_p be an invariant retraction, represented by its unique polynomial of degree ≤p^g−1. On positive exponents σ permutes the reduced indices by multiplication by p^e modulo p^g−1 (use positive representative for zero). Invariance forces the coefficients to be constant on each such orbit. If its length is divisible by p, it contributes zero on F_p: all its exponents agree mod p−1, with all monomials also vanishing at zero. Delete those whole orbits. The resulting polynomial F₀ still restricts to the identity on F_p. It is still F_p-valued on the whole field, since F_p-valuedness acts by coefficient Frobenius and multiplication of indices by p, which preserve the lengths of the σ-orbits. Its degree does not increase.

Every remaining positive exponent j is fixed after g/(ds) steps. Consequently (p^g−1) divides (p^(eg/(ds))−1)j, equivalently j is divisible by N=(p^g−1)/(p^(g/s)−1), using gcd(g,eg/(ds))=g/s. Thus F₀(X)=D(X^N), where the norm X↦X^N maps onto the field K₀=F_(p^(g/s)). The function D is F_p-valued there. For x∈F_p the norm is x↦x^s=x, so D is nonconstant.

Any nonconstant F_p-valued function on F_(p^r) has reduced degree at least p^(r−1). Indeed its positive exponent support is invariant under multiplication by p on the positive modular indices, and rotating the base-p digits of any nonzero index places a nonzero digit at the highest position. Therefore deg F≥deg F₀=N deg D≥N p^(g/s−1).

## Attainment

On K₀ the induced clock has order g/(ds), prime to p, with fixed field F_(p^d). Choose c in that fixed field so Tr_(K₀/F_p)(c)=1; such a c exists because the trace on the fixed field is multiplied by the nonzero relative order. Then

    F(X)=Tr_(K₀/F_p)(c X^N)

is an invariant retraction and has exactly the lower-bound degree. This uses the norm, not an additive transport; it does not make the wild additive obstruction disappear or establish integral Witt descent.

In particular F₄→F₂ under its full Frobenius has s=2, g/s=1, so X↦X³ is optimal, at strict cutoff 4. For F₁₆→F₂ under its square Frobenius, s=2 and K₀=F₄; the exact degree is 10 and cutoff 11. In the tame case s=1 the formula reduces to the ordinary marked trace degree.


## Full register for any clock-fixed target

Let the target instead be F_(p^f) with f dividing d=gcd(e,g), so the clock fixes it pointwise. Put r=g/s and N=(p^g−1)/(p^r−1). Then the exact least degree for the **whole** point register, over all invariant retractions including nonlinear ones, is

    N (p^r−p^(r−f)),

and the strict cutoff is one more.

The deletion argument improves as follows. A wild index orbit vanishes on **all of K₀**: at x∈K₀ its sequence x^(j p^(ie)) has period dividing the prime-to-p order of the clock on K₀, while the length of the index orbit is divisible by p. Each value repeats a multiple of p times. For any invariant point retraction F, apply deletion separately to each fiber indicator I_a=1[F=a]. The result is D_a(X^N), whose values on K₀ still agree with I_a. On K₀ the norm is the power x↦x^s, a bijective Frobenius. Thus D_a is actually an indicator on K₀, with fiber size unchanged up to that permutation; it is not merely an arbitrary function. At least one fiber of F|K₀ is nonempty of size at most p^(r−f), because the retraction hits all target points. Its D_a vanishes on at least p^r−p^(r−f) points of K₀ and is nonzero, proving the lower bound by the root count.

For equality, take a marked trace K₀→F_(p^f) with coefficient fixed by the clock and relative trace 1. It exists as above since the tame clock order is invertible and the trace from its fixed field onto the target is surjective. Compose this trace with the norm X↦X^N, and undo the power x↦x^s on the target. This is a retraction. Relabeling the target by that Frobenius inverse does not change the set of all target functions. Their pullbacks have degree at most N·p^(r−f)(p^f−1), since target functions have degree at most p^f−1 and the trace has degree p^(r−f). This meets the root-count lower bound.

For example the full Frobenius on F₉ has s=1: the F₃ coordinate needs degree 3, while its entire register needs degree 6. The full Frobenius on F₂₇ has s=3: the minimum full F₃ register degree is 26, attained by the norm. This exact result is for one depth-one lane and does not price all higher Witt levels.
