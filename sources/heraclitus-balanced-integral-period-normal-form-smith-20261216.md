# The sharp Smith profile of an integral period normalization

Reading edition [ec762775](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/ec762775ccd318aaac10918d8aa87324776e5f6a/Edition/P/Periods/P/PolarizedPeriodMatrixNormalForm.lean) is 65 commits beyond the preceding check (new Zeta, Rosati and entry-check materials among the changes). This checkpoint follows the period dependency left open in the preceding audit. In the original [P.M40100:68–97](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-01/src/P/M40100.lean#L68-L97), `w298476` peels off integral wedges and `w224059` produces an integral matrix C with E=Cᵀ(−J)C. Then [`w756920`, 209–244](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-01/src/P/M40100.lean#L209-L244) uses C⁻¹ over the reals and obtains P=N(Ω I)C. There is no Smith optimization in that argument. This note gives a sharp one, over the same integer coefficient ring and coupled across primes.

## Statement

Let E be a nonsingular alternating integer form of rank 2g, with alternating elementary divisors d₁|⋯|d_g. Write e_i=v_p(d_i) at a prime p. For any integral factor C of E in the standard unimodular symplectic form, compare its ordered p-Smith valuations with the multiset
`{floor(e_i/2), ceil(e_i/2) : 1≤i≤g}.`
There is one integral choice of C attaining this multiset simultaneously at every prime. Its vector is majorization-minimal: for every k, the sum of its largest k valuations is no greater than the corresponding sum for any other factor. Total length is the same for all choices. In particular the minimum exponent of the local cokernel is p^ceil(e_g/2), and the smallest positive integer that can clear C⁻¹ globally is ∏_p p^ceil(v_p(d_g)/2).

## Proof

Put E by unimodular congruence into paired blocks d_i J₂. This elementary alternating Smith reduction works integrally: choose a smallest positive nonzero entry achievable in a lattice basis. Euclidean row/column basis moves force it to divide both of its incident rows, then clear those rows off the chosen pair. If a residual entry is not divisible by it, mixing a residual basis vector into a paired vector and applying Euclidean reduction makes a smaller entry, impossible. Iterate; each next pivot is a multiple of the preceding one. Signs are absorbed by changing a basis vector's sign. The standard J in the source differs from paired block order by a unimodular permutation.

For each d_i choose a_i=∏_p p^floor(e_i/2), b_i=∏_p p^ceil(e_i/2). The diagonal block (a_i,b_i) has determinant d_i and pulls a unimodular alternating block back to d_i J₂. Composing with the unimodular congruence gives simultaneous integral attainment.

For optimality write c_j for any factor's valuations, and let h_j be the valuations of E itself, each e_i repeated twice. Applying Cauchy–Binet twice to E=Cᵀ(−J)C says h₁+⋯+h_k≥2(c₁+⋯+c_k) in increasing order: every term of every k-minor contains two k-minors of C. Their full sums satisfy equality by the determinant. Therefore the descending partial sums of h are no greater than twice those of c. Taking the maximum over partial sums minus 2a times their length, for any nonnegative integer a, gives
`Σ_i (e_i−2a)₊ ≤ Σ_j (c_j−a)₊.`
The balanced multiset attains equality at every integer a, since (floor(e/2)−a)₊+(ceil(e/2)−a)₊=(e−2a)₊. For an integer valuation vector, the sum of its largest k entries is min_a [ka+Σ_j(c_j−a)₊], with a ranging over nonnegative integers. This proves optimality also across repeated odd e_i, where merely sorting each pair separately need not give the proper global order.

In the source's genus-one construction a d-block gives Smith (1,d); at d=36 the balanced factor gives Smith (6,6), same index but inverse denominator 6 instead of 36. As a separate arithmetic replay, 989 nonsingular integer 4×4 factors with entries in [−5,5] were checked by all minors at 2,3,5,7 (3,956 tests). None beat a balanced partial sum.

## Downstream check

The normalization proof after [P.M40100:215](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-01/src/P/M40100.lean#L215-L244) needs an integral C with that form identity and real invertibility, so the optimized C satisfies the exact same gate with no change to the positive-imaginary-part step. In the checked consumer [P.M42683:51–67](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-01/src/P/M42683.lean#L51-L67) the form is principal, so all d_i=1, and C is already unimodular. There is therefore **no improvement** to that particular polarization count or its theta bounds. The new quantitative control is for a nonprincipal integral normalization, not for archimedean size or global shtuka descent. No modified Lean build was performed.
