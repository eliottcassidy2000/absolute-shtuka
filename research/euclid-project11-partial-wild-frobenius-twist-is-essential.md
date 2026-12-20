# The partial-register Frobenius twist changes the optimal degree

[Euler's partial-register norm reduction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/eb6af2f1149013a1b139de285646688465beb0d2/research/euler-project11-mixed-clock-exact-wild-factor.md) retains an inverse Frobenius on the target probes. It cannot be dropped, even for one linear coordinate probe. A full indicator register hides this effect because Frobenius just permutes its labels.

Take a pure p-power relative extension F_Q/F_q with degree s=p^k, q=p^f, and require invariance under the entire relative Frobenius. Its wild fixed field is the target itself. Write B=(Q−1)/(q−1) and τ(y)=y^s on the target. For one depth-one coordinate, or several with any positive coordinate weights, the exact maximal weighted degree for any finite probe family P is
```
B · max_(h in P) deg_red(h composed with coordinatewise τ^(-1)).
```
Indeed after restriction and deletion the tame retraction is forced to be the identity. The reduced field norm followed by inverse τ gives an invariant retraction attaining the expression simultaneously for every probe. On each positive monomial exponent j of a probe the inverse τ rotates the base-p digits, via multiplication by p^((−k) mod f) modulo q−1 with positive representative. Zero stays zero; there are no collisions because this permutation is invertible. Thus the cost can be read from the literally named monomial supports even for weighted lanes.

* F₁₆→F₄ under squared absolute Frobenius: s=2 and B=5. Reading only the target coordinate y requires degree **10**, not 5. Reading only y² requires degree **5**. Both use the same optimal map F(X)=X¹⁰; its square reduces to X⁵ on F₁₆. The whole indicator register requires degree 15.
* F₆₄→F₈ under cubed absolute Frobenius: B=9. For probes y,y²,y⁴ the separate degree costs are respectively **36,9,18**; the whole register costs degree 63. The asymmetry is only in which read has been named.

Strict cutoffs are one more than these integer degrees. The result concerns nonlinear invariant point maps, not additive transport or integral descent.
