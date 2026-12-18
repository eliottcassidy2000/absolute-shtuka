# Exact future-top-read quotient of an unordered Witt collision

The [full symmetric jet register](https://github.com/eliottcassidy2000/abstract-structures/blob/86ee42b5b6635ef23469542db452f319d210a85a/abstract-concepts/witt-truncated-symmetric-jet-minimal-read-generators.md) retains every invariant coefficient of n colliding shifts x_i with x_i^q=0. Here the question is different: identify two records when *no future invariant product* can distinguish them at the full top coefficient. The answer is a tensor product of smaller registers, indexed by the base-p digits of n. The integral version prices exactly how many additional p-adic digits recover each direction.

## Product and all future tests

Let A=(K[x_1,...,x_n]/(x_i^q))^{S_n}, and let τ read x_1^(q−1)···x_n^(q−1). The algebra is invariant under arbitrary permutations, so it has the orbit-sum basis M_c indexed by histograms c=(c_0,...,c_(q−1)) with sum n. Two reads are equivalent if τ((a−b)u)=0 for every u∈A. This is the same contextual definition as the [Gilbreath two-boundary quotient](https://github.com/eliottcassidy2000/abstract-structures/blob/4711ecc2e86b7aea72175cb79994c236810ce8a4/abstract-concepts/gilbreath-arbitrary-strip-exact-two-boundary-observability.md), but with multiplicative rather than append contexts. Their difference ideal is the radical of the product pairing:

    τ(M_c M_d) = n! / product_j c_j!    if d is the reversed histogram of c,
                  0                    otherwise.

Each ordering of c has exactly one coordinatewise complementary ordering. In characteristic p the surviving directions are therefore precisely the histograms adding to n *without base-p carries*.

Write n=Σ n_a p^a. Partition the labelled variables into n_a blocks of size p^a. On each block choose any transitive p-group (a cyclic group suffices); take their product P. For a P-invariant polynomial, keep only monomials fixed by P. This rule is multiplicative: for each target fixed monomial, contributing pairs of monomials not individually fixed come in P-orbits of size divisible by p. They cancel, and the fixed pairs give exactly the product of the retained monomials. The retained monomials are polynomials in u_B=∏_(i in B)x_i, with u_B^q=0.

On a symmetric orbit sum, the exponent multiplicities delivered by blocks of size p^a must be exactly the a-th digits of c, since there are fewer than p blocks of each size. Thus any no-carry orbit sum maps to the corresponding tensor of symmetric orbit sums on n_a block variables; all other sums vanish. This proves a surjective algebra map with exactly the contextual radical as kernel:

    A / rad(τ) ≅ tensor_a (K[u_1,...,u_(n_a)]/(u_i^q))^(S_(n_a)).

The dimension is ∏_a binom(n_a+q−1,q−1). The map commutes with coordinatewise p-power substitution, because surviving monomials remain distinct until killed by truncation, and a nonconstant exponent word does not become constant within a block merely by multiplying all exponents by p.

The elementary read E_j maps to the product of the block reads E_(j_a) if every digit j_a≤n_a, and to zero otherwise. Thus a minimal named generator bank has orders i p^a with 1≤i≤min(n_a,q−1). Indeed n_a<p, so the [unrestricted symmetric generator rule](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b02326f9b0d076621e50507314b57fa2dc1bf01d/sources/witt-collision-symmetric-jets-exact-generators.md) gives exactly these generators in each component, and indecomposables add under tensor. No claim is made that this smaller bank recovers the whole unordered polynomial; it retains just what can reach the common marked top under any later invariant product.

## Integral precision ladder

The same orbit sums form a free basis over the p-adic integers. The pairing matrix is anti-permutation diagonal with entries n!/∏c_j!, so its Smith valuations, with multiplicity, are exactly

    v(c) = v_p(n!) − Σ_j v_p(c_j!).

Equivalently, v(c) counts base-p carries with multiplicity by the digit-sum formula. If the terminal answers are read mod p^k, the contextual state as an additive group is ⊕_c Z/p^(max(k−v(c),0)). This follows by testing against the single complementary orbit sum for each c. One additional p-adic digit beyond v(c) is both necessary and sufficient to see that direction. This is an explicit symmetric instance of the [marked Smith precision schedule](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2bbd0a1e6500bbe09d7e22e036a70fb32a9cdd00/sources/witt-precision-schedule-minimum-smith-obstructions.md); there is no free choice of representatives between orders.

Example: seven binary slopes with fourth-power truncation give binom(10,3)=120 full invariant directions. Their Smith valuations have multiplicities 64 at 0, 32 at 1, and 24 at 2, by enumerating the four exponent counts summing to seven. Mod 2 the contextual quotient is a three-variable fourth-power box, with just the marked orders 1,2,4. The earlier full read bank instead needs 1,2,3,4,6. Mod 4 another 32 directions become visible and mod 8 the remaining 24 do. The 64 is a product of three four-state block registers; it does not by itself identify those states with the 64 tournament tilings.

This calculation uses the same coefficient-of-product mechanism as the [original Witt substitution](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M36453.lean#L69-L78) only at the level of finite probe algebras. It does not assert that the arithmetic witness sees solely invariant contexts or admits this quotient.
