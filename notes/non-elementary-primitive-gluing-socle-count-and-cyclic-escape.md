# Every new prime divisibility lives in the socle

The [projective veto budget](projective-primitive-blocking-banks-and-spanning-budget.md) was for an elementary local type. Allowing non-elementary types genuinely changes the possible repairs. The general primitive-frame gluing separates into a projective test on the socle and an exact count of lifts above it.

Fix a prime p, put a=v_p(Δ), and view the primary comparison module as E=(Z/p^a)^r. The primitive named vectors mark order-p projective points in E[p], with all already nonprimitive vectors rejected beforehand. Let H≤E have order p^a and Smith type λ=(λ₁,…,λₜ), with all λ_j≥1 and sum a. The primitive veto depends **only** on S=H[p], a t-dimensional subspace of E[p]: all newly permitted divisions by p have order p, hence are in S. Thus for a fixed type, the sharp obstruction is the projective blocking budget for t-spaces, regardless of the other Smith digits.

## Exact lift multiplicity above each permissible socle

Every t-space S has exactly
```
p^[r(a−t)] · |GL_t(F_p)| / |Aut(G_λ)|
```
lifts of this type, where G_λ=⊕_j Z/p^(λ_j). To prove it, count injective homomorphisms from G_λ into E that send its socle onto the named S. The elements p^(λ_j−1)e_j form its specified socle basis; assign them an arbitrary ordered basis of S. Each such vector has p^[r(λ_j−1)] preimages for the generator e_j inside E[p^(λ_j)], independently across j. The resulting homomorphism is injective because any nonzero kernel in a finite p-group contains an element of order p, and socle injectivity was imposed. Divide by automorphisms of the source group. The count uses the marked S, not a subgroup up to abstract isomorphism.

In particular a cyclic type has one projective direction, with p^[(r−1)(a−1)] lifts per direction. If the local exponent is bounded by p^b, the smallest possible socle dimension is ceil(a/b), provided that many directions fit the ambient rank. A subgroup of any permissible type of larger socle contains a subspace of that smallest dimension. Therefore blocking **all** exponent-≤p^b types is exactly blocking every subspace of dimension ceil(a/b). The converse follows by taking any unblocked subspace of that dimension and realizing it with cyclic-factor lengths summing to a, each at most b. If ceil(a/b)>r no such type exists in the first place.

## Letting the exponent vary gives a sharp CRT conclusion

With unrestricted type at a prime, an allowed lift exists iff at least one projective direction is unmarked: choose it as the socle of a cyclic subgroup. Hence over all bad primes, a primitive ambient frame exists iff **each** prime leaves at least one direction. When it exists, one may choose the full comparison quotient cyclic of order Δ by combining the cyclic primary subgroups. Its exact number of integral equivalence classes with cyclic quotient is
```
product over p^a exactly dividing Δ of
  p^[(r−1)(a−1)] · ((p^r−1)/(p−1) − # distinct marked directions at p).
```
These choices are paired with the original marked L; they do not use independent coordinates at different primes. This is an existence and counting test before the dual-basis height check. A height cap can distinguish different lifts with the same socle.

For the rank-four Fano example over p=2 with Δ=4, the eight-point spanning bank kills every elementary order-four repair. But it leaves seven unmarked lines, and there are eight cyclic lifts on each. There are therefore exactly **56** primitive repairs once the local type is free. The Fano core is a real obstruction on the elementary rung, not a veto on all integral gluing.

This is the same structural distinction as in the primary-operator repair counts: a rank determines a first visible layer, the Smith type sets the lift multiplicity, and the marked location decides whether a specific lift is even eligible.
