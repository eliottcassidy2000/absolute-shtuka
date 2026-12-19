# A coprime marked orbit kills the generic projective scalar obstruction

The [unramified permutation criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f1dad5692417b6a4061e9e1f23c23c69cc6bad33/research/weil-unramified-projective-descent-with-permuted-labels.md) has no residual unit cocycle because norms of units are surjective there. The [quadratic swapped-board example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bea9fc3f492daa8a5a1977baca21fb4b3271d217/research/quadratic-swapped-board-norm-descent-and-minimum-lattice-motion.md) shows why generic field descent can be nontrivial with only even orbits. There is a direct certificate independent of ramification: any **odd marked orbit** kills the generic scalar obstruction in rank two. More generally, in rank r it suffices that r and the sizes of the marked orbits have greatest common divisor one.

## Statement and proof

Let L/K be finite Galois, with group Γ. Assume that compatible generic projective maps g_σ∈PGL_r(L) realize prescribed permutations of a marked set of lines under the semilinear operation g_σ σ. Assume g_σ σ(g_τ)=g_(στ); in rank two with at least three distinct marked points this follows automatically by uniqueness when the permutations form a group action. Pick lifts A_σ∈GL_r(L), so
```
A_σ σ(A_τ) = c_(σ,τ) A_(στ).
```
Taking determinants shows that the multiplicative coboundary of d_σ=det A_σ is c^r.

For each line i of a given orbit of size m, fix a nonzero representative v_i. Write A_σ σ(v_i)=a_(σ,i) v_(σ·i), with scalars a_(σ,i)∈L×. Comparing two successive operations gives
```
a_(σ,τ·i) σ(a_(τ,i)) = c_(σ,τ) a_(στ,i).
```
Multiplying over the whole orbit, its scalar product b_σ=prod_i a_(σ,i) has coboundary c^m. If gcd(r,m_1,…,m_j)=1, choose integers u,v_j with u r+Σ v_j m_j=1. The product d_σ^u prod_j b_(j,σ)^(v_j) has coboundary c itself. Dividing A by these scalars leaves a genuine GL_r cocycle; ordinary vector-space Galois descent supplies the generic frame. No classification of local Brauer classes is needed.

If the original projective maps are integral and the points are marked by primitive vectors over a valuation ring, all of d_σ and the a_(σ,i) are units. The same proof then kills the scalar cocycle **by units**. This is still not, by itself, integral descent in a ramified extension: a genuine integral semilinear action need not arise by base extension there. The statement removes the scalar obstruction only. In the unramified case, finite étale module descent supplies the integral step as in the first source.

In rank two, any odd orbit (including one fixed labeled point) suffices for the scalar step, while orbit sizes (2,2) cannot remove a norm obstruction by this argument. In higher rank several distinct orbit sizes can work together even if none alone is coprime to r; for instance r=6 with orbit lengths 2 and 3. This uses the [marked versus unmarked atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/weil-foundations.md), [observer boundary register](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/hardy-cross-session-index.md), and [wild fixed-jet distinction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1c27c9bf8aac77bd418bfd0f77e4fa871187293c/research/heraclitus-ramified-projective-descent-wild-fixed-jet.md). It is a local or generic projective statement with one common semilinear action, not a construction of an absolute shtuka.
