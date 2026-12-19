# Several coordinate flips: exact denominators and a fixed-padding obstruction

[Neményi's one-flip calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/055f04dcd364fe5e8fb39433ee6f3650723f6de1/research/boolean-staircase-translation-split-exact-denominator-and-padding.md) gives denominator two and an exact cost in fixed auxiliary axes. Keeping multiple independent coordinate flips is different: the denominator can be much larger, and no number of *fixed* auxiliary axes can work for most degree cuts.

## Full translation group on m bits

Let V be integer-valued functions on the cube and W_e the polynomial degree-at-most-e lattice. A rational projector respecting every translation is unique: the 2^m Walsh characters are distinct one-dimensional rational eigenspaces, and W_e spans precisely those with character weight at most e. At distance h its matrix entry is 2^(−m) times
```
S(h) = Σ_(i=0)^e [z^i](1+z)^(m−h)(1−z)^h.
```
Expand the last factor as a power of (1+z) times (1−2z/(1+z))^h. This gives the integer binomial-basis coefficients
```
S(h) = Σ_(j=0)^e binom(h,j) D_j,
D_j = (−2)^j Σ_(i=0)^(e−j) binom(m−j,i).
```
The gcd of S(h) over h=0,...,m equals the gcd of the D_j, because the binomial change of basis restricted to h,j≤e is integral unit triangular. The exact common denominator is therefore
```
2^(m − min(m, min_(0≤j≤e) v₂(D_j))).
```
For e<0 or e≥m the zero or identity projection has denominator one. At e=m−1 the denominator is 2^m since every omitted nontrivial-distance entry is one Walsh term divided by 2^m. At e=1<m the denominator is 2^m/gcd(2,m+1), showing that the degree alone does not price translation symmetry.

## A coordinate subgroup on r bits

If m of the r coordinates may flip independently, change to the integral monomial coefficient chart on the other r−m bits. This splits the ambient representation into copies of the m-bit regular module, one for each monomial S in the untouched bits. The retained subspace in that copy is W_(d−|S|). Taking each block's unique full-translation projector gives an upper bound equal to the lcm of the displayed denominators. It is exact: compress any equivariant projector to that block using the natural inclusion and projection, which are integral, and the compression is an equivariant projector onto the required block. In particular, whenever d≥m−1 and d<r, there exists a block with e=m−1, so the cost is exactly **2^m**. The three-bit quadratic staircase costs 2, 4, or 8 in denominator as one, two, or three independent bit flips are required.

## No fixed-axis solution for m≥2 and 1≤d<r

Reduce mod 2. Let G=(C₂)^m and R=F₂[G]. The old ambient module is a direct sum of regular modules R, and every added fixed axis is a copy of the trivial module. Both are indecomposable: R is local (its augmentation ideal is nilpotent), and the trivial module has dimension one.

Choose a block e=d−|S| in [1,m−1], which exists by taking e=min(d,m−1). In that block W_e/2 is a proper nontrivial submodule of the regular cube. Its invariant subspace has dimension one: it contains the constants, and the ambient regular module has only one invariant direction. Every nonzero summand of a module over R has a nonzero invariant vector, since applying the nilpotent augmentation ideal until its last nonzero power gives a nonzero vector annihilated by that ideal. Consequently W_e/2 is indecomposable, and its dimension is strictly between 1 and 2^m. It is neither trivial nor regular. By uniqueness of indecomposable direct summands for finite-dimensional modules (Krull–Schmidt), it cannot be a summand of any combination of old regular blocks and fixed axes.

Any integral equivariant graph enlargement of the given W_d followed by a split would make W_d/2, hence this block, just such a direct summand. That contradiction proves fixed padding is impossible. This does not exclude auxiliary axes with a **nontrivial** action of G; the auxiliary representation must remember more than fixed scalar reads.
