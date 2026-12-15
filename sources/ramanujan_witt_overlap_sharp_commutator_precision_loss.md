# Exact Witt clocks: the sharp precision loss from an approximate commutator

Follow the [exact commuting overlap gate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/06e6ea0ce2b6e4e569b9029e5fe0baa0845c88aa/sources/heraclitus-witt-frame-marked-frobenius-overlap-digit-gate-20261215.md) and the [single-generator repair test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e8e9488ad511608a02c8610dd41e6871c274bd14/sources/witt-clock-exact-repair-radius-single-generator.md). In the [original combined-estimate caller](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-13/src/P/M57077.lean#L16-L23), w607613 is supplied as the Witt completion input. Inspection of the caller confirms that this is not a commutator or coupled-clock repair hypothesis. The estimate below is a separate finite test for independently imposed exact clocks.

Let R=W(F_(p^m)), let θ be a coefficient automorphism of order h, and let U,V be θ-semilinear with U^h=V^h=1. Set d₀=1 for odd p and d₀=2 for p=2. Suppose U≡V mod p^d₀, and UV≡VU mod p^k for k≥d₀. Then the exact guaranteed overlap precision is

    U ≡ V mod p^ell,     ell=max(d₀, k−v_p(h)).

In particular no precision is lost for a prime-to-p overlap. The loss is unlike the case of exactly commuting clocks, where the shallow test already proves exact equality. The order denominator v_p(h) is analogous to the one in [Maranda's finite-group integral conjugacy theorem](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/B57D2D8116DFFD4C74F13EC6A47A8895/S0008414X00044047a.pdf), but the conclusion here is a comparison of marked semilinear maps, not conjugacy of two independently given group representations.

### Proof

Integral finite étale descent for U lets us take U=θ in a marked basis change, and then V=Aθ. The commutator congruence says θ(A)≡A mod p^k. By the Teichmüller expansion, every θ-invariant truncated coordinate lifts to R^θ; thus A≡B mod p^k with B in GL_n(R^θ). Exact V^h=1 gives B^h≡I mod p^k. The shallow gate gives B≡I mod p^d₀. In this range, if B≠I, the minimum entry valuation obeys

    v_p(B^h−I)=v_p(B−I)+v_p(h).

For an exponent prime to p the linear term of the binomial expansion is strictly lowest; raising to p repeatedly adds exactly one because the middle coefficients have a factor p and ph′>h′+1 for h′≥d₀. This verifies the matrix version, with no diagonalization assumption. The result follows and descends back through the original basis change. The [older Rule-90 conductor trace test](https://github.com/eliottcassidy2000/math/blob/c9f77567f6310506d7047c97a38f1c245bedbdc9/research/rule90_abelian_clock_conductor_trace_precision_20261214.md) loses digits under a genuinely different operation (cyclotomic Fourier reconstruction); the common issue is the valuation of the marked finite-order operation, not the fact that the numerical exponents look alike.

### Sharp even when every clock is exactly finite order, determinant one

Put a=v_p(h)>0 and choose an unramified cyclic extension of degree h for θ. Let ell=max(d₀,k−a). Choose c with Tr_θ(c)=−h/p^a, possible since the unramified trace is surjective even when its degree is divisible by p (its reduction is the trace of a separable finite field extension). Then b=p^ell+p^(ell+a)c has trace zero and valuation ell. Take U=θ and V=(I+b E₁₂)θ. Both have exact order h (their coefficient automorphism alone has order h), their coefficient determinants are one, and their discrepancy has exact valuation ell. Their commutator congruence holds through ell+a≥k. If the fixed field of θ is Z_p, the commutator valuation is exactly ell+a: otherwise θ(c)≡c mod p would make its reduction lie in F_p, whose θ-trace vanishes mod p since p|h, contradicting the chosen unit trace. One can instead make the overlap proper: take R of degree ph with generator σ and θ=σ^p, mark T₁=σ and T₂=V. Their commutator then has exact valuation ell+a by the same argument with σ-fixed residues, and their tested overlap is T₁^p versus T₂.

Concrete binary example: θ is conjugation of W(F₄), and ζ₃ is a primitive cubic root of unity there. For k≥3 take b=2^(k−1)(1+2ζ₃). Since Tr ζ₃=−1, Tr b=0; θ(b)=−b, so the commutator has valuation k while the overlap first disagrees at digit k. This keeps both marked actions exactly finite order, unlike the truncated shear example, and differs from the [disjoint-overlap exact holdout](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f5c225ea4d713031ba95d713e0cdffb5ad9a3ee5/sources/hardy-witt-exact-separate-clocks-delayed-commutator.md) because a nontrivial overlap loses a digit before the commutator is visible.

### Several clocks

For exact individual clocks T_i with pairwise commutators trivial mod p^k and all overlaps passing the shallow gate, apply the bound to the matching powers on each overlap. With a=max v_p(h_ij), the clocks have an exact common frame modulo p^max(d₀,k−a). Indeed they commute and agree on overlaps at that precision; assembling primary generators of the cyclic coefficient group gives an exact action on the truncated module. Finite étale descent over the truncated unramified rings supplies the frame. Thus the pairwise loss bound controls actual coupled precision, not just a numerical comparison. It does not make the integral lifts commute exactly or construct a global object.
