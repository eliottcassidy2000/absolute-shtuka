# A sharp quarter for the flat Artin wall–tick interaction

In the [coupled mass-tick and mandatory-wall model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/128311ff2bd7b7a22b51bd6c5cbb29f25a146a0f/sources/fermat-artin-snapped-mesh-and-mandatory-wall-price.md), normalize the flat envelope and total mass to 1. At each admissible R, place every prescribed wall on the grid of R² ticks. There is an exact solver at every R and a sharp supremum for the third-order interaction coefficient:

    0 ≤ snapped coefficient − wall-only coefficient < 1/4.

The quarter is approached with just one wall. No finite rational wall system attains it in any admissible residue class. This is about the flat scalar model, not a replacement for the Lean arithmetic.

## Exact solver and the asymptotic price

If a strip contains Q ticks and r bins, the least possible tick-square sum is

    F_Q(r) = (2a+1)Q − a(a+1)r,    a=floor(Q/r).

Strict convexity in each integer width forces floor and ceiling of Q/r; the formula follows by counting how many of each. Moreover F_Q is the restriction of the convex piecewise-linear maximum over the same affine expressions indexed by a≥0: each line lies below the interpolated integer square at Q/r and the selected line attains it. So the marginal savings F_Q(r)−F_Q(r+1) decrease. Start with one bin per strip and repeatedly allocate one bin to a strip with the largest available marginal saving. This is globally exact by exchanging marginal increments; ties do not change the value. Divide the total by R⁴ for the scalar cost.

Let α_j be strip masses, δ_j=r_j−Rα_j and x_j=−δ_j/α_j. Along any fixed admissible residue phase the wall-only third-order coefficient is the minimum of A(δ)=sum δ_j²/α_j, over the prescribed allocation coset. The snapped one is the minimum of

    A(δ) + sum α_j {x_j}(1−{x_j}).

Indeed the strip average tick length is R+x_j+O(1/R) for bounded offsets; interpolating the square adds exactly the fractional-part term to the real square. The exact continuous cost difference from 1/R is R^(−2) sum δ_j²/r_j, so near optima have bounded offsets after comparison with proportional rounding. That argument justifies minimizing only over bounded offsets and taking the stated coefficient, including at integer values of x_j where the fractional product is continuous.

## Strict universal bound and sharp family

Choose a wall-only optimal allocation. Each summand in the extra term is at most α_j/4. Strictness follows from conservation of mass. Write α_j=a_j/d_j in lowest terms. If x_j=R−r_j/α_j is a strict half-integer, a_j must be even and d_j odd. Not all α_j can have even numerator and odd denominator, because their sum is 1. In fact any strip with odd numerator a_j improves the upper bound by at least α_j/(4a_j²): the distance from x_j to the nearest half-integer is at least 1/(2a_j). Minimizing the snapped objective can only improve the upper bound obtained at the wall-only allocation.

For sharpness use one wall with α=1/2+1/(8s) and take R≡2s (mod 8s), with s a positive even integer. This phase is admissible because R²/(8s) is integral. Then Rα has fractional part 1/4; the nearest allocation has δ=−1/4 on the first strip and +1/4 on the other. The wall-only coefficient is 1/(16α(1−α)). Both absolute means are less than 1, so interpolation replaces each squared mean by its absolute value, and the snapped coefficient at this allocation is 1/2. Any other allocation has |δ|≥3/4 and wall-only cost at least 9/4, so cannot improve it. The interaction is exactly

    1/2 − 1/(16α(1−α)) = 1/4 − 1/[4(16s²−1)].

It tends to 1/4 from below. For s=2 the single wall α=9/16 already gives 31/126, greater than the 1/6 interaction at the earlier 1/4-wall example. The endpoint rounding variance cannot reach a quarter in all strips at once, but the marked one-wall phase can bring both sides arbitrarily near it.
