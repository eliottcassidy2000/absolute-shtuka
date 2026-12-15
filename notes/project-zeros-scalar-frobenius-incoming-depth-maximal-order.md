# Incoming depth prices prime powers in a finite scalar Frobenius order

The [idempotent face saturation](project-zeros-maximal-scalar-frobenius-face-order.md) uses each prime just once per face. To retain a genuine higher p-digit, the rational map must have a longer preimage chain, rather than simply repeating a label. Here is the exact rule on any finite split scalar comparison model with fixed commuting maps. It is a direct computation in the setting of [Borger–de Smit's maximal Lambda-orders](https://arxiv.org/abs/0801.2352), not a claim about projective integral lifts.

Let X be finite with commuting self-maps rho_p, one per prime and all but finitely many the identity, and fix psi_p(f)=f∘rho_p on Q^X. A full-rank integral order for these Frobenius lifts exists **if and only if each rho_p has no cycles of length greater than one**. For a nonfixed x put h_p(x)=max{j : rho_p^j(y)=x for some y}. If all cycles are fixed points, the maximal order is
```
R={f in Z^X : v_p(f(x)-f(rho_p x)) ≥ 1+h_p(x)
              at each prime p and each nonfixed x.}
```
The p-part of its index is p to the power sum over nonfixed x of 1+h_p(x). A rooted chain x₂→x₁→x₀→x₀ needs one digit on x₂→x₁ but **two** on x₁→x₀. This distinguishes an incoming chain of observations from several marks collapsing simultaneously.

## Necessity

A finite integral order is contained in Z^X. At step one the Frobenius congruence implies every edge difference is divisible by p. Suppose differences at edges with an incoming chain of length k−1 are divisible by p^k on every element of the order. Let y→x be an edge where y has such a chain and x is nonfixed. For any f in the order, g=(f^p−psi_p f)/p is also in it. Applying the induction hypothesis to g at y→x gives
```
f(y)^p−f(x)^p − ( f(x)−f(rho_p x) ) ≡ 0 mod p^(k+1).
```
The binomial formula makes the first two terms cancel mod p^(k+1), since f(y)−f(x) is divisible by p^k. This forces p^(k+1) on the edge out of x. A nontrivial cycle has arbitrarily long incoming walks at every point on it, so an integral order with the prescribed lifts identifies the affected rational coordinates and cannot have full rank.

## Sufficiency and index

The displayed congruences give a finite-index subring. For every q, applying rho_q to a length-j incoming path at x gives one at rho_q x, by commutation. If rho_q x is fixed by rho_p the target edge is trivial; otherwise its incoming depth is at least as large. This proves stability under pullback. The Frobenius error g=(f^p−psi_p f)/p is coordinatewise integral. For q≠p it still obeys the q-congruences, by stability and invertibility of p modulo each q-power. At p, if x is nonfixed, the edge from rho_p x is either trivial or must satisfy at least one higher digit than the edge from x. Combining that with the binomial formula proves precisely the required p-congruence for g. Hence psi_p really lifts Frobenius modulo pR, and the commuting family gives the usual torsion-free lambda structure.

Over the p-adic integers the root values and the successive edge differences in the directed forest are unimodular coordinates. Each nonfixed edge contributes the indicated independent power of p. This calculates the index, with other-prime congruences imposing no p-adic restriction. When rho_p is idempotent every nonfixed vertex has incoming depth zero and the face saturation rule is recovered.

The maps above are prescribed maps on a finite rational scalar fiber. This does not realize those maps in the Lean projective adapter or reconstruct an absolute shtuka.
