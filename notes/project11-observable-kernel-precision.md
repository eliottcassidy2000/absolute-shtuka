# Observable precision of a marked equalizer

This extends the [common kernel lift](https://github.com/eliottcassidy2000/math/blob/023e390d27c9fcdcf0ac384ed78ae1420624ad30/research/project11-post-factor-short-common-kernel-lift.md) to maps whose ranks drop modulo some selected primes, provided the goal is only a specified output of the equalizer.

Let A:M→N and B:M→V be integral maps of finite free modules. Put K=ker A. To test the part of B that has no rational kernel counterpart, take V'=V/sat(B(K)) and denote the quotient map of B by C. Equivalently one can start with any named observation C with C(K)=0, e.g. a scalar evaluation already shown to vanish on the rational kernel. This quotient is free; do not silently take it when the torsion of the output itself is part of the target.

Fix p. In Smith coordinates for A over Z_p, let t_i be its finite Smith exponents. For each corresponding domain basis vector e_i let b_i=v_p(Ce_i), the minimum entry valuation, with v_p(0)=infinity. Then the least uniform extra precision required to guarantee

    Ax ≡ 0 mod p^(h+δ)  ⇒  Cx ≡ 0 mod p^h  for every h≥1

is exactly δ=max(0,max_i(t_i−b_i)). Indeed a solution has coefficient at e_i divisible by p^max(0,h+δ−t_i), so each summand of Cx vanishes. For sharpness isolate a coordinate attaining the maximum, taking h larger than all t_i. A p-adic test vector can be replaced by an integral vector with the same residue to the requisite precision. Components on the rational kernel have zero observed output by construction.

The basis-free statement: let S=A(M), with saturation S^sat in N. There is a unique rational map R on S⊗Q satisfying C=RA. The extra precision is the least δ≥0 such that p^δR maps (S^sat)⊗Z_p into V'⊗Z_p. Writing R in integral bases of S^sat and V', the least common denominator d satisfies v_p(d)=δ_p. In particular d divides the largest invariant factor of S^sat/S, which in turn divides its order and thus divides any nonzero maximal minor of A. Hence a single archimedean budget bounds the total visible loss Σ_p δ_p log p; it is the exponent budget, not the length budget. Signed relations can still require more information if C is enlarged to include them.

Example: A=diag(p²,p^t), t>2, C=(1,p^t). The full kernel lift is obstructed and the largest Smith exponent is t, yet the observed output needs exactly two extra digits. With C=(p²,p^t), it needs none despite the same rank jump. The integer analogue simultaneously handles arbitrarily many primes.

At the [Project 11 null-filtration interface](https://github.com/Deicyde/alpoge-dec14/blob/main/Arithmetic/project-11/src/P/M56484.lean#L78-L101), A is the proposed block equalizer, and C should be the lowered, marked observation or its particular evaluation, not an arbitrary forgetful map. The useful next certificate is an actual integral presentation and a denominator bound for this specific C; uniform constant rank is sufficient but no longer necessary for the observation. Neither the existence of that presentation nor the uniform sampled-rule supply is proved here.
