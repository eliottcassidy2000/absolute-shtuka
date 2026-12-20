# Sharp full-target packing at every common Witt depth

Let q=p^f, Q=q^e, and let m Witt lanes have the same depth d and standard weights 1,p,...,p^(d−1). Write m=ae+b, 0≤b<e, and put D=a(Q−1)+Q−Q/q^b. The sharp strict source cutoff for an **additive point retraction** to W_d(F_q)^m, when the entire finite target function space is requested, is

    1 + D (1+p+...+p^(d−1)).

This extends the [sharp depth-one packing](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b6f53c069b3618044dbf0411e760f0acac08c68d/research/shannon-project11-witt-packed-depth-one-point-cutoff.md). At depth greater than one the lower bound here uses additivity (more generally it needs uniformly sized digit fibers in the kernel). No Frobenius equivariance or integral descent is asserted.

## Lower bound: read the kernel one digit at a time

An additive retraction commutes with multiplication by p, so it induces retractions on all digit truncations (the discarded upper coordinates are exactly the corresponding p-power subgroup). Each digit layer of the target maps identically, so at any fixed lower tuple in the kernel's projection, the available top digits form a coset of a kernel of cardinal Q^m/q^m. The kernel indicator is a target function. Regard its reduced pullback polynomial as a polynomial in the m top coordinates with coefficient functions on the lower digits. At any lower tuple in the projection, nonzero top support has size Q^m/q^m, so the depth-one support bound forces a top monomial of ordinary degree at least D. A coefficient of such a monomial is nonzero and is supported on the projected kernel. Repeat: at a lower tuple where this coefficient is nonzero, its support in the next block of m coordinates is at most Q^m/q^m, even if some points of that fiber vanished. The same argument forces another degree-at-least-D monomial. Induction forces a nonzero monomial of total weighted degree at least D Σ_j p^j.

## Upper bound: lift the subspace polynomial before decoding

For a block of s≤e lanes write W=W_d(F_Q), V=W_d(F_q). Choose an F_q-decomposition F_Q=S⊕K with dim S=s and let chosen Teichmüller lifts of bases give a V-module decomposition W=S'⊕K'. This follows from their basis property modulo p and Nakayama, or elementary elimination over V. Pack s lanes by the weighted-homogeneous Witt linear form Σ_i [α_i]x_i into W; it maps V^s bijectively onto S'.

Let k=e−s. Lift the ordinary subspace polynomial of K to the additive operator

    L(z)=Frob_q^k(z)+Σ_(i<k) c_i Frob_q^i(z)

on W, choosing c_i in W to kill the lifted k basis elements of K'. The coefficient system is a Moore matrix invertible modulo p. Indeed a nonzero q-linearized polynomial with highest exponent <q^k cannot vanish on the q^k-element space K. The solution exists over W, and reduction of L is precisely the monic subspace polynomial. The induced map on W/K' is injective: mod p it is injective on S, and if a nonzero class has lowest p-power j, its first nonzero digit gives the same injectivity test after factoring p^j. In particular L(W)=L(S'), and reducing this image to any digit truncation has fibers of size q^s at each successive digit. Since all components in L are V-linear, decoding L(S') to V^s is additive.

On a triangular set with q^s choices at each digit, every function is interpolated by monomials of individual exponent <q^s. To see this, interpolate in the last digit on each lower fiber, then interpolate the resulting coefficient functions in the lower digits, by induction. The j-th output coordinate of L after packing has weighted degree at most q^k p^j: Witt sums and constant multiplication preserve the usual weighted bounds, and Frob_q^i raises each coordinate to q^i. Thus pulling back the full target functions through this decoder costs at most (q^s−1)q^(e−s) Σ_j p^j. Pack full blocks of e and one residual block of b; products of their indicator functions span the full target function space. Their bounds add to exactly D Σ_j p^j.

For the two binary lanes F₂⊂F₄, D=3 and the first strict cutoffs are 4,10,22 at depths 1,2,3. Separate marked traces would need 5,13,29. The saving is already at the level of points, not just a linear split of operator spans.
