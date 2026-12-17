# Uniform Artin correlation bound: 449Δ via endpoint-aware quadrature

The uniform-bin correlation estimate in pinned [M14861](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M14861.lean) admits **449Δ** in place of 7000, retaining its hypotheses, common normalization scheme, and grid. This extends the [492Δ bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/285ad2a1d4a905e64211f3ecbe53a031c61c8c0c/research/artin-uniform-bin-492-delta-retain-inverse-square-tail.md) by recovering half the rectangular endpoint charge for the rational terms. It is a paper derivation, not a Lean replay.

Let u=2εT≥1, M=1+1/(2ε)>5, λ=log M, L=log(4(M−1)), A=|C₁|, D=A L+δT+1. Use the same source envelope f and H=A(u²λ+u)+δu²M+u as in that note. I show

    Δ sum_{r<R} f(rΔ) ≤ (411/250) H.

For a decreasing smooth convex h, on [0,X] where X=RΔ the left sum is at most

    integral h + (Δ/2)(h(0)−h(X)) + (Δ²/8)(h'(X)−h'(0)).

This is the trapezoid identity integrated against the kernel (x−a)(b−x)/2 on each cell. Apply it to the first two rational terms alone. Bound their integrals at T, and their endpoint terms by h(0), −h'(0). For the exponential term, keep the earlier rectangular bound. Thus, after dividing further by u, the part proportional to A is at most

    uλ/2 + E,
    E = 17/256 + (73/64−1/M)L + ε exp(−1/2)[(9/4)L+25/8].

The constants are Δ/4+Δ²/(16u)≤17/256 from the harmonic term and Δ/(2u)+Δ²/(4u²)≤9/64 from inverse square. The nonnegative terms proportional to δ or 1 still obey the earlier 49/32 bound against their respective components of H.

For the remaining A-term, εM≤5/8 and exp(−1/2)<5/8. Combine with L≤λ+log 4−1/M. The tail and exponential then leave a combined coefficient at most

    (41/512−31L/256)/M < 0

beyond 17/256+(73/64)(λ+log 4). In particular, using log 4<111/80 and λ>8/5,

    (uλ/2+E)/(uλ+1)
      ≤ 105/64 + [17/256+(73/64)(111/80)−73/64−1/2]/(λ+1)
      < 411/250.

The bound log 4<111/80 follows for example by summing the exp(111/160) series through degree six to exceed 2. This proves the envelope estimate with the same H.

For the source assembly reuse the proven one-bin coefficient 640 and microcell mass cap q=(2/5)(exp(Δ/2)−1)/(Δ/2) from the [736Δ derivation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9d1dbe259d9b2255cd04e18c9d4d444ec28dabdb/research/artin-uniform-bin-736-delta-source-constant.md). That same exponential series certificate gives q<4261/10000, by evaluating it at Δ=1/4: 1+1/16+1/384+(1/12288)(40/39)<4261/4000. With g=|G|, the resulting extra term is bounded by

    Δ H [ (640(411/250)q g + (25/4)q²)/c₁² + 320q g/c₁ ].

Each coefficient (before g and the denominators) is less than 449. The conclusion follows with the original multiplier (g+1)(1/c₁²+1/c₁). The adaptation is a better scalar estimate inside the uniform arithmetic proof, not an adaptive arithmetic grid or an absolute-shtuka reconstruction.
