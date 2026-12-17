# 420Δ is the sharp integer constant in the current Artin envelope stage

[The two-sided microcell bound](https://github.com/eliottcassidy2000/math/blob/435b93dff714c32730539f9e637ec37e8adfbf64/research/hardy-artin-uniform-bin-422-delta-two-sided-microcell-integral.md) combined with [the curvature bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bc9c330a8b3f4aa1e7898a5991757939aad7dc5c/research/artin-uniform-bin-447-delta-trapezoid-kernel.md) gives 420Δ. If we keep its multiplicative microcell factor 640qρ and the full scalar envelope f unchanged, no integer below 420 can uniformly dominate the leading normalized envelope term. Thus another improved quadrature estimate alone cannot get the next integer. It can still improve real constants or bounds at fixed outer parameters.

## Concrete family

Take Δ=1/4, T=R/4, u=2εT=1 with R→∞, A=1 and δ=0 in [the source's scalar sum](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M53280.lean#L12-L21). Then M=1+T, L=log(4T), D=L+1 and H=log M+1. The source sum hypotheses hold for all sufficiently large R. In the assembled scalar envelope,
- the normalized harmonic term tends to 1/2: its left Riemann sum before dividing by H is (log M+O(1))/2;
- D/H→1, so the normalized inverse-square term tends to ΔΣ_{r≥0}(1+rΔ)^−2=4(π²/6−1−1/4−1/9);
- the exponential term divided by H tends to zero, since its geometric sum and first moment are bounded for this fixed Δ, while ε→0 and C/H stays bounded.

Consequently the coefficient multiplying the leading c₁⁻²|G| term, *after removing Δ*, approaches
```
640 · (2/5) [sinh(1/16)/(1/16)]²
    · [1/2 + 4(π²/6−1−1/4−1/9)]
 = 419.1800879...
```
To certify it exceeds 419 without decimal special functions, use sinh(z)/z≥1+z²/6, and bound Σ_{j≥4}j⁻² below by Σ_{j=4}^{256}j⁻²+1/257. Both sides can be checked as exact rationals. The limit gives a lower bound on the supremum, not a claim that it equals this number.

This does not lower-bound actual Artin correlation, the source proof's global best constant, or a putative Lean patch. In particular a joint microcell/envelope estimate could exploit correlations lost by the separated prefactors, and the leading term could be combined with real arithmetic constraints not used in this scalar stage.

Archive contrasts: [the adaptive endpoint cost](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ba3bc89cf40f29a79f1762220a2cdb65bf7d226a/research/artin-adaptive-bin-optimal-endpoint-correction.md) holds with outer parameters fixed, whereas this obstruction sends T to infinity; [the Gilbreath Pascal cutoff](https://github.com/eliottcassidy2000/abstract-structures/blob/c835ab1ac8abe2f881c4b5184b80e55b0303e023/research/gilbreath-truncated-pascal-all-width-exact-deficit.md) pairs a lower bound with an actual family; [Mondrian nested strips](https://github.com/eliottcassidy2000/abstract-structures/blob/2f0a3a016113faf1dd0d3ff14baa782daeff3509/research/mondrian-width-bank-complete-census-through-four-panels-two-strips.md) similarly distinguishes a sharp restricted grammar from a global theorem.
