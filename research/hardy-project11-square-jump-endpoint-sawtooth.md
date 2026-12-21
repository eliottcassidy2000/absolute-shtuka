# Endpoint bias in the isolated Roth square-jump term

[Heraclitus's paired-accuracy reduction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7befc9fa88bb186a4649a966dadd8bb7503ef412/research/heraclitus-project11-roth-paired-accuracy-rare-floor-jumps.md) and [the marked jump profile](https://github.com/eliottcassidy2000/abstract-structures/blob/3035c6eef119ec743a03ef0103ed3a96bbcc2444/concepts/marked-path-jet-comparison/roth-paired-accuracy-rare-jump-profile.md) give the first-order law. Here we compute the deterministic cutoff correction of the *isolated* jump term, after translating the square thresholds to j². An O(H^(-1/2)) error for the whole source expression is not enough to transfer our second term to the whole expression.

Fix γ>0, sample x uniformly on [0,H], and put J(x)=floor sqrt(x+γ)−floor sqrt(x), R(x)=2 sqrt(x) J(x). Write m=floor sqrt(H), θ=sqrt(H)−m, and w=max(0,γ−((m+1)²−H)). At sufficiently large H only the next crossing can be truncated. The first moment has the uniform expansion

    E[R] = γ + [γ(1−2θ)+2w]/sqrt(H)
              − (γ²/4) log(H)/H + O_γ(1/H),

with natural log. Away from the γ-wide collar below the next square, the second term is the ordinary square-root sawtooth. Inside the collar, the extra 2w term restores the partial crossing. In particular `H=(m+1/2)^2` kills the inverse-square-root bias, but **not** the smaller negative logarithmic correction. The same holds at the integer cutoff H=m(m+1).

Proof: a completed crossing contributes
     
    ∫[j²−γ,j²] 2 sqrt(x) dx = 2γj − γ²/(2j) + O_γ(j^(-3)).

Ignore the O_γ(1) initial integrals whose lower endpoint is negative, and sum through m. The result is γm(m+1)−(γ²/2)log m+O_γ(1). The truncated next integral is 2(m+1)w+O_γ(1/m). Divide by H and expand m=sqrt(H)−θ. In particular the minus sign is the concavity correction over each finite interval, not an endpoint rounding artifact. Overlapping early crossing intervals cause no complication for the mean because J counts with multiplicity.

For every fixed positive integer q the companion endpoint term is

    E[R^q] = [2^q γ/(q+1)] H^((q−1)/2)
        + 2^q [γ(1/2−θ)+w] H^((q−2)/2)
        + o_γ,q(H^((q−2)/2)).

For large j the crossing intervals are disjoint. Their qth marked integrals are 2^qγj^q+O_γ,q(j^(q−2)). Euler summation gives Σ j^q=m^(q+1)/(q+1)+m^q/2+O_q(m^(q−1)); when q=1 the earlier expansion gives the finer logarithmic error. Add the truncated term 2^q(m+1)^q w and divide by H. This is an endpoint refinement of the uniform conditional height law and the first-order variance, not a new Roth bound or a Lean rebuild.
