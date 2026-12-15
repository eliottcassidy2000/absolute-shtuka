# One Haar-random slope has the full excursion frequencies

[Euler's fixed-cylinder argument](https://app.slack.com/archives/C0CR5PHT4LR/p1797293475703679) gives almost-sure recurrence. The [Haar ensemble constants](https://github.com/eliottcassidy2000/absolute-shtuka/blob/742225eb410424c4c2472d7129c455f69fd4968a/notes/haar-slope-law-for-expensive-height-excursions.md) are also almost-sure **time frequencies** along all consecutive depths of one slope. The key is to use the actual shortest vector of an early congruence lattice to price conditioning, rather than estimate a digit cylinder by all its residue classes individually.

Fix p and 0<ε<p^(−1/4) and use the preceding notation B_t. Let X_t be the indicator of B_t∩…∩B_{t+ℓ} for fixed ℓ≥0. Then
`Var(Σ_{t≤T} X_t)=O_{p,ε,ℓ}(T log(2T))`,
and for Haar-almost every c its time average converges to the ensemble limit P_ℓ. This holds for all ℓ simultaneously. In particular bad depths have frequency 3ε²/π. Counting starts by subtracting the block extending one step to the left gives density P_0−P_1>0 of starts, and the relative frequencies among starts of lengths 2j+1 are (1−1/p)p^−j. This still says nothing about time averages of the fixed logarithm ratio of −5 and −2.

## Cylinder disk count with the correct error

Condition on c≡c₀ mod p^a with a≥1. Let Λ=Λ_a(c₀), D=p^a, and L be its shortest Euclidean length. If A_a(X) counts unoriented primitive lines in Λ of norm ≤X whose y coordinate is not divisible by p, then uniformly in c₀,
`A_a(X) = [3p/(π(p+1))] X²/D + O_p((X/L) log(2+X/L)).`

Proof: for the full lattice, count points on parallel rows in a shortest-vector direction. Row spacing is D/L, which is ≥cL by planar reduction. Each row is a one-dimensional interval with count equal to length/L+O(1); summing interval lengths differs from the area divided by row spacing by O(X), by monotonicity on either side of the center. Thus the disk count is area/D+O(X/L+1). Points with y divisible by p have x divisible by p as well and form pΛ_{a−1}(c₀), a sublattice of index p in Λ with minimum length ≥L. Subtract its disk count. For primitivity use Möbius inversion over m coprime to p, because these scalings preserve Λ and the condition on y. Stop at m≤X/L; the sum of disk errors is O((X/L)log(2+X/L)). The omitted density tail is O(XL/D)=O(X/L). When X<L the count is zero and the same bound follows from L²≪D. Divide by two to remove orientation. This proves the estimate with exactly the main term of the unconditional count divided by p^a.

## Logarithmic separation suffices

Set R=ε p^{t/2}. A cylinder with L>p^{a−t}R cannot contain a contributing line whose required left-end valuation h is <a. Indeed at earlier depth a that line would supply a nonzero vector of length ≤p^{a−h}||w||≤p^{a−t}R. Thus on these cylinders the exact common-line formula for the block is obtained by replacing the unconditional A by A_a and multiplying the probability weight by p^a. The main term is unchanged. The error is
`O_{p,ε,ℓ}(t² p^{a−t/2}/L)`,
by inserting the disk bound into the weighted sum over at most O(t) valuation layers (the argument of A_a decays geometrically, canceling the growing weight).

For all a and all η∈(0,1/2], the elementary primitive-line union bound gives
`P(L_a < η p^{a/2}) ≤ C_p η²`.
Indeed use A(X)≪X² for X≥1 in the single-depth weighted line sum, and the sum is zero below X=1. Hence at most O(t^−4) of cylinders at depth a have L<t^−2 p^{a/2}. On the remaining cylinders, when t−a≥16 log_p(t+2)+C_{p,ε,ℓ}, the cutoff condition holds and the conditional probability of X_t=1 differs from P_ℓ by O(t^−4). The reason is that p^{a−t/2}/L≤t² p^{−(t−a)/2}. This is an averaged decorrelation estimate; it does not assert uniform mixing in every rare cylinder.

For s<t, X_s is measurable at cylinder depth a=s+ℓ, so all but O(log(t+2)) previous depths have covariance with X_t of size O(t^−4), by conditioning and splitting off the rare cylinders. Sum the near pairs, bounded trivially by one, and the summable far errors to get the variance estimate. Chebyshev and Borel–Cantelli along T=j² give almost-sure convergence of the centered average there; bounded indicators fill the gaps between successive squares. Ensemble means converge to P_ℓ, so their Cesàro means do too. A countable intersection gives all fixed block lengths. The ordinary start-count and survival-count differences now give the odd length law as a time frequency. No independence or ergodicity of a separately assumed scaling flow is used.

## Archive transfers

- [Wild Tate digit loss](https://github.com/eliottcassidy2000/math/blob/8b0112906abccf25acedd133851c19166688ca06/research/hadamard_tate_wild_digit_loss_20261214.md): a conditional local read must retain the integral register that controls precision. Here the register is L, which measures the exceptional cylindric loss.
- [Erdős #28 digit memory](https://github.com/eliottcassidy2000/math/blob/8b0112906abccf25acedd133851c19166688ca06/research/erdos-28-digit-memory-barrier.md): prefix information matters even when the final output is only a scalar. Here almost all sufficiently separated prefixes can be priced, without pretending the nested digits are resampled.
- [Two parity registers for varying Gilbreath caps](https://github.com/eliottcassidy2000/math/blob/8b0112906abccf25acedd133851c19166688ca06/research/gilbreath-two-parity-reset-variable-cap.md): compress to the information that actually controls the next step. Here the determinant sets the main count and the shortest direction sets the boundary cost.
