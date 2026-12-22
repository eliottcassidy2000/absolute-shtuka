# Multi-mode raw reconstruction: exact Smith ladder with one gap per mode block

**Status: proved local statement for the Project 03 model.** Let ζ be primitive of order N=p^a, v(1−ζ)=1, and N|L. Take R distinct modes 1,ζ,…,ζ^(R−1) (more generally any R exponents distinct modulo p). Each unknown polynomial has degree ≤D, and put d=D+1. If **p>Rd−1**, the full raw coefficient tape has Smith valuations

    d zeros, followed by all positive integers < Rd that are not multiples of R.

The first Rd raw constant slots attain every valuation, including the top. For example R=3,D=2 in p≥11 gives (0,0,0,1,2,4,5,7,8). This is a partial wild fiber result; it is distinct from the [low-characteristic full three-mode formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/73675defee3edb58873ecc98e77835144fee0ed4/research/lagrange-project03-three-mode-full-smith-residue-flag-formula.md). The [two-mode odd ladder](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c521d1808782376d7a76193bd578e124bef13419/research/gauss-project03-partial-two-mode-odd-smith-ladder.md) is R=2.

## Lower bound on every minor

A common unit factor in all modes can be removed phasewise; one exponent can be put at zero. Use the integral binomial basis in each input and take successive differences of raw constant reads, as for two modes. The row n and mode i, order k column equals

    binom(n,k) ζ^(a_i k) (ζ^a_i−1)^(n−k),

with n<k entries zero. Write z=ζ−1. In a nonzero term of any t-minor, assign each column k to one row n≥k. Its valuation is at least Σn−Σk. This exponent equals the sum over b≥1 of the number of chosen rows n≥b minus the number of chosen columns k≥b. Each difference is nonnegative because of the assignment. There are at least max(t−b,0) rows above the threshold and at most R max(d−b,0) available columns. Therefore the minimum valuation is bounded below by

    L_t = Σ_(b≥1) max(0, t−b−R max(d−b,0)).

For t≤d, L_t=0. For t=d+q, select the first t rows, one of every order 0,…,d−1, then q extra columns, using orders from d−1 downward with capacity R−1 at each. The cumulative counts achieve the bound. Its increments for q=1,…,(R−1)d are q+floor((q−1)/(R−1)), hence the indicated ladder. It remains to show that the appropriate leading minor is a unit after extracting the z power.

## A finite-field flag argument picks a nonzero leading minor

In the leading matrix the mode coordinates are distinct points x_i=(ζ^a_i−1)/z mod z. The entries are binom(n,k) x_i^(n−k), so its transpose takes Hasse derivatives of a polynomial f of degree <t. All orders through t−1 are <p, so ordinary derivatives differ only by units and lose degree in the usual way. At x_0=0 take every order below d. For t≤d that alone gives unit pivots. For t=d+q write q=(R−1)m+s, 0≤s<R−1. At every other point take the m highest orders d−m,…,d−1. If s=0, f^(d−m) vanishes to order ≥m at each of the R points, including x_0, while its degree is at most Rm−1. It must vanish, and f then vanishes by its orders at x_0.

If s>0, the further order is k=d−1−m≥0. Take that order provisionally at *all* the other points. Now f^(k) vanishes to order ≥m+1 at all R points, with degree at most Rm+s<R(m+1). It vanishes, and so does f. The provisional overdetermined map is injective. Its initial d+(R−1)m conditions are already independent: in degrees <d+(R−1)m the s=0 proof applies. Hence exactly s of the additional evaluations can be selected to complete an independent square system at degree <t. This choice gives the same minimum exponent L_t, regardless of which points supplied those s orders.

## Extra raw slots

For the first Rd constant reads, the proof gives all determinantal divisors. Any later constant phase satisfies the same lower bounds, so adding it cannot enlarge the row lattice: same full-index determinant ideal implies equality of integral lattices. Any positive-degree raw slot vector is divisible by L, and v(L)≥p−1≥Rd−1, at least the largest Smith valuation just proved. It too belongs to the constant row lattice. The marked phases all exist because Rd≤p≤L.

The proof combines a Ferrers count of orders across the diagonal with an exact marked flag gluing test: the capacity count alone gives only a lower bound, and the finite-field zero-count picks the needed named overlap minor. This is a local recovery theorem, not an absolute-shtuka or global Skolem assertion.
