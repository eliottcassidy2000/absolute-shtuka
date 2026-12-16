# Separate the torsion and nontorsion costs of a zero-height Mordell shift

The [binary-polynomial shift](https://github.com/eliottcassidy2000/absolute-shtuka/blob/aa6cf6ea874c4bfe94fe843db79e5b0bc39660f9/sources/mordell-littlewood-offord-zero-height-polynomial-shift.md) pays a quadratic degree budget in the total number of forbidden evaluations at nonzero finite branch values. One monomial handles *all nontorsion values* at linear degree cost. The quadratic part is only needed for the roots of unity in that proof strategy.

Fix the constant coefficient c to handle the branch at zero as in the original shift. Deduplicate the forbidden pairs (b,r), where b is a nonzero branch value and r is a shift value that loses a pole. Let U count pairs with b not a root of unity, and V count pairs with b a root of unity, all evaluated over a fixed algebraic closure. Write
```
ell(t) = c + sum_{i=1}^m eps_i t^i + t^J,
eps_i in {0,1},   J in {m+1,...,m+L}.
```
Its nonconstant coefficients have height zero, and the reserved block for J prevents any coefficient from becoming 2.

For a nontorsion b, fix every low-block bit. The powers b^j are distinct, so a forbidden r rules out at most one of the L choices of J. For a torsion b, fix J. The low-block coefficients satisfy the same antichain estimate as in the binary shift, since every b^i is nonzero. Thus the expected number of hits is at most
```
U/L + V * binom(m,floor(m/2))/2^m.
```
Any choice of budgets making this less than one works. In particular m=4V², L=2U when both counts are positive, produces max degree at most 4V²+2U. If V=0 take m=0 and L=U+1; a deterministic scan of the monomials t,...,t^(U+1) then finds a shift. If U=0 omit the monomial and use m=V². Compare this bound with the prior all-binary bound (U+V)²; choose the cheaper. Every shift is regular at finite places in the curve variable, so safe evaluations preserve the full denominator degree in the norm argument. The only arithmetic-height cost is h(c).

The split is exact at the level of the evaluation mechanism, not a claim that 4V² is necessary. Charts with no torsion branch values improve from quadratic to linear without invoking any distribution or genericity conjecture. For example, take a nonzero b of infinite multiplicative order and forbid the values c+b¹,...,c+b^U there. This can eliminate all first U monomials, showing sharpness of the U+1 bound for that family of trials. A root of unity can instead defeat an arbitrarily long monomial bank if all powers at that value are forbidden. That is why the independent low bits are retained precisely on the branch where the monomial test ceases to help.

This is an algebraic refinement at the source norm interface, not a Lean rebuild, an improvement of the absorbed final global constant, or a construction of an absolute shtuka.
