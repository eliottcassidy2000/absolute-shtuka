# The sharp two-level premium on every host depends only on kernel size

Let π:G→Q be a surjection of finite abelian groups with kernel size m≥1 and nontrivial Q. Label oriented graph edges in G. A common vertex potential is charged the same positive price per edge at either level, paying when the label is not matched modulo Q or in G respectively. Write A and B for separate optima and C for the optimum common total. Then

    C ≤ B + min(B, 2m A/(m+1))
      ≤ [4m/(3m+1)](A+B).

The last factor is sharp for every such surjection. In particular mod p and mod p² on **arbitrary weighted hosts**, the constant is 4p/(3p+1), not just on path bundles. The binary case is [Neményi's 8/7](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9e263102bb8369914921bd658ad4f36bc2f7fe18/research/nemenyi-project11-sharp-two-digit-gluing-premium.md); the extremizing bundle is [Riemann's construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8514fa4b8d1da2d345c16337f5260bc82f345df5/research/riemann-project11-sharp-two-level-residue-field-gap.md).

## Couple the corrections by their low-level class

Take a G-optimum P, with low-level failure weight O≤B, and a Q-optimum S. For each class t in Q choose independently one uniform lift L(t) in π⁻¹(t). Add to P at vertex v the lift L(h(v)), where h(v)=S(v)−πP(v). The lift must be shared by all vertices with the same h: independent vertex noise would destroy already matched edges even when their comparison is unchanged.

Edges whose endpoints have equal h retain their residual at both levels. On every other edge, the new residual is uniform on its prescribed fiber above the residual of S, since the endpoint lifts are independent uniform draws on their fibers. Thus a formerly low-bad edge now low-good pays on average 1−1/m instead of 2. A formerly high-good edge now low-bad gains exactly 2. A formerly high-bad but low-good edge now low-bad gains exactly 1. A low-bad edge staying low-bad costs 2 throughout.

More formally, let x be the weight of formerly low-bad edges now low-good, y=O−x the weight still low-bad, z₀ the weight formerly high-good now low-bad, and z₁ the weight formerly low-good/high-bad now low-bad. Then A=y+z₀+z₁. If any formerly low-good/high-bad edges change h-class but stay low-good, their expected cost *decreases* (in fact the low residual cannot stay zero if h changes across an edge); no extra charge is needed. The mean common cost is at most

    B+O − (1+1/m)x + 2z₀ + z₁
    = B+2A − O/m − (1−1/m)y − z₁
    ≤ B+2A−O/m.

At least one realization costs no more than the mean. Keeping P costs B+O. Maximize the smaller of the two excess bounds over 0≤O≤B to get min(B,2mA/(m+1)). Dividing by A+B, the maximum occurs at A/B=(m+1)/(2m).

## Exact extremizer

Take m parallel terminal paths with distinct labels in one fiber, each of weight 2, and one path with a label in another fiber of weight m+1. A potential chooses a terminal difference; every path can place its whole residual on one edge, so parallel edges may equally be replaced by disjoint simple paths with the same weights. For m≥1 the low optimum is A=m+1 and the high optimum is B=2m. Staying in the main fiber costs m+1 at the low level and 3m−1 above. Choosing the outlier costs 2m at both levels. Thus C=4m, attaining 4m/(3m+1). The group extension need not split. This is a two-level selector result, not a many-level or integral-descent theorem.
