# The octavic comparison conductor identifies the lost sheets

From the [explicit comparison basis](https://github.com/eliottcassidy2000/absolute-shtuka/blob/228435cf6577ca76561043c9dee1cddebafcf26c/sources/octavic-signed-to-height-bridge-exact-overlap-module.md) and [Riemann's independent Smith calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bcd4478112eff1be37e613e91df8a3ab4e218eef/sources/riemann-octavic-marked-companion-smith-defect.md), go beyond the module lengths: compute the conductor, the largest ideal of the signed order still inside the height order. Over R=Z[1/2,β], with A=R[Z]/(Q), B=R[H], a=Z² and C=2β−5, it is
```
(B:A) = β · (β−3, a+C) A.
```
At β=3 and an odd signed-good prime this is a defect on exactly one reciprocal pair, not a scalar defect on all four slots.

## Computation in the even and odd axes

Write a²=(2−2β)a+(2β−9) and H=Z(a+C). Membership of f₀+f₁a in B requires f₁∈βR. Membership of Z(u+va) requires u−Cv∈β(β−3)R. The conductor is invariant under Z↦−Z, so it splits into even and odd parts over R.

For an even element x=f₀+f₁a, the requirements x and ax belong to B force both f₀ and f₁ into βR. Write x=β(u+va). Then Zx belongs to B exactly when u−Cv∈(β−3)R. The same condition ensures Zax belongs: on substituting u=Cv the relevant coefficient is [2β−9+3C]v=8(β−3)v. These four tests suffice because 1,a,Z,Za span A. Thus the even part is β(β−3,a+C) times the even algebra.

For an odd element x=Z(u+va), requiring Zx and Zax in the even height part forces the two coefficients of a(u+va) into βR. Modulo β its constant term is −9v; 9 is a nonzero divisor in R/(β)=Z[1/2], so β divides v, and then β divides u. The remaining odd tests give the identical condition after removing β, so the odd conductor is Z times the even conductor as asserted.

## Read the defect on named sheets

For an odd DVR where the signed quartic is étale, the same calculation is valid locally: whenever β is nonunit, signed-good reduction makes 2β−9 a unit, justifying the odd step. At a prime dividing β−3 but not β, the squared signed roots specialize to −1 and −3 and C specializes to 1. Thus the ideal (β−3,a+C) is the unit ideal on the squared −3 sheet but precisely (β−3) on the squared −1 sheet. For the latter statement use (a+C) times the alternative conjugate value: its product is a multiple of β−3, since Q in the squared variable evaluated at −C is −8(β−3); the other factor stays a unit in that sheet. Consequently the conductor length on the collapsed pair is v(β−3), and on the other pair zero. At a signed-good prime dividing β, β−3 is a unit, so the conductor has the same scalar factor β on all four signed slots.

This says which sheets can be glued directly at that precision and where a signed lift is necessary. At signed-bad specializations, especially at 3, one must not blindly base-change a conductor identity; the odd step explicitly uses a regularity condition. The generic module comparison remains a different invariant. No cross-prime Frobenius compatibility or global shtuka is claimed.
