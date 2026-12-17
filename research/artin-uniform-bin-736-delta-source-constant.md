# Bounding the original uniform Artin bins by 736Δ

The uniform-grid conclusion of the pinned [M14861](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M14861.lean) holds with its 7000 replaced by 736Δ using the source estimates. This is a paper derivation, not a Lean patch. The grid and its same-integer-part proof are untouched. It combines [Hardy's common weight-rescaling](https://github.com/eliottcassidy2000/math/blob/6b3bfc5f397c387c660ec783ff9555880c2e253b/research/hardy-artin-uniform-normalizer-mass-slack-2980.md) with two exact uses of the microcell support and a direct summation bound.

## 1. Do not charge a cell for its right endpoint

In the source [M35510](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M35510.lean#L96-L130) every eligible microcell starts at sη ≥ x=rΔ and satisfies sη+η+β≤x+Δ; β≥0. Thus the disjoint intervals [sη,sη+η) lie in the macrocell. Consequently

    #eligible ≤ Δ/η,
    sum exp(sη/2) ≤ η^(-1) integral_x^(x+Δ) exp(t/2) dt.

The second inequality is the left-endpoint inequality for an increasing function on those disjoint intervals. Relative to the source upper bound used in its mass proof, this replaces exp(Δ/2) by (exp(Δ/2)−1)/(Δ/2). Its certified common mass is therefore at most q=(2/5)(exp(Δ/2)−1)/(Δ/2). For Δ≤1/4, q<427/1000: (exp(1/8)−1)/(1/8) ≤ 1+1/16+1/384+(1/12288)(40/39) < 427/400, by the power series and the geometric ratio bound on the tail.

For the tolerance sum in [M35510 lines 217–313](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M35510.lean#L217-L313), the first support inequality directly gives sum exp(−sη/2)≤(Δ/η)exp(−x/2). This removes the entire surplus exp(Δ/2) on that side. The same display therefore has one-bin coefficient 640 rather than 730. Multiply the weights by 1/q, as in Hardy's assembly: after dividing by the new common normalizer squared, the bin tolerance gains q.

## 2. Directly sum the three envelope terms

Put u=2εT≥1, A=|C1|, M=1+1/(2ε)>5, λ=log M, L=log(2/ε)=log(4(M−1)), and D=A L+δT+1. Then f(x) is the envelope of [the mesh audit](https://github.com/eliottcassidy2000/math/blob/7c194e107d01a5fd98f060cde785fb1ab7dbcc50/research/heraclitus-artin-bin-mesh-factor-and-sharp-envelope.md). We claim for RΔ≤T

    Δ sum_{r<R} f(rΔ) ≤ (43/16) H,
    H=A(u²λ+u)+δu²M+u.

For a positive decreasing function, the left sum is at most the integral to RΔ plus Δ times the value at zero. Apply this separately to the two rational terms and the whole exponential term. The latter is decreasing because its linear factor has constant Au/2+D ≥ A; its integral can be extended to infinity. The harmonic integral is at most (A/2)u²λ since 1+T/u=M. The inverse-square integral is at most Du. The resulting bound is

    A u²λ/2 + ΔAu/2 + (u+Δ)D
       + ε exp(−u/2)[(2+Δ)(Au/2+D)+2A].

Use L≤(7/4)λ: the inequality holds at M=5 since 16^4<5^7, and its logarithmic difference has positive derivative for M≥5. Thus the rational part proportional to Aλ is at most [1/2+(5/4)(7/4)]Au²λ=(43/16)Au²λ. The rest proportional to A is at most A[(1/8+9/64)u+(9/4)(3/8)+1/4]≤(43/16)Au: here εL≤log(16)/8<3/8 by monotonicity of ε log(2/ε) for 0<ε≤1/8. The terms proportional to δ sum to at most (49/32)u δT≤(49/32)δu²M. The terms independent of A and δ are at most (49/32)u. This proves the claim.

## 3. Assemble as in the pinned caller

Use the exact same common rescaling and remainder accounting as Hardy. Correlation minus the mass-product main term is at most

    Δ H [ (1720 q |G| + (25/4)q²)/c1² + 320 q |G|/c1 ].

Here 1720=640·43/16, and the remainder constants are Hardy's unchanged bounds. With q<427/1000, 1720q+(25/4)q²<736 and 320q<736, which proves the desired 736Δ in the original form with (|G|+1)(1/c1²+1/c1)H.

The two gains use different sides of the same integer support: disjoint microcells cap the declining tolerance by cardinality, and the same disjoint cells cap the increasing probability weight by an integral. They preserve the uniform arithmetic decomposition instead of borrowing a scalar adaptive optimizer. No new prime bound or absolute shtuka follows.
