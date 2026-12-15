# Radical face weights give the maximal scalar Frobenius order

The [three-node atlas test](https://github.com/eliottcassidy2000/abstract-structures/blob/main/translations/absolute-shtuka/scalar-three-node-frobenius-gluing-test.md) distinguishes a single endomorphism from a family of compatible local maps. The [commuting face-order construction](https://github.com/eliottcassidy2000/math/blob/6f44e94172e436d2b1dfec45404438d9cf50f1a8/research/project-zeros-scalar-commuting-frobenius-face-orders.md) produces such a family using weighted vertex generators. Its full integral saturation for those same rational maps has a closed form: **each prime is charged once per face, even if several vertices carry it**.

Let X be a finite set with commuting idempotent maps rho_p:X→X indexed by primes, all but finitely many the identity. On Q^X fix the commuting pullbacks psi_p(f)=f∘rho_p. Then the largest integral order on which these are genuine Frobenius lifts is
```
R = { f in Z^X : f(x) ≡ f(rho_p x) mod p for every x and p }.
```
Necessity: any integral order is contained in Z^X, and psi_p(f)≡f^p mod p implies the displayed condition coordinatewise. Sufficiency: the condition defines a finite-index subring, stable under all pullbacks by commutation. For f∈R, the vector g=(f^p−psi_p f)/p is integral. For q≠p, its congruence mod q follows by reducing the numerator at x and rho_q x and using that p is invertible. For q=p, idempotence gives
```
p(g(x)−g(rho_p x)) = f(x)^p−f(rho_p x)^p ≡ 0 mod p².
```
The last implication is the binomial expansion when the two inputs are congruent mod p. Hence g∈R and these are lifts modulo pR, not merely modulo p in ambient coordinates. This gives a lambda structure by Wilkerson’s criterion as used in [Borger–de Smit](https://arxiv.org/abs/0801.2352). Mod p the independent congruences identify each point with the unique fixed point of its rho_p fiber; the p-part of the index of R in Z^X is p^(|X|−|rho_p(X)|).

For a simplicial face set K let rho_p(T) delete the vertices whose positive weights d_i are divisible by p. Write e_F(T)=1 if F⊆T and 0 otherwise. The functions e_F are an integral basis by Boolean Möbius inversion on faces. For each p the pullback fixes e_F if F has no p-vertex and kills e_F otherwise. Thus the unique maximal order has integral basis
```
rad(product of d_i over i in F) · e_F,   F a face.
```
The original weighted-generator order instead has basis (product of d_i over i in F)·e_F. Their quotient as additive groups is the direct sum over faces of cyclic groups of order product/radical. Saturation leaves every singleton unchanged if the weights are squarefree, but can still enlarge an interaction coordinate. For the full edge with weights (2,2), it adds the vector 2 e_edge to the lattice generated along the interaction line by 4 e_edge, exactly one index-two repair. Every vertex restriction misses that repair. For (2,3), the edge has product=radical=6, so adding the edge supplies an interaction coordinate but does not require saturation. Restriction to a subcomplex simply drops the excluded incidence basis elements, so this maximal order construction is compatible with all face deletions.

This is a coherence and optimality statement about the finite split scalar model with specified rational Frobenius maps. It does not construct a projective integral model for the Lean endpoint and does not reconstruct an absolute shtuka.
