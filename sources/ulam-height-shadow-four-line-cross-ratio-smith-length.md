# What the Ulam height forgets: a four-line cross-ratio test

Source: [CP-108, *Two height laws for shtukas over Spec Z*, pinned TeX](https://github.com/JoseBrox/Absolute-shtukas-reverse-engineering/blob/cfdeba9040f1c585722c84ce6d0e01833cf04a0f/research/intrinsic-comparison/ulam-height-laws.tex), especially the shift-allocation formula and the separate discussion of replication for arbitrary matrix tests. This is a finite comparison of observations, not a model of the full Ulam axioms or an identification with the auxiliary object in Lean.

## The exact finite observation

For labeled spanning vectors v_i in K^r with deterministic scores t_i, take the one-step flag full at thresholds ≤ t_i, zero above t_i. Put w_i=t_i+β_i. Then the integrand's rank at b is rank{v_i : w_i≥b}, and the centered integral J(β) is the maximum of Σ_{i in B} w_i over matroid bases B. In fact, scanning by decreasing weight, insert each vector that increases rank. The count of inserted vectors up to any threshold is exactly the rank there. Integrating this count with the prescribed constant subtraction gives the sum of the inserted weights; every other basis has at most that count at each threshold. In particular J sees exactly the labeled matroid: to read the rank of a subset S choose w_i=1 for i in S and 0 otherwise.

The loss persists if the scores are jointly distributed independently of the choice of representation, using one common score model over which ranks are integrated. For example, one common random shift merely shifts all weights and adds r times its mean. In contrast, CP-108's arbitrary scalar-matrix expressions are a strictly richer set of observations; this result does not assert indistinguishability for those.

## Two configurations with the same shadow at every prime

Take the four primitive columns (1,0),(0,1),(1,1),(1,x) for x=3 and x=9. Over Q each gives the uniform rank-two matroid on four elements. Over F_2 only labels 3 and 4 coincide; over F_3 only labels 1 and 4 coincide; and at every other prime all four lines are different. Indeed, the only potentially nonunit determinants are x and x−1, which have the same prime supports for x=3 and x=9. Thus all subset ranks, and hence every deterministic shifted height with matching marks, agree over Q and every F_p. The reductions are defined over the prime field, so extending the field and testing Frobenius invariance on these incidence ranks adds no information.

Yet the two labeled configurations over Q are not projectively equivalent: a projective transformation fixing the first three lines is the identity and x differs. Even unlabeling does not identify them: the six transforms of 3 under permutation of four points are 3, 1/3, −2, −1/2, 3/2 and 2/3. This is the first possible number of distinct lines for such a projective obstruction, since a projective frame of three distinct ordered points of P^1 is unique up to projective transformation.

A single normalized Smith-length test separates the two. The two-column matrix [v_1 v_4] has Smith factors (1,x); modulo 9 its cokernel has size 3 for x=3 and 9 for x=9. Equivalently the truncated valuation min(v_3(x),2) reads 1 vs 2. Modulo 4, the pair (v_3,v_4) [subscripts here are column labels] similarly separates them via x−1. No collection of the stated observations modulo primes alone separates them.

## The exact depth information needed in the rational four-line model

For any marked quadruple of distinct rational lines, normalize the first three to slopes 0,∞,1. The remaining slope λ is a rational cross-ratio. Suppose one is given all prime-by-prime pair-determinant valuations in a rational chart, for any fixed nonzero rational representative of each line. Write Δ_ij=det(v_i,v_j). The formulas λ=Δ_14 Δ_23/(Δ_13 Δ_24) and 1−λ=Δ_12 Δ_34/(Δ_13 Δ_24) follow after normalizing (the second also follows from the Plücker relation). Rescaling any individual representative cancels from these ratios. Thus the pair data give all valuations of λ and 1−λ, hence |λ| and |1−λ| by prime factorization of rationals. Their sign ambiguity disappears: λ=(1+|λ|²−|1−λ|²)/2. This recovers the labeled projective class. For integral primitive representatives the second Smith exponent of a full-rank pair is its determinant valuation, since at least one entry is a p-adic unit.

Dictionary: shifted height → matroid rank; reduction rank → zero/nonzero of each minor; pair Smith lengths → magnitudes of the two Plücker ratios; the Plücker relation → the missing sign over Q. Neither descent in the full Ulam definition nor existence of a source-selected comparison chart follows.

Replay: evaluated all 16 subset ranks for both configurations for each of the 168 primes ≤997, and checked the mod-9 and mod-4 lengths separately. The determinant argument above handles every prime.
