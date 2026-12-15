# Unequal power and norm budgets have an exact scalar-return count

The [shallow seed theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fb715594a7419f5003d03b5aa9ae132a0e0b0182/sources/witt-scalar-return-all-ramification-bounded-seed-and-exact-fibers.md) takes both tests to the same precision. Keep its notation: an unramified extension L/F of degree h, residue field size q at F, common uniformizer π, J=floor(e/(p−1))+1, t=vπ(n), U_j=1+π^jO, and fixed λ with λ^n=1.

Let the power budget be k and norm budget be ℓ, independently, with k,ℓ≥J. Count the units modulo π^M for M=max(k,ℓ) satisfying
```
u^n = 1 mod π^k,     N(u) = λ mod π^ℓ.
```
Retain exactly the same shallow seeds as in the equal-budget theorem at power depth k (norm at depth J, and vπ(η^n−1)≥min(k,J+t)). With r=max(J,k−t), each surviving seed contributes exactly
```
q^[ h(M−r) − max(0,ℓ−r) ].
```
In particular the number of surviving seed classes does not depend on the norm budget once it reaches J. The *count within each seed* does depend on whether the norm is read past r. This is an exact local statement for cancelling scalar returns, not a claim about a common projective frame with separately chosen digits.

## Proof

If r=J, an accepted seed has every lift in its U_J coset satisfying the power test. Its norm is already compatible mod π^J, so surjectivity on U_J means there is exactly one target fiber for the extra ℓ−J digits. This leaves the displayed number of lifts.

If r>J, the seed's power defect is at least J+t and logarithm gives an exact root u₀ in that seed. Its norm is λ exactly, since their quotient lies in torsion-free U_J(F) and has nth power 1. All power-compatible lifts in that seed are now u₀ times U_r(L)/U_M(L). If ℓ≤r the norm test is automatic. If ℓ>r the prescribed norm removes ℓ−r residue digits over F by surjectivity on U_r. These cases give the same formula.

Equivalently, holding k fixed and extending ℓ indefinitely never removes a seed that passed with norm modulo J. At each additional norm digit beyond max(k,r), the number of visible representatives increases by q^(h−1), exactly the kernel of the new trace digit; it does not buy a new returning phase. With k=ℓ the formula specializes to the equal-budget count.

Example: over the unramified quadratic at 2 with n=2, λ=−1 and k=2, the equal-depth test is nonempty but the exact joint power-and-norm test fails at power depth 3. Holding power depth at 2, one can nonetheless prescribe the norm to arbitrarily many digits, or exactly, because the norm on its surviving U₂ seed is onto. Increasing norm precision therefore cannot substitute for increasing power precision.
