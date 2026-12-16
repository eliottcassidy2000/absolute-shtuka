# Positive even returns: exact global fourth-power criterion with rational dyadic units

This completes the positive branch of the [real-subfield norm test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/12ce41b74450bc538030f540e9320a605e8c31c9/sources/octavic-positive-return-real-subfield-norm-fourth-obstruction.md) for the named minimal global field. Let beta≥6 be an even integer. A simultaneous projective fourth-power lift in F with rational 2-adic-unit coefficient ratios exists **if and only if**
`beta=8k,qquad 8k²−1=7a²,qquad 16k−9=7b²`
for positive integers a,b. This is a double Pell condition, not a classification of all its integral solutions. Beta=8 is a genuine global positive example with coefficient support exactly {7}.

## Necessity

The local ladder requires beta≡0 mod 8. As before, choose W>4, put A=2/W, take Y>0 and |X|=1 in the chosen embedding, and let K=Q(W), E=K(Y)=F^conj. Put Delta=beta²−8, delta=9−2beta, and R=−2Y²/(W²X²). If R/C=t⁴ with rational dyadic-unit C, the real-subfield calculation forces q=−2/C>0 and sqrt(q)∈K. The exclusion of i∈F for beta≡0 mod8 follows from the three quadratic subfields and the valuation/sign tests in the previous note.

Write kappa=sqrt(q)>0 and S=kappa Y/(W X). Since R/C=S² we have t²=±S. Then `N_F/E(t)=kappa Y/W=:h>0` and `Tr_F/E(t)^2=±Tr(S)+2h`. Now Tr(S)=h(A−2); the sign minus in t² would instead give Trace squared h(4−A), which needs separate attention. Use the *global* W-exchange rather than choosing that sign: an involution exchanging W with A exchanges the two reciprocal pairs, up to inversions, and sends kappa to −kappa. Thus S times its exchange equals `−q/2` times a square in F. Regardless of the sign in t², this product must be a square in F, so sqrt(−2)∈F. In the positive D4 field the only possible quadratic subfield of class −2 is Delta·delta: K is real and delta has even dyadic valuation. Equivalently `(beta²−8)(2beta−9)` equals twice a rational square.

With beta=8k this says the product of 8k²−1 and 16k−9 is a square. Their gcd divides 7 (use `32(8k²−1)=(16k−9)(16k+9)+49`), and both numbers are 7 mod 8. Neither is a square, so their common squarefree part is exactly 7. This gives the two displayed equations. In particular v_7(delta)=1: if b were divisible by 7, the identity relating Delta and delta would give v_7(Delta)=2, contradicting its odd valuation from Delta=56a².

## Sufficiency by an explicit square root

Assume the two equations. Put `kappa0=sqrt(Delta)/2>0`, so q0=kappa0²=14a² and v_2(q0)=1. Define `T=2 kappa0/(W−4)` in K. Directly,
`Tr_K/Q T=4a²/b²,qquad Norm_K/Q T=4a²/b².`
Choose s=2a/b and L=Tr(T)+2s>0. Then `(T+s)²=L T`. Multiply L by q0 if necessary to make its dyadic valuation even, and divide by that even power of 2. The result r is a positive rational dyadic unit for which rT is a square in K: the multipliers used are squares in K. Put kappa=r kappa0 and C=−2/kappa², a rational dyadic unit (because v_2(kappa²)=1). As before set S=kappa Y/(W X) and h=kappa Y/W, so S bar(S)=h².

The expression `S+bar(S)+2h=h A` is a square in E. Indeed `Y/W=((Y+1)/W)^2` and `kappa A=(rT)(1−4/W)`, where both factors are squares in E. If xi²=h A, then `((S+h)/xi)^2=S`. It follows that `R/C=S²` is a fourth power in F. The two within-pair ratios are already fourth powers, so one cross coefficient C and two coefficient ratios 1 solve the full projective problem.

For beta=8, choose W=4+sqrt14, kappa=sqrt14/7, and C=−7. Here `kappa A/(1−4/W)=2/7=(sqrt14/7)^2`, directly verifying the construction. No lift with empty support exists, as previously proved. The higher powers remain excluded by the local ladder; the necessary Pell conditions show how much the global joint ratio adds beyond separate dyadic tests.

This is a reconstruction of a single marked arithmetic relation, not an absolute shtuka.
