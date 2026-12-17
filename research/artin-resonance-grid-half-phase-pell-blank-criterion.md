# A Pell-level split in the shrinking cosine half-grid window

Consider the exact two-bin cosine resonance experiment with independent variance-one noise plus a common offset. Let the cutoff be Ω_N=2πN/h, with allowed integer resonances j≥N. As in the existing [two phase laws](https://github.com/eliottcassidy2000/math/blob/972ec3a0f827db97c847ab40f6f25dda209066cb/research/hardy-artin-resonance-grid-no-blank-half-and-phase-law.md), assume B is comparable to N² and Bλ=3+O(B⁻¹). Let θ={√2 N}; here consider the previously excluded shrinking window θ=1/2+O(N⁻¹).

Define

    P_N = (2 floor(√2 N)+1)² − 8N²,       Γ = γ h²/(2π²),

where γ is the positive cosine moment determinant ratio in the [finite-cutoff calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9f5665d90ee2ecc1e86f63e8361cdb07195576b0/research/artin-stieltjes-finite-frequency-shift-of-blank-threshold.md). In this window P_N is a bounded integer, congruent to 1 mod 8. For every level separated strictly from 3+Γ, the optimal physical blank count z obeys:

    P_N < 3+Γ:       z = B/(3√2 N) + O(1);
    P_N > 3+Γ:       z = O(1).

The bounded side is not asserted to be exactly zero. Equality of the levels is not decided here. All statements are for the discrete scalar resonance experiment, not arithmetic correlation.

## Sign of the two-bracket comparison

Use x=(N/j)², and let U and L be the two x-brackets around 1/2, with U>L. In the normalized exact moment basis write F₀=x+O(Ω_N⁻⁴), F₁=x²−γ Ω_N⁻² x³+O(Ω_N⁻⁴), with derivative control. The relevant contact function is

    H(x)=F₀(x)F₁(1)−F₁(x)F₀(1)
        =x(1−x)[1−γ Ω_N⁻²(1+x)] + O(Ω_N⁻⁴).

Its unique maximum near 1/2 is at x*=1/2−γ/(8Ω_N²)+O(Ω_N⁻⁴). Write s=1/(√2 N). The brackets are U=1/2+θs+(3/2)θ²s²+O(s³) and L=1/2−(1−θ)s+(3/2)(1−θ)²s²+O(s³). Since N(θ−1/2)=−P_N/(8√2)+O(N⁻²), their midpoint minus x* is

    (3+Γ−P_N)/(16N²) + O(N⁻³).

The cubic derivative of H is O(N⁻²), so the sign of H(U)−H(L) is the opposite sign, with absolute gap of order N⁻³ when the level is separated. The number-theoretic input here is exact; a sign test on θ−1/2 alone loses the midpoint curvature and the Stieltjes shift.

## Bounded side

When P_N>3+Γ, take the dual function h_dual with values −1 at both brackets and +1 at 1. The interpolation matrix has a nonsingular limit after replacing the two bracket evaluations by one value and a divided difference. Write

    h_dual=q₀+(1−q₀)F₀/F₀(1)−D H,    D=8+O(N⁻¹).

The two bracket values imply 1−q₀ = D F₀(1)[H(U)−H(L)]/[F₀(U)−F₀(L)] = (P_N−3−Γ)/N²+O(N⁻³). Thus q₀<1. The function is strictly convex and bounded by one in magnitude on the grid with the blank, as in the opposite-phase proof. The exact constrained relaxed quotas with no physical blank are positive: for c=Bλ, the required mean F₀(x)/F₀(1) among its interior reads is (c−q₀)/(c+q₀)=1/2+O(N⁻²), strictly between the bracket values; the endpoint count is (B−q₀/λ)/2. These conditions make the information matrix send the dual vector to a scalar multiple of the target.

Normalize information by S=B+1/λ. Rounding the relaxed signal quotas costs O(B⁻²) in normalized variance, because the dual is of constant absolute value on active signal sites and the limiting information matrix is nonsingular. A design using z physical blanks loses z(1−q₀²)/S in the dual quadratic form. The same Cauchy–Schwarz bound as in the opposite-phase proof therefore costs at least a constant times z/(BN²), yielding z=O(1).

## Burst side

When P_N<3+Γ, H(L)>H(U). Strict concavity of H for large N then gives the exact grid maximum at L. The free augmented dual is h_dual=1−2H/H(L). Its active set is {0,L,1}, and the relaxed physical blank fraction is positive: the free normalized effective blank weight is (1−F₀(L)/F₀(1))/2, so the physical count is B/(3√2 N)+O(1). The virtual blank consumes 1/λ effective observations as usual.

For clarity, the passage to integer physical reads does not assume the optimum duplicates only those three sites. Round that relaxed budget at the three named sites, with O(B⁻²) cost in normalized variance as above. Any optimum converges as a normalized design to the unique critical monomial design: take a subsequential weak limit, use lower semicontinuity of extended variance, and compare with the rounded trial. Here the grid is viewed in the compact x interval with its genuine blank. Hence its information matrix converges to the positive definite critical matrix, and its own dual vector converges to the corresponding nonzero critical dual vector. The latter response is positive and has negative derivative in a fixed neighborhood of x=0. For all sufficiently large N the same holds uniformly when moving one physical near-zero positive read to 0: its change to normalized information is O(B⁻¹), keeping the inverse close. The variance derivative is the negative product of the response and its derivative, up to a positive constant. Thus the move would strictly improve the variance; an optimum has no near-zero positive reads that could masquerade as blanks.

At U the relaxed dual has squared slack of order N⁻³; at all other sites bounded away from zero, except {L,1}, the slack is at least order N⁻². This follows from strong concavity around the brackets, their adjacent-grid spacing of order N⁻¹, and the nonzero endpoint slope at 1. The dual quadratic bound and rounding comparison then force mass O(N⁻¹) at U and mass O(N⁻²) elsewhere off contact. Let M be the normalized optimum information and q the relaxed unit-contact dual vector. The exact Cauchy–Schwarz defect says that for α=(bᵀq)/(qᵀMq),

    (b−αMq)ᵀ M⁻¹ (b−αMq)
      = bᵀM⁻¹b − (bᵀq)²/(qᵀMq) = O(B⁻²),

where b is the moment target in augmented coordinates. Thus its offset and first-regressor residuals are O(B⁻¹). Merge the mass at U into L: its contribution to those two equations changes by O(N⁻²), because its mass is O(N⁻¹), its signed response differs from the one at L by O(N⁻³), and its first-regressor value differs by O(N⁻¹). The other off-contact sites also cost only O(N⁻²). The total mass and the two approximate moment equations on {0,L,1} now determine their quotas up to O(B⁻¹) in normalized mass, since the limiting three-site matrix is nonsingular. In particular the actual physical blank count differs by O(1) from the relaxed value.

## Two explicit unbounded subsequences

For u=h=1 the earlier determinant computation gives γ=245/9, so 3+Γ is strictly between 4 and 5. Multiplication of a+N√8 by 3+√8 preserves a²−8N²; starting at 1+0√8 gives level P_N=1 infinitely often, and starting at 3+0√8 gives level 9 infinitely often. For large N the odd a is the marker 2 floor(√2 N)+1 in each case. Both subsequences approach θ=1/2 **from below**: level 1 has the square-root blank burst, whereas level 9 has at most a bounded number of blanks. Thus even within one side of the half-grid phase, the shrinking window separates into genuinely different arithmetic levels.
