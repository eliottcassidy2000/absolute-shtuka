# The ramified precision of a prime-order projective scalar return

The [ramified symplectic sign theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6a34819a61e89605810bec2c9c1f6886eaea7338/sources/hardy-projective-symplectic-ramified-sign-gate-and-counts.md) treats a correcting square root at p=2. The [special-linear unramified sign theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/571e44685d917d3e22cd49e35762c71389365194/sources/witt-special-linear-projective-clock-exact-dyadic-delay.md) treats a general power of two in the rank over an unramified base. The same obstruction has a sharp formula **over any ramified base and at every p**, for scalar returns of order p.

Let K be a finite extension of Q_p with uniformizer π, e=v_π(p), residue size q, and let L/K be unramified cyclic of degree h. Write n=p^a, a≥1. Let a determinant-one semilinear clock T=Aσ with σ generating Gal(L/K) have return T^h=λI with λ in K a root of exact order p. A determinant-one projective frame exists modulo π^k iff there is a unit x with
```
x^n ≡ 1,   Norm_(L/K)(x) ≡ λ  (mod π^k).
```
Indeed the scalar correction must be an nth root to preserve determinant one. After dividing T by it, finite étale module descent gives an invariant frame. Its determinant is a fixed unit (the corrected coefficient matrices have determinant one), so rescaling one fixed column by its inverse gives determinant one.

## Exact depth

Set c=e/(p−1), an integer in this case, since every primitive pth root has v_π(λ−1)=c. If λ lies in the actual norm of μ_n(L), the projective frame exists at every precision and integrally. Otherwise the exact last good precision is
```
k_max = a e + c.
```

**At the boundary.** Write U_j=1+π^j O_L, and use the same notation over K. The norm on depth-c units is onto the base depth-c units: on each successive layer it is the surjective finite-field trace. Since λ itself is in this subgroup, choose x∈U_c of actual norm λ. For t≥c the binomial theorem gives (U_t)^p⊆U_(t+e), because pt≥t+e. Thus every such x has x^(p^a)≡1 through level ae+c. The construction works at all lower precisions too.

**Above the boundary.** At any integer k>ae+c, every approximate root factors *in L* as
```
{ x mod π^k : x^(p^a)=1 } = μ_(p^a)(L) · (U_(k−ae)(L)/U_k(L)).
```
For an integral representative x, its p^a-th power belongs to U_k. On both depths k and k−ae the [deep-unit logarithm and exponential](https://math.berkeley.edu/~ltomczak/notes/Mich2022/LF_Notes.pdf#page=28) are inverse isomorphisms, and multiplication by p^a carries the corresponding ideals bijectively onto one another. Divide x by the unique z∈U_(k−ae) satisfying z^(p^a)=x^(p^a); the quotient is an exact root of unity in L, without a field extension. Conversely every displayed product works. Distinct torsion factors stay distinct modulo U_(k−ae): the logarithm identifies that group with a torsion-free additive ideal.

Norm sends the deep factor into base U_(k−ae). A nontrivial p-power root in K cannot lie in any depth >c: raising that root to a suitable power gives a primitive pth root, or use the same logarithm argument. So a congruence to λ after the boundary is possible exactly when the exact torsion factor has norm λ. This proves sharpness and gives the precise count, at every k>ae+c:
```
#{ζ ∈ μ_(p^a)(L): Norm ζ=λ} · q^((h−1)ae).
```
The unit norm is onto at depth k−ae modulo π^k by the same residue-trace lift. Thus the count is of scalar corrections, not of choices of frames.

The torsion test explicitly accounts for new roots of unity after unramified base change. If μ_(p^a)(L) has order p^b and σ acts on its generator by the exponent α, the norm acts by 1+α+…+α^(h−1). Its image contains the order-p return iff this sum is nonzero modulo p^b. In particular it is not generally enough to inspect h without knowing the torsion action.

## Exact clocks witnessing the cutoff

For any such missing return choose a unit u of norm λ, using unit norm surjectivity. Take A diagonal with n−1 entries u and final entry u^(−(n−1)). It has determinant one and all n entries have norm λ, so it realizes the stipulated scalar return.

For odd p, take K=Q_p(ζ_p) and its unramified extension of degree p. The next cyclotomic step over K is totally ramified, so the unramified extension contains no primitive p²-th root and the norm on its p-power torsion is trivial. Here e=p−1 and c=1. At p=3 in rank nine, a=2: the clock admits determinant-one projective frames through π⁵ and first fails at π⁶. A dyadic ramified example is K=Q₂(i) with an unramified extension of degree four and rank eight. The torsion is μ₄ (the next cyclotomic step is ramified), its norm is trivial, and −1 is correctable through π⁸ but not π⁹.

For a symplectic rather than special-linear frame, the scalar equation is x²=1 in every even rank. Thus the p=2 formula takes a=1, recovering Hardy's 2e cutoff when the sign is not an actual square-root norm. The [marked norm sheet](https://github.com/eliottcassidy2000/abstract-structures/blob/ecb1b5dd3b62b16ae68deb3e7d0e99867d8078ca/abstract-concepts/marked-norm-fibers-sheet-switch-cube.md) reminds us that an unmarked norm can erase different information from a marked residue. Here the exact torsion norm, not unrestricted unit norm or matrix rank alone, controls the high-precision witness. This is a local clock comparison, not an extra assertion in the released Witt completion.
