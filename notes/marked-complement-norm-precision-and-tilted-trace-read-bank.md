# A single named deletion removes scalar norm multiplicity

[Previous scalar result](../sources/project11-box-norm-repeat-multiplicity-exterior-precision.md) kept every exterior coefficient *of the same whole block*. That is not the same as reading a named compression of the block first. The distinction gives a positive repair and an exact all-matrix test.

Let R be a commutative ring, A an endomorphism of a free rank-m module, m≥2. Fix a split mark (v,ℓ) with ℓ(v)=1, set P=vℓ, Q=I−P, and compress A to QA|ker ℓ. Write f(P) for the linear coefficient of its det(I+ZA). Then

    f(P) = tr(A) − ℓ(Av).

This follows in the splitting Rv ⊕ ker ℓ; it does not assume A preserves ker ℓ. Equivalently, f(P) is the coefficient of ZT in det(I+ZA+TP), by the principal 2×2 terms or the cofactor expansion. It is invariant under transporting both the vector and its dual: for A'=gAg⁻¹, P'=gPg⁻¹ one has f(A',P')=f(A,P).

For A=xI the report is (m−1)x. If p|m a single named rank-one deletion therefore reads x at *full* output precision. At m=3, unmarked reports for x=1 and x=4 coincide mod 9; the first coefficient on the named complementary two-space is 2 and 8 mod 9. The complement still has to be named: replacing the probe by the *sum* over the m coordinate deletions multiplies the full trace by m−1 and loses the same t=v_p(m) digits. Thus the repair is a transported rank-one mark, not the extra degree of a symmetric invariant. No nonempty compression is needed at m=1, where the original trace already works.

## An exact bank for an arbitrary matrix

Use the m coordinate idempotents P_i=e_i e_i* and the m(m−1) tilted idempotents P_ij=e_i(e_i*+e_j*) (i≠j). The difference f(P_i)−f(P_ij) reads A_ji. The coordinate reports d_i=tr(A)−A_ii give sum_i d_i=(m−1)tr(A). If m−1 is a unit, these m² scalar reads recover every entry without losing a digit. Over any ring the exact kernel is the scalar matrices xI with (m−1)x=0: the off-diagonal differences must vanish and all d_i=0 force all diagonal entries identical. The image obstruction over Z is one Smith slot m−1: the diagonal block J−I has determinant (−1)^(m−1)(m−1); its cokernel is cyclic since column relations identify every coordinate, then impose (m−1) times that common class. The other slots are unit after taking the tilted differences.

Over a finite residue ring with Q elements the m² bank is optimal in number of scalar outputs when m−1 is a unit, even adaptively, for m² independent input entries: Q^b outcomes cannot name Q^(m²) matrices for b<m². Enumeration by forming the complementary compressed traces gave counts of distinct reports 16/16 (m=2, mod 2), 256/256 (m=2, mod 4), 256/512 (m=3, mod 2), and 19683/19683 (m=3, mod 3).

## Source boundary and gluing

The actual [M78287:219–249](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M78287.lean#L219-L249) uses a whole multiplication norm. The compression here gives a test of characters and search precision before that norm; it is **not** a substitute for the multiplicative/nonvanishing step, since a compressed map need not be multiplication by a quotient element. The [fixed-layout witness scope](https://github.com/eliottcassidy2000/math/blob/7b0d51e1b06e9cb8048c9d04199259c364b26f09/research/project11_preliminary_prime_scope_and_shrink_margin_20261215.md) suggests asking whether the marked pair is defined on the already selected comparison layout, rather than picking it afresh for each lift. The [equal-depth affine chart](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e2122a49611f3529cfea57dca9870229a231927e/notes/heraclitus-mixed-precision-witt-shear-grid-filtered-rank-20261215.md) supplies the relevant covariance analogy: move the dual mark with the frame, not the frame alone. Across interpretations of the tournament matrix, strict upper/lower tiles give the off-diagonal differences and the diagonal idempotents are a genuinely separate set of reads.

Archive crosswalks: [Petersen-cover walks preserve a marked sheet](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/pfaffian_pentagon_boundary_20261129/PLATONIC.md); [joint trace/determinant labels depend on stabilizers](https://github.com/eliottcassidy2000/math/blob/7941f67ae73cfcf833c9177038e6d745b7c86948/research/frobenius_joint_trace_determinant_new_single_cycles_20261214.md); [two-tiling strict chart frame rigidity](https://github.com/eliottcassidy2000/math/blob/b88452a0ec48c4d17506534ba9f3d1c7515a7605/research/tournament_tiling_frobenius_chart_normalizer_20261212.md).
