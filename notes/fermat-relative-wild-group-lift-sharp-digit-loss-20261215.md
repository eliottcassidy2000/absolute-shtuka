# Relative wild-group rigidity: the exact price of conjugating two lifts

The [whole marked-group lift](https://github.com/eliottcassidy2000/absolute-shtuka/blob/23790d2a7b72788fa9e679d6ec88fbfffcef33ca/notes/ramified-trace-lift-preserves-prime-to-p-group-relations.md) asks for existence of an exact multiplication table. A different reverse-engineering question is whether two *already exact* lifts of one finite view use the same coordinate frame. For that problem the sufficient threshold is **n>v_L(|H|)**, not twice that. The precise unavoidable loss is **v_L(|H|)**, even for determinant-one cyclic families. This is the elementary averaging form of relative integral-representation rigidity; its classical setting is [Maranda's integral representations](https://www.cambridge.org/core/journals/canadian-journal-of-mathematics/article/on-adic-integral-representations-of-finite-groups/B57D2D8116DFFD4C74F13EC6A47A8895). We do not claim to improve the sufficient existence threshold for approximate group laws.

## Frobenius-marked upper bound

Let R=O_L, uniformizer π, F an exact invertible semilinear action on R^r, and A,B two exact representations H→GL_r(R) of a finite group. Suppose their linear arms have the same exact scalar comparison
`F A_g F^(-1)=κ(g)A_g,    F B_g F^(-1)=κ(g)B_g.`
If A_g≡B_g mod π^n for all g, put a=v_L(|H|), n>a. The single average
`U=|H|^(-1) Σ_(g∈H) B_g A_g^(-1)`
commutes with F (the two scalar factors cancel), is integral and congruent to I mod π^(n−a), and satisfies B_h U=U A_h by reindexing g→hg. In particular U is invertible. No trace-one average, different charge or nonlinear step is needed because both inputs are already exact. If two independent existence lifts preserve the same original observations through n digits, this relative step can be applied to their common precision, not the larger precision of either chart in isolation.

If a determinant-one conjugator is additionally needed, det U lies in the F-fixed units; when n−a>v_L(r)+v_L(p)/(p−1), a fixed scalar rth root of its inverse restores determinant one, preserving at least n−a−v_L(r) digits. This is a sufficient bound for a further target, and is not needed for the sharpness example.

## Full loss is attained for every odd prime power

Work over Z_p first; the same algebra works over any complete mixed-characteristic DVR with trivial F. Take H=C_m, m=p^b odd, and let C cyclically permute the standard m coordinates of R^m. Its invariant augmentation lattice I={sum of coordinates zero} has rank m−1. Define A on R⊕I by A(g)=diag(1,C|_I), determinant one. The vector
`v=(1,1,…,1)−m e_0 ∈ I`
is primitive in I, and Cv−v=m(e_0−e_1). For a=v_L(m) and n>a let S send (z,w) to (z,w+π^(n−a)z v), and define B(g)=S A(g) S^(-1). Then:

1. S has determinant one and B is an exact determinant-one representation.
2. B(g^j)−A(g^j) is zero off the first-column cross-block and that block is π^(n−a)m(e_j−e_0). Thus the complete marked tables agree mod π^n, and at the generator disagree mod π^(n+1).
3. Over the fraction field, C has no invariant vector in I: a fixed vector has all coordinates equal and their sum is m times that coordinate. Therefore the sole fixed line of A is R-hosted by the first basis vector, while that of B is S of that line. Any conjugator near the identity must send the first basis vector to a unit times (1,π^(n−a)v). Its lower block has valuation **exactly n−a**, since v is primitive. No conjugator can retain the next digit.

For even m the same witness works unconstrained; to impose determinant one add a common one-dimensional sign representation g↦−1 alongside I. The total determinant is then one; the sign line creates no new fixed vector in characteristic zero and does not change the argument. Thus the full a-digit loss is not a peculiarity of odd residue characteristic. In a ramified DVR the invariant scale is π^(n−v_L(m)), not n−v_p(m).

## Independent existence versus relative uniqueness

For approximate A after trace averaging, the defect iteration generally supported here is n→2(n−a), requiring n>2a and retaining n−a. This note does **not** reduce that threshold: its averaging reindexes through exact multiplication in *both* lifts. Conversely arbitrary agreement beyond a does not imply that all higher digits agree in their original frames. The sharp cyclic examples have no scalar or polarization error at all; the information that was lost is the marked fixed-line origin. The source question is whether the released paired labels produce both a whole group law and a comparison of the retained coordinate frames. No assertion about the unreleased absolute geometry is made.