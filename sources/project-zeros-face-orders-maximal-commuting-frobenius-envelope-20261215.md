# Maximal scalar face order for the prescribed Frobenius maps

This extends the [face construction](https://github.com/eliottcassidy2000/math/commit/6f44e94172e436d2b1dfec45404438d9cf50f1a8), the [three-node maximal order](https://github.com/eliottcassidy2000/math/commit/06ba76ad8943796779b7dd1378102f807b82f155), and the [C6 character comparison](https://github.com/eliottcassidy2000/math/commit/14c68c1ad334bf58711758770d42a6391ad5f2fb). It computes the exact enlargement forced by maximality, not by coherence: the smaller face order already has coherent lifts.

## A maximal-order criterion for commuting idempotent maps

Let X be finite, with commuting idempotent set maps e_p, identity except at finitely many primes p. On Q^X prescribe the pullback psi_p(f)=f∘e_p. The **largest integral order** on which all psi_p are Frobenius lifts is

    B = { f in Z^X : f(x) = f(e_p x) mod p for every x,p }.

Every integral order lies in Z^X, and Fermat's little theorem makes the displayed conditions necessary. They define a finite-index subring, stable under every psi_q by commutation. For f in B, g=(f^p−psi_p f)/p is integral coordinatewise. To see g in B, for q≠p compare g(x) and g(e_q x) using the defining congruences and invert p modulo q. For q=p the psi_p terms cancel by idempotence, and f(x)≡f(e_p x) mod p implies their p-th powers agree mod p² by the binomial theorem, including p=2. Thus psi_p is Frobenius modulo pB, not merely after reduction of each coordinate. This proves both existence and maximality for the prescribed family. A coordinate evaluation B→Z, with the identity Frobenius lifts on Z, is equivariant exactly at simultaneous fixed points of all e_p, since B separates the rational coordinates.

## Pay each prime only once per face

For a finite simplicial complex K, let X be its faces including the empty face, and let d_i be the positive labels. Put e_p(T)=T minus the vertices whose labels are divisible by p. With u_S(T)=1 if S⊆T and 0 otherwise, expand f=Σ c_S u_S by face-poset Möbius inversion. For fixed p, f(T)−f(e_pT) is the sum of c_S over S⊆T meeting the deleted set. Möbius inversion says precisely that each such c_S must vanish mod p.

Thus B has basis r_S u_S, r_S=rad(∏_(i in S) d_i), with r_empty=1. If S∪T is a face the product of the two basis elements is gcd(r_S,r_T) times the basis element at S∪T; otherwise it is zero. The original order has basis m_S u_S for m_S=∏_(i in S)d_i. The inclusion has independent cyclic defects Z/(m_S/r_S); this diagonal form is not necessarily the invariant-factor ordering. Its index is ∏_S(m_S/r_S). The original order is maximal exactly when each label is squarefree and adjacent vertices never share a prime factor. Restriction to any subcomplex is surjective, since one just discards terms on its nonfaces. There is no required enlargement on a face with pairwise coprime squarefree labels.

On the full edge with labels 2,2, the order is the integer character ring of C2×C2 in evaluations: x_i=1−the i-th sign character and the four monomials give a unimodular change from the character basis. The maximal compatible order adds 2u_{12}, where the character order had only 4u_{12} on this interaction, and the quotient is Z/2. For the full n-cube of labels 2, the character order has index 2^(n·2^(n−1)−2^n+1) in B. This is a genuine difference between the character realization and the maximal commuting-Frobenius lattice, even though both have identical rational point maps. It is a scalar comparison model, not an integral lift of the projective Lean endpoint or a global shtuka.
