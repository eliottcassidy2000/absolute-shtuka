# Translation-invariant box sharing in characteristics 2, 3 and 5

The [square-torus mark-sharing model](https://github.com/eliottcassidy2000/math/commit/79c15b7f0b8bc7b5940cac8ef0fbdc2b5de89ce8) extends to every translate of the Boolean box {0,1}^d at cap one. For full translation symmetry on the coordinate torus (F_2)^a × (F_3)^b × (F_5)^c, the exact number of retained classes is
```
2^a 3^b 5^ceil(c/2).
```
Here translation may permute classes. This is a finite coefficient-sharing model, not a statement about coloring the continuous plane.

A translation-invariant partition is the coset partition by a subgroup H: the class of zero is a subgroup and translation carries it to each class. The box is injective into the quotient iff H contains no nonzero vector with coordinates in {-1,0,1}. Splitting a subgroup into its coprime primary parts reduces the criterion to each prime separately. In characteristics two and three the difference box is the whole space, so the subgroup there must be zero.

In characteristic five write the quotient as r independent linear forms (rows of A) on F_5^c. The difference set {-1,0,1} is exactly the set of squares in F_5. If c>2r, apply Chevalley–Warning to the r quadratic equations A(y_1^2,...,y_c^2)=0. Their common zero count is divisible by five and they already have the zero vector, so there is a nonzero y, whose coordinatewise square is a forbidden nonzero kernel vector. For completeness the counting argument sums the product of 1 minus each equation to the fourth power; total degree <4c makes every monomial's sum over F_5^c vanish. Thus r>=ceil(c/2).

For sufficiency, pair coordinates and encode each pair by x+2y in one F_5 slot, leaving an unpaired coordinate directly. Restricted to the two-bit box a pair gives four distinct values 0,1,2,3; hence the whole box is injective. This attains the rank bound and its cosets give the required partition.

More generally at odd p the same argument with powers (p-1)/2 gives a lower bound r>=ceil(2c/(p-1)), and base-two groups of floor(log_2 p) coordinates give a uniform upper bound; they need not coincide. The characteristic-five coincidence is structural: squaring is exactly the difference alphabet, and one quotient coordinate holds exactly one full pair in this optimal construction.