# Two orientations of a named pair have different tame weighted costs

For F_8²→F_2², require a set retraction invariant under simultaneous squaring, and give the inputs x,y weights u≤v. Read only the two indicators of any two named target fibers. The sharp maximum weighted degree is
```
same x-coordinate of the named labels: max(7u, u+4v)
different x-coordinates:              min(7v, 4u+4v).
```
Thus the unweighted two-fiber degree seven splits into two different weighted laws. Both diagonal pairs and pairs differing only in x have the second degree. Reading three or four named fibers still costs 4u+4v: three indicators determine the fourth. This extends the [unweighted named-fiber staircase](https://github.com/eliottcassidy2000/abstract-structures/blob/2295cc91317ca22526c3c66f060147fe324c6e62/abstract-concepts/witt-tame-f8-named-fiber-staircase.md) and [full-register weighted rigidity](https://github.com/eliottcassidy2000/absolute-shtuka/blob/39220fa93e2c0e3672d1df472672bafb577595ad/research/euclid-project11-tame-f8-weighted-two-lane-rigidity.md).

## Upper and lower bounds

Affine translations by binary pins preserve the weights and the clock, so compare pin 00 to 01, 10 or 11. Let [i,j] denote the Boolean orbit sum of x^i y^j under simultaneous exponent doubling (modulo seven for positive exponents, with zero separate). For 00 and 01, a pair of disjoint pinned indicators is
```
[0,0]+[0,1]+[1,0]+[1,4]       and
[0,1]+[1,4]+[3,0]+[7,0].
```
The largest weighted cost is max(7u,u+4v,4u+2v)=max(7u,u+4v). The unweighted two-fiber lower bound gives 7u, and the single-fiber lower bound gives u+4v. For the other two orientations, an unweighted degree-seven witness costs at most 7v, and two separate traces give the full register at 4u+4v.

For the remaining lower bound normalize u=1 and put t=v/u. The candidate cutoff is below min(7t,4+4t). At t≤4/3, any orbit of cost strictly less than 7t also has cost strictly less than 28/3 at t=4/3, since each y exponent is at most seven. At t≥4/3, inspection of the 24 exponent orbits gives the same containing stratum: every orbit excluded at t=4/3 has a term with y exponent at least four whose cost is already at least 4+4t there, and its slope keeps it excluded. The admitted orbit representatives at the joining cutoff are
```
(0,0), (0,1), (0,3), (1,0), (1,2),
(1,4), (1,6), (3,0), (3,4), (7,0).
```
In their binary span there are exactly 64 candidates at each pin and the counts of disjoint pairs 00/01, 00/10, 00/11 are respectively **40,0,0**. This supplies the single finite exclusion needed for every weight ratio. A disjoint pair always extends to an invariant retraction by filling the remaining source orbits with unmeasured labels, respecting the remaining two fixed pins.

## Replay

Use F_8=F_2[z]/(z³+z+1). For each of the ten representatives make a 64-bit mask by evaluating its orbit sum at the points with index 8x+y in the polynomial basis. XOR all 2^10 subsets of masks. Keep those whose intersections with positions 0,1,8,9 are singletons, separately by pin. For each ordered pair of pin buckets, count mask pairs with bitwise AND zero. This uses only a ten-dimensional Boolean span; the actual field-valued probes and any integral descent are different problems.
