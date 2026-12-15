# Relative wild-group rigidity: the exact price of conjugating two lifts

The [whole marked-group lift](https://github.com/eliottcassidy2000/absolute-shtuka/blob/23790d2a7b72788fa9e679d6ec88fbfffcef33ca/notes/ramified-trace-lift-preserves-prime-to-p-group-relations.md) asks for existence of an exact multiplication table. A different reverse-engineering question is whether two *already exact* lifts of one finite view use the same coordinate frame. For that problem the sufficient threshold is **n>v_L(|H|)**, not twice that. The precise unavoidable loss is **v_L(|H|)**, even for determinant-one elementary abelian families. This is the elementary averaging form of relative integral-representation rigidity; its classical setting is [Maranda's integral representations](https://www.cambridge.org/core/journals/canadian-journal-of-mathematics/article/on-adic-integral-representations-of-finite-groups/B57D2D8116DFFD4C74F13EC6A47A8895). We do not claim to improve the sufficient existence threshold for approximate group laws.

## Frobenius-marked upper bound

Let R=O_L, uniformizer π, F an exact invertible semilinear action on R^r, and A,B two exact representations H→GL_r(R) of a finite group. Suppose their linear arms have the same exact scalar comparison
`F A_g F^(-1)=κ(g)A_g,    F B_g F^(-1)=κ(g)B_g.`
If A_g≡B_g mod π^n for all g, put a=v_L(|H|), n>a. The single average
`U=|H|^(-1) Σ_(g∈H) B_g A_g^(-1)`
commutes with F (the two scalar factors cancel), is integral and congruent to I mod π^(n−a), and satisfies B_h U=U A_h by reindexing g→hg. In particular U is invertible. No trace-one average, different charge or nonlinear step is needed because both inputs are already exact. If two independent existence lifts preserve the same original observations through n digits, this relative step can be applied to their common precision, not the larger precision of either chart in isolation.

If a determinant-one conjugator is additionally needed, det U lies in the F-fixed units; when n−a>v_L(r)+v_L(p)/(p−1), a fixed scalar rth root of its inverse restores determinant one, preserving at least n−a−v_L(r) digits. This is a sufficient bound for a further target, and is not needed for the sharpness example.

## Full order-priced loss holds even for exponent-p groups

Let H be any nontrivial finite group of order m, and give R^m its left regular permutation action C_h on the standard coordinates e_g, with e_0 indexing the identity. Work in mixed characteristic with trivial F. The invariant augmentation lattice I={sum of coordinates zero} has rank m−1. Define A(h)=diag(1,C_h|_I) on R⊕I. If the determinant character of the regular permutation action is nontrivial, add its inverse sign character as a common last line to both lifts; this makes every determinant one without adding any H-fixed vector in characteristic zero. The vector
`v=(1,1,…,1)−m e_0 ∈ I`
is primitive in I, and C_h v−v=m(e_0−e_h). For a=v_L(m) and n>a let S send (z,w) to (z,w+π^(n−a)z v), and define B(h)=S A(h) S^(-1). Then:

1. S has determinant one and B is an exact determinant-one representation.
2. The first-column cross-block of B(h)−A(h) is π^(n−a)m(e_h−e_0); all other blocks vanish. Thus the complete marked tables agree mod π^n, and at any nonidentity h disagree mod π^(n+1).
3. Over the fraction field, the full H-action has no invariant vector in I: a fixed vector has all coordinates equal and their sum is m times that coordinate. Therefore the sole fixed line of A is R-hosted by the first basis vector, while that of B is S of that line. Any conjugator near the identity must send the first basis vector to a unit times (1,π^(n−a)v). Its lower block has valuation **exactly n−a**, since v is primitive. No conjugator can retain the next digit.

In particular H=(C_p)^b has exponent p but forces loss b digits over Z_p. This contrasts with [the exponent-priced existence lift in a common saturated commutative algebra](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cb4588e08166e1557f6df87b90b8a5a77040cc12/notes/exponent-priced-lift-for-marked-commutative-wild-arms.md): our two exact abelian families need not share a commutative matrix algebra. Within the same family each law is fully marked. In a ramified DVR the loss is v_L(m), not v_p(m).

## Independent existence versus relative uniqueness

For approximate A after trace averaging, the defect iteration generally supported here is n→2(n−a), requiring n>2a and retaining n−a. This note does **not** reduce that threshold: its averaging reindexes through exact multiplication in *both* lifts. Conversely arbitrary agreement beyond a does not imply that all higher digits agree in their original frames. The sharp regular examples have no scalar or polarization error at all; the information that was lost is the marked fixed-line origin. The source question is whether the released paired labels produce both a whole group law and a comparison of the retained coordinate frames. No assertion about the unreleased absolute geometry is made.