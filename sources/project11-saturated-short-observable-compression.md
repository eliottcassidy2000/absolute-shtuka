# One short square compression preserves the marked evaluation denominator

[Euler's observable-precision formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fc17d8586341b020e0b0aeb2bda0b8c34992f142/notes/project11-observable-kernel-precision.md) uses the rationally induced map on the saturated image of a marked equalizer. The [short common kernel-lift construction](https://github.com/eliottcassidy2000/math/blob/023e390d27c9fcdcf0ac384ed78ae1420624ad30/research/project11-post-factor-short-common-kernel-lift.md) needs constant rank of the original map at the selected primes. For the observable alone, one can instead mix on the two **saturations**. This gives an exact compact determinant certificate even when the original map drops rank at every marked prime.

Let A be an integer m by n matrix of rational rank r>0 and L an integer output matrix with L annihilating ker_Q(A). Fix k distinct primes all >k. There are integer matrices D of size r by m and T of size n by r, having nonnegative coefficients of total at most k per row of D or column of T, such that B=DAT is invertible over Q and, simultaneously at the marked primes:

1. B has the same r finite Smith exponents as A.
2. With F=LT and Δ=det(B), the exact extra digits for the named observation are
```
δ_p = v_p(Δ) − min(v_p(Δ), min_entry v_p(F adj(B))).
```
The same formula row-by-row gives the optimal budget for each independently named scalar output. At unmarked primes the displayed denominator may overestimate the loss. If |A_ij|≤H then |Δ|≤r!(k²H)^r, but the smaller common denominator after cancellation is what matters. No improvement of the witness tuple's precision is implied.

## Proof

Let U be an integral basis matrix for the saturated column space and V an integral row basis of the saturated row space. Both inclusions are primitive, so each has rank r after reduction at every prime. Choose integral left and right inverses for these inclusions (the quotients are free). It follows that A=U B₀ V for an integral r by r matrix B₀ invertible over Q. Since L vanishes on the rational kernel, its rows lie in the same saturated row space, so L=W V for an integer W.

Apply the [ordered annihilator mixer](https://github.com/eliottcassidy2000/math/blob/023e390d27c9fcdcf0ac384ed78ae1420624ad30/research/project11-post-factor-short-common-kernel-lift.md) to Uᵗ and V, independently. This finds D and T of the claimed coefficient sums such that DU and VT are invertible over Z_p at all selected primes. The space where that lemma needs constant rank is now the saturation, not A itself. The new matrix B=(DU)B₀(VT) has exactly the local Smith data of B₀ and therefore the finite local Smith data of A, since U and V can each be completed to an integral basis.

On the original saturated column basis the transfer is W B₀⁻¹. In the compressed coordinates it is
```
F B⁻¹ = W B₀⁻¹ (DU)⁻¹ = F adj(B)/Δ.
```
Right multiplication by a p-adic unit matrix preserves the least scalar denominator, separately for every output row; this proves the equality of observable precisions. For one output the denominator can also be computed by the gcd of the full-size minors of B with those obtained by replacing one row by F, by Cramer's rule. A rank drop by itself does not imply any loss.

## Source boundary

In the [Project 11 reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/efefbbd2a8412928ebe6e649964f1e05a4f5bcb9/Integration/Vanishing.lean), nullFiltration quantifies membership in each factor subspace, but the displayed conclusion of PrimeSelectionBound tests evalWitt on F, not the individual coefficient witnesses furnishing those inclusions. Thus output-only compression targets the conclusion, once a common marked equalizer really presents the memberships and the claimed evaluation kills its rational kernel. This does not produce that common integral Witt menu, establish rational kernel annihilation at an arbitrary source point, or discard the residual integral kernel-output torsion considered in [the sharper output-lift test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e6ee3030d75d6b5a323ed91ff4ec9929be0f6552/sources/post-factor-kernel-output-sharp-guard-digits.md).

For example, a rank-two presentation A=diag(5²7³,5⁷7⁶) drops rank at both marked primes 5 and 7. Evaluation L=(7³,5⁷7⁶) has denominator 25, not the order of the saturation cokernel nor the largest invariant factor. The compressed numerator cancellation sees zero loss at 7 and two digits at 5. A common rational presentation lets one make this computation at every named prime without modularly recomputing the kernel.
