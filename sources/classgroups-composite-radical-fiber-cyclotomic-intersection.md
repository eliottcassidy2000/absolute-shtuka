# Composite radical-field fibers: a cyclic layer and an intersection test

The [prime-exponent source crosswalk](https://github.com/eliottcassidy2000/absolute-shtuka/blob/940e0ce3680b311dbfe414acb8de814cfb63a239/sources/heraclitus_classgroups_prime_radical_field_fiber_exact_20261216.md) locates the general field-fiber bound in project 11 and sharpens the radicand count for prime exponent. For arbitrary exponent, the exact fiber can still be read from finite data. The price is one test in a cyclotomic intersection, not a count over the full normal closure.

Let K have characteristic zero, n≥2, αⁿ=a∈K*, and L=K(α) inside a chosen closure. Set F=K(μₙ), E=L∩F, d=[LF:F]=[L:E], and u=αᵈ∈E. E/K is Galois since F/K is abelian. Let `R={c in E*: c^n in K*}`. The radicand classes admitting a root generating this *embedded* L are exactly

    [a^j c^n] in K*/K*^n,
    0 ≤ j < d, gcd(j,d)=1, c in R, and K(c^d u^j)=E.

When d=1 use j=0 and gcd(0,1)=1. The sets for distinct j are disjoint. Within a j, c and c' give the same class exactly when c'/c∈K* μₙ(E). Thus count an orbit once if at least one representative passes the generation condition. If E=K, the fiber is exactly φ(d), even when d<n or the cyclotomic extension degree is not coprime to n.

## Proof

The group of LF/F embeds in μₙ by its action on α, and its image is μ_d. If β lies in L and βⁿ lies in K*, its multiplier under this cyclic group is a character into μₙ, necessarily a unique power j mod d of α's character. Therefore β=cαʲ with c∈F∩L=E, and cⁿ∈K*. Conversely every such c and j gives a root. Also αᵈ is fixed by the same group, hence u∈E. The identity [LF:F]=[L:E] follows by restricting Gal(LF/L) to F (its fixed field there is E).

Over F the degree of β is d/gcd(j,d). Over E the polynomial Xᵈ−βᵈ gives the upper bound d, so the coprime case has E(β)=L. If K(β)=L then its degree over F must be d, proving coprimality, and then
`[L:K(β^d)] ≤ d = [L:E]` while βᵈ∈E, so K(βᵈ)=E. Conversely K(βᵈ)=E and coprimality give K(β)=L. Finally, a repeated class across two j's makes α^(j−j') times an element of E* an n-th root of a base n-th power; since μₙ⊂F, this forces d | (j−j'). At the same j the claimed quotient follows by taking n-th powers.

## Finite intersection census

For Γ=Gal(E/K), the map c↦(σ↦σ(c)/c) identifies R/K* with the finite cocycle group Z¹(Γ,μₙ(E)): injectivity is the fixed-field property, and surjectivity is Hilbert 90 (solve the cocycle in E*, then its n-th power is fixed). For each cocycle χ, the primitive test is

    χ(σ)^d (σ(u)/u)^j ≠ 1    for all σ≠1.

Count its class modulo the coboundaries of μₙ(E) once if some representative passes. This is a finite exact formula depending only on the intersection action and the marked value u. In particular the fiber is at most φ(d) |H¹(Γ,μₙ(E))|. The mark matters: an individual cocycle can fail even when a cohomologous one passes.

## Fourth-power boundaries

- For K=Q, L=Q(i), n=4, d=1. The possible multipliers under conjugation are 1,−1,i,−i, realized by 1,i,1−i,1+i (in the appropriate order). The class [1] qualifies via i, and [−4] via 1+i. There are exactly two fiber points. Discarding the trivial radicand before checking the chosen root would lose the first one.
- For K=Q, L=Q(ζ₈), n=4, take α=ζ₈ and a=−1. Now d=2, E=Q(i), u=i. There is just j=1. The same four c give c²i equal to ±i or ±2. Only the first two generate E. The exact full-degree fiber has just [−1]; its tempting second candidate [4] drops to the quadratic Q(√−2) with this root. This example isolates why a class count on the intersection alone is too coarse.
- For K=Q, L=Q(√2), n=4, d=2 but E=Q. Only [4] occurs. This does not require any injectivity of Q*/Q*⁴ into F*/F*⁴.

As a structural comparison, the [intermediate-field coatom prices](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5ad715fc49a3e589da76956ea32d28c148fe337c/sources/artin-intermediate-field-coatom-erasure-exact-threshold.md) likewise change when a cyclotomic degree survives descent. The [coefficient guard](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c7d0afc57acbbb92bf39d37c24de99e4a6ae8c52/sources/bombieri-lang-coefficient-gate-rational-spectrum-multiplication-table.md) is a different instance of two simultaneous gates. The [two-round physical flags](https://github.com/eliottcassidy2000/math/blob/476dfa12e2373ecd7c172fb4a274d9635e0fd790/research/gilbreath-shift-fifteen-two-round-flag-frontier.md) give a bookkeeping parallel: quotient identical records only after deciding what each admissible lift can certify. These are analogies. The formula prices the radicand-specific interface, not arbitrary source theta classes, and is not a formal Lean verification or an absolute-shtuka construction.
