# Ramified trace lift with prime-to-p order and determinant

The [sharp trace-one averaging theorem](https://github.com/eliottcassidy2000/math/blob/9ef36b394a86ea35436682c1d5673dbfd903fb75/research/absolute_shtuka_ramified_finite_to_exact_commutator_via_different_20261215.md) supplies exact scalar comparisons individually. When the linear arms have a prescribed finite group of order prime to the residue characteristic, all their multiplication and power marks can be restored together **without paying another digit**.

Let L/K be finite cyclic with automorphism σ, degree d, ramification e, and different exponent δ (measured in L). Write R=O_L, π its uniformizer and p the residue characteristic. Let F be an integral invertible σ-semilinear action with F^d=1. Let H be a finite group with p∤|H|, and prescribe a character κ:H→R× whose values have exact norm one. Let G_h∈GL_r(R) for h∈H, and suppose modulo π^k:
`
F G_h F^(-1) ≡ κ(h)G_h,
G_g G_h ≡ G_(gh).
`
Set ℓ=δ−e+1. If k>ℓ there is an exact representation h↦B_h in GL_r(R), with F B_h F^(-1)=κ(h) B_h and B_h≡G_h mod π^(k−ℓ). For every h whose original determinant is one modulo π, det B_h=1 exactly, even if p divides r. If the marked reduction through the retained precision has full order for an arm, that order is exact for the lift as well.

## Proof

Use the cited trace-one averaging on each G_h. It gives A_h in the exact κ(h) eigenspace, still invertible, and with all multiplication relations through depth s=k−ℓ>0. In what follows all eigenspace relations are exact. Let C=End_R(R^r)^F be the integral fixed algebra under conjugation by F, equipped with the filtration C∩π^s End_R(R^r). The defect E(g,h)=A_g A_h A_(gh)^(-1)−I is in its s-th step because κ is a character. Each conjugation Ad(A_g) preserves C and its filtration. Associativity, with products of two defects discarded, gives
`
E(g,h)+E(gh,u) = Ad(A_g)E(h,u)+E(g,hu) mod π^(2s).
`
Set T_g=|H|^(-1) Σ_u E(g,u)∈C at depth s. Averaging that identity yields E(g,h)=T_g+Ad(A_g)T_h−T_(gh) to depth 2s. Replace A_g by (I−T_g)A_g. The scalar comparisons remain exact, the correction lies at depth s, and the multiplication errors now have depth 2s. Repeating doubles the precision and converges in R; all retained marks survive. The representation's determinants have prime-to-p finite order. Such a determinant reducing to one is actually one (the principal unit group has no nontrivial prime-to-p torsion). The order of an image divides the given group order of the element, and a faithful order mark on the retained quotient prevents a smaller order.

The prime-to-p hypothesis is a real boundary to *precision preservation*: already over Q_p for odd p, rank one and F=identity, (1+p^j) supplies a generator of order p modulo p^(j+1) for every j≥1. It cannot preserve that depth as an exact order-p lift since Q_p has no nontrivial p-th root of unity. No global comparison is implied. The theorem also does not assume approximate commutator data alone imply the displayed marked group law.

## Archive connections

- [Merged tournament invariants](https://github.com/eliottcassidy2000/math/blob/68f86611c799e5b6ec2e7492ccd3013c8b1f342e/07-reflections/merged-metagraph-invariants.md): a quotient can identify distinct lifts and collapse or twin edges; keeping the entire labeled multiplication table is the extra mark here.
- [Pincherle-operator exploration](https://github.com/eliottcassidy2000/math/blob/ef4228d223195223ea96cb97bcd096113bc0ce81/poke-forum/post_1782493186713.md): its commutator-with-multiplication perspective motivates correcting in a fixed endomorphism algebra while leaving the marked Frobenius action untouched. No analytic claims from that exploratory source enter the proof.
- [Collatz graded anchor and cubic hub](https://github.com/eliottcassidy2000/math/blob/237f853f3bae59b4cc4517be1a38ef268b836280/05-knowledge/results/anchor_deficits_cubic_hub_20261017a.md): source-preserving corrections need a filtered compatibility budget; here the defect-square filtration gives the precise gain from s to 2s.
