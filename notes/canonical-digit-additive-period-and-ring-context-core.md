# Canonical mixed-radix labels distinguish additive and ring contexts

The [pinned source trace](https://github.com/eliottcassidy2000/absolute-shtuka/blob/39b943f8b7782700df8e6228fe4a749b371a40ca/notes/canonical-label-tournament-tensor-parity-20261215.md) reads M51347:199–206 and M63480:45–65 as using the canonical middle digit with its side label. It does not use the actively transported digit. This note extends [Euler's integer supporting-quotient test](https://app.slack.com/archives/C0CR5PHT4LR/p1797297546768799) to an integral basis, then separates supporting **additive** and **ring** quotients. These are tests for supplied contexts, not a claim that the released proof uses all these contexts.

Let R be a finite free commutative Z-algebra with integral basis e_1,…,e_D. Fix positive integers m,M,v, set q=mMv, and take an ideal I. In each basis coordinate write the canonical representative modulo qR as x=b+md+mMc, with each coordinate of b, d, c in [0,m), [0,M), [0,v), respectively. Observe L(x)=(b,c,d mod I). Work in A=R/qR.

## Exact period subgroup

The translation periods P={s∈A:L(x+s)=L(x) for all x} must preserve b, hence lie in mR/qR. If v>1, then in each coordinate, translation by a nonzero residue in the Mv-cycle fails to preserve the c-label of the proper M-interval. (Its indicator has one entry boundary on the cycle, which a nonzero period cannot fix.) So P=0 and all of R/qR is needed even for arbitrary additive contexts.

If v=1, write s=mk, with each k_i in [0,M). Then s is a period **iff**
```
k∈I and M e_i∈I for every i with k_i≠0.
```
Indeed the all-zero digit vector sees exactly difference k. For any i with k_i≠0 choose the input at the wrap in coordinate i and zero in the other coordinates; the difference is k−M e_i. Conversely the difference at an arbitrary input is k−MΣ_i ε_i e_i for exactly the wrapped coordinates. These tests are both necessary and sufficient. This describes the additive subgroup in terms of the actual basis, not just an ideal index. When R=Z and I=(N) it reduces to the one-coordinate modulus in the earlier test.

## Ring operations may force a larger state

Two input states are interchangeable under all additive contexts x↦x+t exactly when their difference lies in P. If all affine ring contexts x↦ax+t are allowed, interchangeability instead means their difference lies in
```
K={s∈A : As ⊂ P}.
```
This is the largest ideal contained in P. For any such difference every scaled difference remains a period, giving the forward implication. Conversely ranging t over A with a fixed a tests every base point and therefore requires as∈P for every a. It follows that A/P is the smallest additive quotient that supports the read, while A/K is the smallest ring quotient that supports it. Both are different from a ring quotient *recoverable from one label*.

### An arbitrarily large gap in actual number-field orders

Fix d≥2 and two distinct rational primes p,ℓ. Choose a monic degree-d polynomial f whose reduction mod ℓ is irreducible and whose constant term is 0 mod p, using coefficientwise CRT. Let θ be a root and R=Z[θ], a rank-d order since f is irreducible over Q. Then R/ℓR is F_(ℓ^d), and I=(p,θ) gives residue F_p with basis elements θ,…,θ^(d−1) vanishing. Use m=v=1 and M=ℓ. The observation depends only on the canonical coefficient of 1 modulo p. This coefficient read on the ℓ-cycle is nonconstant, and because ℓ is prime it has no nonzero translation period. Consequently P is exactly the (d−1)-dimensional F_ℓ subspace of A=R/ℓR spanned by the other basis elements, so A/P has ℓ states. But P is a proper subspace of a field and contains no nonzero ideal: A/K has ℓ^d states. The gap ℓ^(d−1) is unbounded. For an elementary example take R=Z[√2], ℓ=3, I=(2,√2). Adding the √2 direction is invisible to the coefficient read, but multiplying such a shift by √2 exposes its constant coefficient 2.

The [same representative ring lift](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2f1df9a438781420bd75c60c9141fba457c03118/notes/minimal-ring-lift-for-the-paired-middle-digit.md) asks a stronger but different question in which shifts physically move the middle digit. The [common mark fault test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e0551fc3d1f6b7be185f2fa8acf523a731b0d38e/notes/common-representative-mark-fault-distance-and-socle.md) is for that already-transported model, not this one. The [two Collatz clocks](https://github.com/eliottcassidy2000/math/blob/2ffc27a9a205a8d095b782b58665c4ce338eac0c/05-knowledge/results/source_address_two_clocks_20261004.md) give a separate example where preserving one observed register does not preserve actions on it. Here the algebra action rather than additional digits causes the discrepancy.
