# Ordinary-diagonal symmetry on the square torus, including composite orders

Use the [square King torus coefficient-sharing model](https://github.com/eliottcassidy2000/math/commit/79c15b7f0b8bc7b5940cac8ef0fbdc2b5de89ce8) on Z_n², n>=3: all translates of the 2x2 square are tags, with cap one. Require the color partition to be preserved by translation (1,1), which may permute its classes. The other ordinary diagonal has the same answer by reflection. This treats composite orders in the direction singled out by [the prime oblique comparison](https://github.com/eliottcassidy2000/math/commit/38ab2ca11af1459eb2fef38793336eab6e2cf4c6).

The exact cost is:
- **4** if n is even.
- **9** if n=3.
- The **least prime factor of n** if n is odd and 3 does not divide n.
- **5** if n is odd and 15 divides n.
- **6** if n>3 is odd, 3 divides n and 5 does not.

## Diagonal phase graph

Write a point as (x,x+z). Diagonal translation is x -> x+1 at fixed z. The color permutation it induces has cycles of lengths dividing n, and each z-row uses one such orbit. Length 1 is forbidden because the base diagonal is a king edge. Inside a common color orbit of size d, write its phase at row z as a_z. The two constraints between rows are:
```
a_(z+1)−a_z is not 0 or 1 mod d;
a_(z+2)−a_z is not 1 mod d.
```
Indeed the original steps (0,1),(-1,0) have row displacement 1, and (-1,1) displacement 2; edges of negative displacement reverse them. Different color orbits impose neither constraint. At n=3 some row displacements coincide only after reduction, but both constraints still apply.

For any divisor d>=4, one orbit works using a_z=2z mod d; neither 2 nor 4 hits its forbidden values. If n is even, the two coordinate parities also give a four-class partition with diagonal action, and the unit square demands four. At n=3 the whole king graph is K9. If n is odd with least prime factor p>=5, one p-orbit works and no smaller orbit length is allowed.

When n is odd and divisible by 3, no single 3-orbit can work: each neighboring step would have to be 2 mod 3, hence the distance-two step would be the forbidden 1. Then five classes are optimal when 5 divides n, by the one-orbit construction. Otherwise any solution with fewer than six classes uses only one 3-orbit or a single divisor of 4 or 5, impossible.

For the six-class upper bound at n>=9, use two 3-orbits A and B. Give rows z=0,1,3,5,...,n−2 orbit A and the remaining rows 2,4,...,n−1 orbit B. Orbit B uses constant phase. In the forward cyclic list of A rows, give the first three jumps a phase increment of 2 mod 3 and all other jumps increment zero. The phases close: total increment is 6. The sole adjacent A pair is rows 0,1 and has the required step 2. Every pair of equal-orbit rows at distance two is an adjacent jump in its orbit list with phase increment 0 or 2, hence safe. This attains six.

Examples: order 9 costs 6 under the ordinary diagonal, order 15 costs 5, and order 19 costs 19. The effect is not simply the symmetry order; it is the orbit-length divisibility combined with the length-two phase constraint. These are finite selector-coefficient colorings, not a global Project 11 envelope.
