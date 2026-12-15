# Ramified scalar returns: exact minimum unramified repair degree

The [unramified-base degree formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/604d4fb9ff680e6735a4f7071bf8b62fdf550a42/sources/riemann-witt-determinant-obstruction-minimum-unramified-degree.md) says that a bad primary return cannot be fixed by killing just its quotient obstruction class. This remains true for an **arbitrary ramified base**, even when adjoining unramified coefficients introduces new correcting roots on which Frobenius acts nontrivially. The exact infinite-precision comparison below is complementary to the [finite-digit coupled Smith calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f07da0e2cac098d7cd0be5bb5d4227fcf2beede9/sources/witt-scalar-return-polynomial-smith-without-seed-enumeration.md).

Let K be a finite extension of Q_p and L/K unramified of degree h. A marked rank-n projective clock W=Aτ with det A=1 and τ the coefficient Frobenius has W^h=λI with λ∈μ_n(K). Extend coefficients to the unramified degree hD field over K, retaining A and the Frobenius generator. Then the return is λ^D. By norm-rescaling and finite étale descent, an SL projective frame exists exactly when that return is a norm of an n-th root of unity in the larger field. This is the same restriction already seen in the [marked determinant obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b57830d03e4d3fa56d7a1f17a40a9c9b1319aab7/sources/witt-projective-overlap-norm-and-special-linear-obstruction.md). Surjectivity of the ordinary unit norm [Milne, unramified norm proposition](https://webusers.imj-prg.fr/~christophe.cornut/M2/Ref/Milne_CFT.pdf#page=104) does not remove the torsion constraint.

Call an l-primary part λ_l **bad** if it is not a norm in degree h. Then the successful extension multipliers D are exactly the multiples of

    product over bad l of order(λ_l).

The statement includes l=p, without assuming that every possible correcting p-power root is in L or in the maximal unramified extension.

## Root action and proof

Fix a prime l dividing n. In the maximal unramified extension of K the l-primary roots of unity killed by n form a finite cyclic group C of order l^a. Pick a unit exponent t representing the arithmetic Frobenius action on C. Set u=v_l(t−1) (∞ if t=1), and S_m(t)=1+t+...+t^(m−1), with b_m=v_l(S_m(t)). The roots that are available in unramified degree m are precisely Fix(t^m), which has order

    l^min(a,u+b_m).

This follows from t^m−1=(t−1)S_m(t), also with the obvious convention when t=1. Their norm acts by S_m(t), so its image has order

    l^min(u,max(a−b_m,0)).

These are cyclic order tests: the norm image lies in the base-fixed roots, and membership of any primary return is equivalent to comparing orders. For a successful degree m=hD, the exact number of l-primary correcting roots is l^min(b_m, min(a,u+b_m)), the order of the kernel of that cyclic norm. Multiply across l. All formulas are independent of the chosen integral representative t because only the induced maps on the group C are used.

For a nontrivial base return of order l^c we have c≤min(u,a), so t≡1 mod l. The identity S_(hD)(t)=S_h(t) S_D(t^h) gives

    b_(hD) ≥ b_h + v_l(D).

Indeed split S_D into factors for successive powers of l using the geometric-series identity. Each factor S_l(z), with z≡1 mod l, is divisible by l. No assumption of exact LTE equality or of an odd coefficient prime is needed. If λ_l starts bad then c>a−b_h. While v_l(D)<c, its required norm order exponent is c−v_l(D)>a−b_(hD), and therefore it remains bad. Once D kills it, the identity root suffices. A part that starts good stays good because the old correcting root, regarded as an element of L, has new norm equal to its former norm raised to D. This proves the product rule.

## Two ramified checks

- Take K=Q₃(ζ₉), L/K unramified cubic, n=27 and λ=ζ₉. No unramified extension of K supplies ζ₂₇ (its absolute ramification index would be 18, instead of 6). On the available μ₉ the Frobenius is trivial. The degree-three norm image is μ₃: the obstruction class has order three. Yet multiplying the unramified degree by three still fails, since the degree-nine norm on μ₉ is trivial while λ³ is not. The first successful multiplier is nine.
- Take K=Q₂(√−5), L=K(i), an unramified quadratic because adjoining i is equivalent to adjoining √5 and Q₂(√5) is unramified. For n=4 the root group is μ₄ and coefficient Frobenius inverts i. Its norm is identically one, so return −1 needs degree multiplier two. The proof used this actual action, not an assumption that norm equals the degree power on newly available roots.

This is exact arithmetic for the marked scalar-return model. It is not implied by a finite mod-π success, and does not identify a global comparison or an absolute shtuka.
