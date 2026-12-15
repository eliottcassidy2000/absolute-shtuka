# Algebraic local forms force the optimal joint height exponent

A shared quadratic or cubic norm can give a uniform constant in a real height bound. The weaker exponent does **not** need a shared norm, or even a common minimal polynomial. This is a control for the integral diagonal in the reconstruction project; it gives no arithmetic estimate for transcendental unit-logarithm slopes.

## Theorem

Fix r≥2, a finite nonempty set S of primes, and at each p∈S a form
```
L_p(x) = x_1 + c_{p,2} x_2 + ... + c_{p,r} x_r,
```
where the coefficients lie in Z_p and are algebraic over Q. Assume 1,c_{p,2},...,c_{p,r} are linearly independent over Q **at each p**. For arbitrary nonnegative and uneven depths t_p, define
```
D = ∏ p^(t_p),     Λ = {x∈Z^r : L_p(x)∈p^(t_p) Z_p for every p∈S}.
```
Then, uniformly as D→∞ over the whole depth grid, the Euclidean shortest nonzero length is D^(1/r+o(1)), and the largest, over all joint residue classes, of their minimum integer representative heights is D^(1/r+o(1)). Equivalently for each ε>0 the systole is ≫ D^(1/r−ε) and the maximum representative height is ≪ D^(1/r+ε). Constants may depend on ε, the forms and S; the theorem does not make the small constant or the onset effective.

## The product estimate

Write H(x)=max(1,|x_1|,...,|x_r|). For every δ>0 the [p-adic Subspace Theorem of Schlickewei](https://www.sciencedirect.com/science/article/pii/0022314X77900737), in the square system of independent forms at each place, gives
```
∏ |L_p(x)|_p ≫ H(x)^(-r-δ)                  (primitive x∈Z^r).
```
Here is why its exceptional subspaces can be eliminated, an important point in ranks beyond two. On any nonzero rational subspace U of dimension s, use a lattice basis of U∩Z^r to parameterize by y∈Z^s. The lattice is saturated, so primitive points have primitive coordinates. Restriction of each L_p is nonzero, by the assumed rational linear independence of its coefficients. Complete that restriction to a basis of s forms at p using s−1 coordinate forms in y. Their values have p-adic absolute value at most one. At infinity use all s coordinate forms; the product of their absolute values is at most O_U(H(x)^s). If the claimed bound fails with product less than H(x)^(-r-δ), the product of all forms is at most O_U(H(x)^(-δ)). For s≥2, the theorem puts such primitive points in a finite union of proper rational subspaces of U, using comparability of the two ordinary heights. Iterate. At s=1 there are only two primitive vectors on each rational line. Thus there are only finitely many exceptional primitive x, and all L_p(x) are nonzero, so they can be absorbed in the constant. The exponent δ is unchanged throughout.

For a nonzero vector x=g y∈Λ with y primitive and g>0, put t'_p=max(t_p−v_p(g),0). The product estimate for y gives ∏p^t'_p ≪ H(y)^(r+δ); meanwhile D≤g∏p^t'_p. Hence D≪H(x)^(r+δ). This step matters: shortest vectors need not be primitive in the ambient integer lattice.

## From the product estimate to a real bound

The coefficient 1 of x_1 and CRT give [Z^r:Λ]=D, including when some t_p stay fixed or zero. The product estimate gives λ_1≳D^(1/(r+δ)). Minkowski's second theorem yields λ_r≲D/λ_1^(r−1). Choose r independent lattice vectors of length at most λ_r; their parallelepiped, even if they span a sublattice, shows that the covering radius is at most (r/2)λ_r. Therefore every residue class has an integer representative of height ≪D^((1+δ)/(r+δ)). Counting the integer points in a real box gives the opposite ≳D^(1/r) bound for the worst class, and Minkowski gives λ_1≪D^(1/r). Taking δ arbitrarily small proves both exponents.

## Two sanity checks and scope

* In rank two take √13∈Z_3 and √6∈Z_5, each with the simple root 1 in the residue field. They have different minimal polynomials. The theorem gives uniform exponent 1/2 in the joint index for every uneven refinement; no shared rational quadratic annihilates both slopes.
* Independence cannot just be dropped. If all marked forms vanish on the same nonzero rational line, that line contributes a fixed nonzero vector to every kernel, so the claimed systole fails. For a single rational slope in rank two, the kernel contains that fixed direction and the maximum lift height is of linear order in the index.

The [common quadratic norm control](one-quadratic-norm-for-uneven-prime-jets.md) is stronger when it applies: it gives a uniform square-root constant in rank two and retains one algebraic object across the primes. The result here gives only the height **exponent** and does not construct cross-place Frobenius transports or compare the released proofs' measured lattices with ordinary integral ones.
