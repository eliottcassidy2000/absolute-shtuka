# Quartic complementary Frobenius repairs descend to one rational module

This completes the linear-algebra reduction in the [quartic cross-ratio example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/95a2822d77f64f79ba84b654bcb7ce940e8a2f0a/notes/quartic-complementary-frobenius-median-cross-ratio.md). Scope: four labeled pairwise-complementary charts permuted by actual finite-field Frobenius at one prime. There is no cross-prime assertion.

Write K=F_(q^4), k=F_q and σ(x)=x^q. In the two-axis, diagonal, graph normal form the cross ratio is T, with T and T−I invertible, and the σ-semilinear b satisfies

    b T b⁻¹ = I−T,      b⁴ = [T(T−I)]⁻¹.

The descended medians are D⊕D with T(D)=D=b(D). Although this looks like a joint linear/semilinear invariant-subspace problem, its exact answer is the invariant-subspace lattice of **one k-linear operator** S₀.

## Remove the twist, keeping the named map

In odd characteristic take a nonzero λ∈F_(q²) with σ(λ)=−λ, and set S=λ(T−I/2). In characteristic two take λ∈F_(q²) with σ(λ)=1+λ, and set S=T−λI. In both cases b S b⁻¹=S. Moreover Q(S)=T(T−I), with

    Q(s)=s²/λ²−1/4          (odd characteristic),
    Q(s)=s²+s+λ²+λ          (characteristic two).

These polynomials have coefficients in k and are irreducible up to scalar, since the relevant λ is not in k. The minimal polynomial μ of S is also in k[s]: conjugation by b applies σ to its coefficients and fixes S, so uniqueness of the monic minimal polynomial gives the claim.

Let A₀=k[s]/μ and A_K=K⊗A₀=K[S]. The finite-algebra norm N: A_K^×→A₀^× is surjective. To see it, factor the semisimple quotient of A₀ into finite fields. Tensoring each with K gives a cyclically permuted product of finite fields. Choosing a unit in one component realizes an ordinary field norm after taking the product of all four conjugates, hence realizes every prescribed residue-field unit. Lift through the radical J: modulo J^(i+1), the norm of 1+x with x∈J^i A_K is 1+Tr(x). The trace on K/k is surjective and stays surjective on each tensored quotient J^i/J^(i+1). Correct every successive layer; nilpotence terminates the process. See [finite field norm and trace](https://www.math.ias.edu/~goresky/pdf/algebraic0.pdf#page=425) for the scalar input.

Choose c∈A_K^× with N(c)=Q(S), and set B=c b. Then B⁴=I. Finite Galois descent puts B into coefficient Frobenius form. In that basis S has entries in k; call the matrix S₀. A T-invariant K-subspace is exactly an S-invariant one, and c preserves every such subspace (both c and its inverse are polynomials in S). Consequently b-invariance there is equivalent to B-invariance. The promised lattice is therefore exactly the k[S₀]-submodule lattice of k^r. This handles nonsemisimple T and characteristic two as well as the diagonal examples. The k-similarity class of S₀ is independent of norm normalization: scalar extension recovers the fixed similarity class of S, and invariant factors of k-matrices do not change on scalar extension.

Conversely **every** k-matrix S₀ with Q(S₀) invertible occurs. Recover T from S using the relevant affine formula, choose c by the same norm argument, and put b=c⁻¹σ. The two displayed identities hold and give the desired ambient order-four Frobenius action and labeled quartet. The reconstructed marked operator is restricted only by excluding the irreducible quadratic Q (or its monic associate).

## Exact admissible repair ranks

Factor the invariant factors of S₀ into primary pieces. Let a_f be the sum of exponents of each irreducible f. The set of possible descended median ranks is exactly

    { 2 Σ_f (deg f) j_f : 0≤j_f≤a_f }.

Every invariant subspace splits into the primary summands by polynomial projectors. A submodule in an f-primary summand has dimension a multiple of deg f, and all lengths up to a_f occur by taking the successive powers of f in each cyclic primary block. This proves both inclusions. The actual repair counts refine this by the submodule lattice of each primary type; merely knowing the allowed ranks is weaker than knowing the whole fiber.

For every q and r≥3 there are quartets with **only** endpoint medians, by taking S₀ irreducible of degree r, and quartets with the **entire** Grassmannian as median fiber, by taking S₀ scalar. All such quartets have exactly the same nonempty subset meet/join rank ledger and the same repair price. In rank two over F₂ there is a small exact exception: the unique irreducible quadratic is Q and is forbidden. The only possible numbers of middle-rank medians are **1,2,3**, from a Jordan block, two distinct base eigenvalues, and a scalar respectively. For q≥3 an irreducible quadratic other than Q restores the zero-middle case.

Archive draws: the [centered Collatz marked splice](https://github.com/eliottcassidy2000/math/commit/5e1b51ce90a2c42fd4872a4cf048689d5b2f26ad) motivates changing to a center around which the two transport rules agree; [ramified Frobenius cluster precision](https://github.com/eliottcassidy2000/math/commit/7b8787b0eae60110eb4879d02ce655249e1165bd) suggests retaining the nilpotent layers in norm lifting instead of proving just the reduced case; the [integral dyadic clock](https://github.com/eliottcassidy2000/math/commit/eed957ff3c94dde33acc5c89646b84591598d1fc) suggests distinguishing an orbit period from the operator whose invariant subspaces decide gluing.
