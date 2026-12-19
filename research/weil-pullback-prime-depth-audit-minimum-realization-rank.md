# Exact rank cost of independent prime-by-depth pullback flags

The one-depth block behind the [rank-one edit bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/017ebd44441321a24a15c02355adaab0ef9a28fa/research/weil-pullback-one-digit-edit-depth-bound.md) can encode a flag at one prime and one precision: change (t,t) to (t−1,t+1), and the correction rises by one only at depth t. This observation gives the **minimum** ambient rank for a whole independent board, even allowing different depth budgets at different primes.

Fix finitely many primes p and for each p finitely many positive depths h with integral capacities b_(p,h)≥0. Ask for a family of square, full-rank integer joint banks in one common rank, with fixed separate integer Smith lists and fixed joint determinant, whose clipped correction relative to a designated baseline can independently rise by any integer 0,…,b_(p,h) at every named (p,h), and nowhere else. Put B=max_p Σ_h b_(p,h). Then the least possible common rank is **2B**.

## Lower bound from the inverse clipping map

For nonnegative exponents a_i let E(h)=Σ_i min(h,a_i), E(0)=0. For h≥1, the multiplicity of exponent exactly h is
```
m_h = 2 E(h) − E(h−1) − E(h+1).
```
The separate lists are fixed, so increasing the correction by b at just h means decreasing joint E(h) by b while keeping its neighboring readings fixed. This decreases m_h by 2b. Such a bank must exist for each single cell independently of the others; the baseline thus has at least 2b_(p,h) factors of exponent h for every marked h at p. These occupy different Smith factors at that prime. Summing gives ambient rank at least 2Σ_h b_(p,h), and taking the maximum proves the bound. It applies even if allowable couplings are not block-diagonal.

## Construction attaining it without summing across primes

Use B two-dimensional blocks. At each p put each depth h in exactly b_(p,h) slots, using zeros for padding. Different primes may put unrelated depths in the same block. If slot j has local depths t_(p,j), put N_j=Π_p p^t_(p,j). In block j use
```
F_j(x,y)=N_j x,    G_j(x,y)=c_j x+N_j y.
```
The separate maps F and G restricted to its true kernel have fixed lists. The joint determinant is Π_j N_j². In the baseline choose c_j=N_j. To turn on a chosen flag in block j at prime p with t_(p,j)>0, divide c_j by p exactly once; leave the other exponents alone. Then the two joint local exponents at p are (t,t) or (t−1,t+1), respectively. This changes only the clipped reading at h=t, and makes that cell's correction larger by one. Choosing the required number of its b slots realizes every amplitude. There is no new defect at primes outside the board.

Thus the simultaneous cost is a maximum, not a sum over primes. For example capacities totaling three at one prime and two at another need six directions, not ten. The [asymmetric marked-minor ledger](https://github.com/eliottcassidy2000/absolute-shtuka/blob/076521e4395997735820174275709c6d07f8d7b3/research/hadamard-mixed-minor-ledger-asymmetric-pullbacks.md), [fixed-register atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/weil-foundations.md), and [observer catalog](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/hardy-cross-session-index.md) distinguish a scalar-length interrogation from inspection of the full overlap map. This is a sharp integer lattice realization, not compatibility of independently specified Frobenius operators.
