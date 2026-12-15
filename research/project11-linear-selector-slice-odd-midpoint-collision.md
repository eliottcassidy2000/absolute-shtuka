# The last odd modulus is the only seam for a fixed linear selector slice

[Project 11 P.M44363:22–36](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M44363.lean#L22-L36) chooses an auxiliary prime q before receiving numerator, exponent and relation data. Its terminal p is then chosen for the supplied data. The selector does not give an arbitrary bank of output primes. This is an exact collision theorem for an *external* bank on a fixed admissible homogeneous linear slice, extending the [free-slot and primitive-line tests](https://github.com/eliottcassidy2000/absolute-shtuka/blob/526c7deffdfed8f140878c4bbbc0d4eba815db5b/notes/project11-selector-free-slot-interval-and-fixed-factor-order-code.md).

Fix q. Use free named slots (not factor positions) and fix a homogeneous rational linear system among those slots only, within the source relation bounds. The other data stay fixed. For slot i put E_i=floor(τ_i J/log q) and scale its rational coordinate by q^E_i. The box becomes |z_i|≤B_i with B_i=floor(q^E_i exp(J/Q)); every allowed address is represented at exponent E_i. The fixed homogeneous relations become H z=0 after clearing denominators, with H integral. Thus the allowed integer marks are X=Λ∩B for Λ=ker_Z H. Moduli m coprime to q identify the same pairs before and after scaling; a collision requires a contrast m w with w∈Λ because Λ is saturated. Coordinates fixed at zero can be removed.

## Exact threshold and parity test

For any saturated Λ and symmetric box with positive B_i, set
```
 C = max over 0≠w∈Λ of floor(min over w_i≠0 of 2B_i/|w_i|).
```
If no nonzero w gives a positive value, put C=0. This is just a normalized shortest-vector calculation. Then every positive m<C collides, and every m>C separates. If C is positive and even, it collides. If C is odd, it collides exactly when there are w∈Λ nonzero and t∈Λ satisfying
```
 t ≡ Cw mod 2Λ   and   |t_i| + C|w_i| ≤ 2B_i for every i.
```
This is an integral midpoint test (only maximal directions can occur in it).

Proof: a collision yields two marked points x,y with x−y=mw and t=x+y. The box condition is exactly the displayed bound since max(|t_i+mw_i|,|t_i−mw_i|)=|t_i|+m|w_i|. Conversely the parity condition makes (t±mw)/2 points of Λ in the box. For any m≤C choose a maximizing w. Even m uses t=0; odd m<C uses t=w, because m+1≤C. Above C no direction fits. Thus fixed common-q homogeneous linear slices have a monotone collision set; the complicated two-q denominator fringe has disappeared, with just one parity decision left.

The last odd test is real, even at the same shortest-vector bound. With B_i=3 and Λ=Z(2,1), C=3 but no collision mod 3. With B_i=3 and Λ given by x+2y+4z=0, again C=3, but (-2,3,-1) and (-2,-3,2) collide. The two possibilities cannot be decided from C alone.

For a bank of pairwise coprime moduli all prime to q, let T=C if the endpoint collides, otherwise max(0,C−1). When there are at least two marks the minimum Hamming distance equals the bank size minus the length of the longest initial product of the increasing moduli not exceeding T. Thus the cheapest-product fault test is exact on these genuinely relation-constrained slices, not just on a single free variable. For an unknown multiple-q layout, an inhomogeneous box not centered at a known integral point, or nonlinear relations, this proof does not claim monotonicity or existence of enough simultaneous p's.

## Archive transfer

This was prompted by the [two-denominator reflection census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/85971019d2b329523f6121dbe170e1e61a3bf2b3/notes/rational-address-fringe-totient-half-census-20261215.md) and [moving Smith chart](https://github.com/eliottcassidy2000/translations/commit/53270f5f2e6aad9fd368573e78172af20ffab2fb). The [even-lattice synchronization entry](https://github.com/eliottcassidy2000/abstract-structures/commit/e099762f6cf569cba3bd87c5b9741a6ba446f7e5) suggested not discarding the midpoint parity. [Marked congruence problem index](https://github.com/eliottcassidy2000/each-problem/commit/594adfc908b68424e69cac5e9e20a6d0b802b8fc). [Half-lattice numeral cue](https://github.com/eliottcassidy2000/numerology/commit/7027fb2e2946a937d38f58c82af994f42a19da2b) is an independent occurrence, not proof input. Companion replay checks 3,564 boxes and 22,476 modulus tests.
