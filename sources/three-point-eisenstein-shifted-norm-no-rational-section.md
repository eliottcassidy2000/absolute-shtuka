# The shifted norm has no rational section at determinant N

The [unit correction at the index-two kernel](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bb4fb71ca1fc4050402d407503e6700b70cef68d/sources/ramanujan-eisenstein-index-two-unit-correction-shifted-norms.md) reduces feasibility of any fixed shell to the bare Eisenstein norm. On a fixed parity subrail of depths, write N=cX², with c in {1,7,349,2443} and X=7^i349^j. Set F=Q(ω). For **every** positive Eisenstein multiplier norm s, neither

    cs X² + 6   nor   cs X² − 6

is the norm of any element of F(X) over Q(X). In particular there is no rational-function formula in the square-root modulus X for a witness in a fixed shell, even if the formula can have denominators and only has to work on this infinite subrail.

## Proof

Let a=cs. It is a rational Eisenstein norm since c is such a norm, so v₂(a) is even: 2 is inert. The two quadratics are irreducible in F[X]. For the positive shift a root in F would require 2/a to be a rational square, since the square root of a negative rational in F is a rational multiple of √−3. This is impossible by its odd 2-adic valuation. For the negative shift a root would require 6/a to be a rational square (a real square root in the imaginary quadratic field is rational). Again its 2-adic valuation is odd.

Each quadratic is thus a prime polynomial in F[X] fixed by conjugation. Its valuation in R·conj(R), for any R∈F(X), is even; its valuation in itself is one. A rational formula which gave exact norms at infinitely many distinct real X where it is defined would give a rational-function identity, because a nonzero rational function has only finitely many roots. This proves the stated obstruction without a conjecture about norm representations at integer X.

## Why changing the determinant can remove exactly this obstruction

For a positive extra determinant multiplier d, the two shifts in this kernel chart are ±6d. For any positive a that is an Eisenstein norm, aX²+6d is a norm in Q(X) exactly when 2d/a is a rational square: otherwise the same invariant-prime obstruction holds, and when 2d/a=r² the identity is

    Norm(γ (X+r√−3)) = aX²+6d,    Norm(γ)=a.

By contrast aX²−6d is never such a rational-function norm: when split at all, it has distinct real rational roots, and each linear factor is fixed by conjugation and still has odd valuation. Thus some positive shell admits a positive-branch rational section exactly when 2d is an Eisenstein norm. For d=2, choose the shell so a has the class of 4; this is consistent with, but not the same as, the [determinant repair by an exact marked zero shell](https://github.com/eliottcassidy2000/absolute-shtuka/blob/063fe3907ecca1174f813c9c181b67274a93d2bd/sources/weil-eisenstein-kernel-exact-determinant-multiplier.md).

This does **not** rule out a finite menu of shells with irregular integer witnesses, rational formulas using additional independent arguments such as both coordinates of Δ, or the existence of uniform O(N)-height matrices. It rules out the single-variable rational-section shortcut for the unmodified determinant.
