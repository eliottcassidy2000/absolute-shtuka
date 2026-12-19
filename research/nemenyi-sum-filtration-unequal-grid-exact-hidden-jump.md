# Exact hidden filtration jump on unequal grids

The [equal-grid result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/176daf7320540960afdc474d888e94481e13c8dc/research/sum-filtration-finite-rank-grid-exact-hidden-jump.md) concerns scalar sum ranks. On unequal grids even a cell that meets the threshold line can be too full to move its entire mass onto that line. The exact charge is local and additive.

Let μ,ν be atomless probability measures on the line, Iᵢ,Jⱼ finite measurable interval partitions, and Mᵢⱼ a nonnegative cell-mass table with the prescribed row and column sums. Let ρ(x)=c−x, let η=μ∧ρ_*ν be the largest measure dominated by both, and let Eᵢⱼ=Iᵢ∩ρ(Jⱼ). The possible values of the atom Pr(X+Y=c) with these fixed data are exactly the interval

    [0, ∑ᵢⱼ min(Mᵢⱼ, η(Eᵢⱼ))].

With densities f,g, the capacity η(E) is the integral over E of min(f(x),g(c−x)). Alternatively define the meet by taking minimum densities relative to μ+ρ_*ν. The difference between the left-hulled and raw sum ranks equals this atom: for atomless marginals each single split contributes no rank on the threshold line; rational splits cover the strict side; the left hull adds the line.

## Proof

Project the part of any coupling on X+Y=c to the first coordinate. Its restriction to Eᵢⱼ is dominated by both μ and ρ_*ν, hence by η, and its total mass cannot exceed Mᵢⱼ. This proves the upper bound.

For attainment choose on each Eᵢⱼ a scalar multiple of η restricted there with mass mᵢⱼ=min(Mᵢⱼ,η(Eᵢⱼ)); use zero if capacity is zero. The Eᵢⱼ partition the line, so these measures glue without competing for any x or reflected y. Push them to (x,c−x). The residual μ′ and ν′ are atomless, and the residual cell matrix M′ has exactly their row and column sums. In each positive cell put M′ᵢⱼ times the product of the normalized residual marginals on Iᵢ and Jⱼ. These product blocks preserve the marginals and the reads and give no mass to the line by Fubini. The same product construction applied to the original data attains zero. Mixing the two witnesses interpolates every intermediate value.

## Strict capacity example

Both marginals are uniform on [0,1], c=1, the row cut is at 1/2, and the column cut is at 1/4. Use the independent cell masses (1/8,3/8) in both rows. Three cells meet the diagonal in positive length. In row order their capacities are (0,1/2) and (1/4,1/4); their usable masses are (0,3/8) and (1/8,1/4). The exact maximum is 3/4, not the 7/8 obtained by summing the masses of all eligible cells. In the matched k×k uniform grid at c=1 each eligible cell has capacity 1/k and its row cap is already 1/k, recovering the earlier result.

Carrier: a marked cell table with full one-coordinate laws. Hidden mark: the common mass along the reflected threshold. No finite interval ranking is promoted to a reconstruction of arithmetic filtrations or to cross-prime descent.
