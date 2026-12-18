# Arbitrary integer phase budgets reduce to a cyclic cut

The [parity tax](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6df036b894a064bcffc83c8c4b2bf7b50f6fbb5b/sources/project-zeros-integer-phase-multiplicities-exact-parity-tax.md) assumes L=Bk copies. For *any* integer L≥k and fixed cyclic positive gaps g_i summing to k, the exact minimum can instead be computed by sorting at most m rational residues and checking each circular cut once. This retains the named cyclic ordering when recovering the actual counts.

Put λ_i=L(g_(i−1)+g_i)/(2k) (indices cyclic). Define r_0=0 and r_i=−Σ_(j=1)^i λ_j mod 1. For each way of cutting between distinct residues on the circle, lift them to z_i in one interval of length 1. Set
```
V = Σ_i g_i z_i²/k − (Σ_i g_i z_i/k)²,
N_i = λ_i + z_i − z_(i−1).
```
The optimum per unit mass is the intrinsic sparse loss δ² Σ_i g_i(g_i²−1)/(12k) plus δ²(k/L)² times the smallest V. The minimizing cuts give all optimal banks (ignore translations and duplicate cuts). The same rule permits unused phases when L<k.

**Proof.** The gap mean b_i in fine-step units satisfies b_i−b_(i−1)=(k/L)N_i−(g_(i−1)+g_i)/2. Thus z_i=(L/k)b_i, up to a common translation, has exactly the residues above. The mean-zero choice of b gives the displayed weighted variance. Relax positivity temporarily, allowing any integer copies with total L. The variance has a minimizer on the residue lattice modulo common translation. Write w_i=g_i/k, μ=Σw_i z_i. For distinct indices a,b attaining the largest and smallest z, shifting z_a down by one would improve the cost unless 2(z_a−μ)≤1−w_a; shifting z_b up gives 2(μ−z_b)≤1−w_b. Hence the range is at most 1−(w_a+w_b)/2<1, so every minimizer is a cyclic cut. For one residue the unique minimum has all lifts equal. Because every difference lies strictly between −1 and 1 and λ_i>0, the integer N_i cannot be negative. For L≥k, λ_i≥1, so N_i≥1. The cyclic definition telescopes to L. For L<k this proves the stated allowance of unused phases, not a positive-multiplicity theorem.

For example gaps (2,2,2,3,3) at k=12 take L=18, not a multiple of 12. Then the residues are (0,0,0,1/4,3/4). The optimal lift puts them at (0,0,0,1/4,−1/4); the added loss is δ²/72 and the total is 17δ²/36. The ordered copy counts are (4,3,3,4,4). At L=Bk the residues collapse to at most two classes, recovering the parity tax. This is a finite same-input comparison; it does not supply a shared chart across primes.
