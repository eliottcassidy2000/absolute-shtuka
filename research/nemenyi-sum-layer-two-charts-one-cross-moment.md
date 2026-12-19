# Two synchronized deletion charts and one cross moment

The [three synchronized chart theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/80a7af711951432260ae5e6e09f355711d12f401/research/shannon-sum-layer-three-synchronized-charts.md) reconstructs separated parallel sum layers. Two synchronized charts leave precisely one quadratic term unobserved. A single unconditioned cross moment recovers it.

Let μ be a probability law in a bounded half-open box supported on sum levels whose spacing is at least D. Observe deletion charts i and j with widths below D that add to at most D. Let ν have the same two deletion marginals. Then
    Δ = E_ν[X_i X_j] − E_μ[X_i X_j] ≥ 0,
with equality iff ν=μ. The exact squared cost of repairing ν while keeping all coordinates except j fixed is 2Δ. The resulting unrestricted bound W₂(ν,μ)≤sqrt(2Δ) is sharp.

## Proof

Translate the lower endpoints to zero. Deleting i or j gives a visible sum T which identifies the unique candidate layer in [T,T+w_i) or [T,T+w_j), respectively. Candidates exist almost surely because the deletion marginals coincide with μ's; a singleton coordinate is handled by equality. The candidates differ by strictly less than the sum of the widths, so the two charts read the same layer L. Write S for the actual sum. In the expansion of (S−L)^2, all terms involving L and every coordinate product other than X_iX_j are visible in at least one chart. Hence
    E_ν[(S−L)^2] = E_μ[(S−L)^2] + 2Δ = 2Δ.
There is no need for one separate cross moment per layer.

Replace X_j by L minus the sum of its complementary coordinates. This is forced by deletion chart j and produces exactly μ: that deletion law agrees with μ's, and the missing value in μ is uniquely determined. The squared cost of this repair is E_ν[(S−L)^2]. Any coupling to μ that keeps the coordinates other than j fixed makes the same replacement. Zero cost proves uniqueness.

For sharpness, take Λ={h}, choose support {0,h} for the two marked coordinates with widths 2h and D=4h, and let all other coordinates be constant zero. Put μ uniformly on the two off-diagonal points, ν on the two diagonal points. The deletion laws coincide and Δ=h²/2. Every source-to-target move costs h² squared Euclidean distance. Thus even the unrestricted W₂² equals 2Δ, and two deletion charts without another read do not suffice.

This certifies a real-coordinate repair, not a cross-prime comparison.
