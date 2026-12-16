# The norm gate at an inverted quadratic cyclotomic layer

Extend the [fourth-power norm gate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7d6faddf3552dbc9f8f26bf9187e72b1f83c7a6e/sources/classgroups-fourth-power-norm-gate.md). Let n≥4 be even, choose a primitive n-th root ζ, suppose F=K(ζ) is quadratic with conjugation τ(ζ)=ζ⁻¹, and let L=F(√u) be quadratic over F. K has characteristic zero.

**Theorem.** The embedded L has an n-th-power radicand over K iff N_(F/K)(u) is a square. If this holds, write L=F(√k), k∈K*. For n>4 the number of radicand classes in K*/K*ⁿ is exactly two:
`[k^(n/2)]` and `[k^(n/2)(1+ζ)^n]`. For n=4 the first one cannot generate L, leaving the single class `[−4k²]`.

**Necessity.** If α generates L with αⁿ∈K, the involution of L/F acts on α by −1 as it fixes every n-th root of unity. Thus α=b√u for b∈F*. Put t=α². Then τ(t)/t has order dividing n/2, so it equals τ(ζʲ)/ζʲ for some j: inversion sends ζʲ to ζ⁻ʲ and the ratios sweep μ_(n/2). Hence t=k₀ζʲ with k₀∈K*, so N(t)=k₀². As N(t)=N(b)²N(u), the norm class vanishes.

**Sufficiency and count.** If N(u)=c², Hilbert 90 writes u/c=v/τ(v). Then k=cN(v) lies in K* and u/k=1/τ(v)², so L=F(√k). Every candidate outside F is now α=b√k with τ(b)/b∈μₙ. On multiplication of b by a root of unity this ratio changes by an even power of ζ. Conversely every parity occurs, from b=1 and b=1+ζ (ratio ζ⁻¹), and within a parity the representatives differ by K* and a root of unity. Those two parities give distinct radicand classes: if their bⁿ differ by a base n-th power, their b differ up to K* by an n-th root of unity, which preserves parity.

A representative generates L iff b² is not in K: α²=kb² then generates F, and conversely b²∈K forces degree at most two. In the odd parity, b=1+ζ satisfies the test because τ(b²)/b²=ζ⁻²≠1. In the even parity choose b=ζ. This works iff ζ⁴≠1; when n=4 every even ratio squares to 1 and no representative works. As ζⁿ=1, this gives the stated classes.

At n=6 over Q, take k=2, ζ=(1+√−3)/2. The two classes are [8] and [−216]; the exhibited sixth roots each generate Q(√−3,√2). The distinction is algebraic: an even multiplier is not automatically an unmarked line, and the n=4 cutoff is exactly the collapse of its square. This refines the field-fiber count, not the discriminant estimate or the global shtuka.

Three archive parallels: [binary coatom prices](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5ad715fc49a3e589da76956ea32d28c148fe337c/sources/artin-intermediate-field-coatom-erasure-exact-threshold.md) require retaining which cyclotomic degree survives; [mixed-radix tilt subgroups](https://github.com/eliottcassidy2000/abstract-structures/blob/main/staircase-moments/mixed-radix-tilt-subgroups-and-correlated-probe-failure.md) separate an element's order from the ambient order; [odd-even marked colimits](https://github.com/eliottcassidy2000/abstract-structures/blob/main/staircase-moments/odd-even-radical-and-marked-colimits.md) separate parity data from its integral lift.
