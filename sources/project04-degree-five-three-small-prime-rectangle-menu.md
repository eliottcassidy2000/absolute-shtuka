# Degree-five fixed-divisor menus at all three small primes 2, 3 and 5

The [weighted-rectangle calculation for primes 2 and 3](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2c81bfa2c1f7d5a94856bd8a10954b2e241a61aa/sources/project04-exact-mixed-prime-menu-weighted-rectangle-cover.md) has six independent 4×3 boards at common degree five. Add prime 5 at the **same** degree. If a joint small-prime support must contain at least L menu entries, its exact preset menu size is
```
30 · (3L + c_(L mod 4)),   (c_0,c_1,c_2,c_3)=(0,2,1,2).
```
Thus the three small primes need exactly 150 addresses by themselves. With two additional primes of degree cap five, each at least 1050, the exact menu has 1050 addresses, using the same independent CRT argument as the two-prime theorem. This is a fixed-divisor preset menu, not a global comparison.

## What prime 5 adds

On x mod 25 write x=a+5z with a,z in F_5. The first six binomial coordinates reduce to
```
binom(a,i), i=0,…,4,       and z.
```
Thus the normalized nonzero digit polynomial has form g(a)+c z, with g arbitrary. If c=0, the minimal supports are individual entire a-slices. If c is nonzero, the zeros form the graph of an arbitrary function of a, so the supports are all complements of such graphs. Any mixture of these digit patterns across the distinct primes is realized by coefficient CRT as in the source.

In each of the six boards, the first support type at 5 forces each of the five slices to carry a rectangle menu of floor L. This is the lower bound of five times the known 4×3 cost in each board. It is not enough merely to fill those independent rectangle floors: a graph-complement support can choose a different high digit to throw away in every slice.

## A color lift that attains the lower bound

In each board label its four rows with four different high digits z. Give every weighted cell the high digit of its row, independent of its column and of a. A 2×2 rectangle uses two rows. In slice a let their contributions be u_a and v_a. A graph can remove at most one high digit in that slice, hence the least retained weight across all graphs is exactly Σ_a min(u_a,v_a). We only need to make that number at least L in addition to the slice-wise rectangle floors.

- **L=1.** Use a five-cell optimum from the two-prime board: three rows each contain a different singleton column, and the fourth contains any two columns. In the first three slices cyclically rotate the three columns of this same board. If both tested rows are singleton rows, one rotation puts their two different columns exactly into the tested column pair. If one is the double row, it meets any column pair; some rotation also puts the other singleton there. Thus every rectangle has min(u_a,v_a)≥1 in at least one slice.
- **L=2.** In one special row keep only column c; in the three other rows keep the other two columns. This is a seven-cell optimum and every rectangle carries at least two. In the first three slices use each c once. For a rectangle using the special row, both row contributions are positive in the two slices with c inside its tested column pair. For a rectangle of ordinary rows, both contributions are positive in every slice. Thus the required sum is at least two.
- **L=3.** In each slice keep all but one cell, the eleven-cell optimum. Every rectangle carries at least three and both its rows contribute at least one in every slice.
- **L=0** needs nothing. To increase any floor by four, add weight one at every cell in every slice, using the same row colors. Each rectangle in each slice gains four, and its two row contributions both increase by two, so the graph-complement floor gains ten across the five slices. This sustains the bound for arbitrary L.

The unspecified fourth and fifth slices in the first two cases can repeat any slice of the same cost. The six boards can be optimized independently: each product of the two small-prime pair supports lives in a single named board, and the prime-5 support is independent of the board choice. Actual integer addresses with those labels follow by CRT, using distinct residues at any additional primes as required by the large-prime hypothesis.

## Named-overlap connection

The key is that the graph at 5 can erase **one color per slice**, not one rectangle row across the entire product. The [three-link degree reserve](https://github.com/eliottcassidy2000/math/blob/8cf0f2f4a08e202fcaee9f5c82072a99a2c7346c/research/erdos600-schlafli-three-link-row-degree-reserve-cuts.md) similarly prices a row contribution in its named membership class. The [common-wheel switch cube](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/common-wheel-switch-cubes-and-three-way-sieve-coupling.md) keeps joint constraints rather than multiplying marginal costs. And the [one-integral-frame theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0206f7c2f818e4493d2a6bebc53948d135f0de9f/sources/project04-one-integral-fiber-fixed-divisor-digit-density.md) supplies the distinction between an adaptive common frame and a universal preset menu. This proves the latter only for the stated degree and small-prime bank.
