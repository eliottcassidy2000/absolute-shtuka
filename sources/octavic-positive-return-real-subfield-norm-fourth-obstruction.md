# A real-subfield norm narrows positive octavic fourth powers

This closes the positive branch for *empty rational coefficient support*, complementing the [negative total-reality veto](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0e6fa0f26af6fa351da0ee077d78f5027a5ce3f3/sources/octavic-even-return-empty-rational-support-square-and-real-fourth-gates.md). It also specifies a necessary rational coefficient squareclass when support is allowed. This concerns the named minimal marked field, not extensions of that field.

Let beta≥6 be an even integer. Put K=Q(W), Delta=beta²−8, delta=9−2beta, and take the real root W>4 at the chosen embedding. The field F is D4 of degree eight since delta is negative. Take Y>0 real; X is on the complex unit circle and is not real. Complex conjugation c fixes W,Y and sends X to 1/X. The fixed field E=K(Y) has degree four. Its only quadratic subfield is K: the other two quadratic subfields of F are Q(sqrt(delta)) and Q(sqrt(Delta·delta)), both imaginary at this embedding.

Let C be a rational dyadic unit. Suppose `R/C=t⁴` in F, where `R=−2Y²/(W²X²)`. Set q=−2/C. A square root of R/C is `±sqrt(q)Y/(WX)`. Thus the norm of t² to E is `|q|Y²/W²` at the chosen complex embedding. The norm of t is strictly positive there, so as an equality in the embedded field E it is
`Norm_F/E(t)=sqrt(|q|) Y/W.`
In particular sqrt(|q|) is in E. Since |q| has odd dyadic valuation, it is irrational, so **Q(sqrt(|q|)) must be K**.

If the rational coefficients have empty support, C=±1 and K=Q(sqrt2). The Pell condition Delta=2b² forces beta=4 mod 8, contradicting the [local fourth-power veto](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6916271fbf0949111bb62cf7d7568f86ebaec9fe/sources/octavic-even-return-cross-pair-fourth-power-veto.md). Taken with the negative and quartic classifications and the [dyadic square veto at beta=±2](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1a5a24d06ac7d01172b8acc9b7c5407b8ebc240c/sources/heraclitus-octavic-even-quotient-complete-simultaneous-rational-unit-power-gate-20261216.md), **beta=0 is the only even integral address in the entire named family with an empty-rational-support fourth lift**.

## If rational coefficient support is permitted

The local ladder already requires beta=0 mod 8. In this branch i is not in F: its two imaginary quadratic subfields have classes delta and Delta·delta. The first is not −1 because −delta=2beta−9≡7 mod 16, and the second has odd dyadic valuation. Since both sqrt(q) and sqrt(|q|) belong to F, q<0 would adjoin i, impossible. Therefore q>0, C<0, and
`C ∈ (−2/Delta) Q^{*2}.`
In particular every odd prime of odd valuation in Delta must occur in the support of that rational coefficient ratio. This is only necessary for a fourth lift. Combining it with the [exact local cross-ratio cosets](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f298a54df399fb71a1ef75a7328a80bd1d7809ac/sources/octavic-cyclotomic-rational-fourth-ratio-cosets.md) picks one sign in each coset: C≡1 mod 16 for beta≡0 mod 16, and C≡9 mod 16 for beta≡8 mod 16, since the required squareclass gives C≡1 mod 8.

This argument uses the named complex-conjugation reflection and the cross ratio, not an unmarked height estimate. Local fourth powers alone do not recover this global quadratic-subfield condition.
