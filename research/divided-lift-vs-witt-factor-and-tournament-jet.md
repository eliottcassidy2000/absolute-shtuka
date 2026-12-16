# Source boundary: a divided lift is a marked jet, not the Witt Frobenius substitution

The [reading edition of Project 11](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/977e5f05e74bc255c797bf28c59a58208fe27573/Integration/Vanishing.lean) identifies the null-filtration in M56484. Its terminal statement asks for **one** prime avoiding M at which every polynomial in the resulting space vanishes. Its factor input is a power of a Witt-coordinate Frobenius substitution. The source gives an exact boundary: in [FrobeniusLiftConstructionBounds](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/977e5f05e74bc255c797bf28c59a58208fe27573/Edition/P/ExplicitBounds/F/FrobeniusLiftConstructionBounds.lean), the lemma frobeniusLift_map_int_eq_coeff_zero identifies that substitution on integer polynomials with the zeroth Witt coefficient raised to p^(n−1). [The factor transfer](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/977e5f05e74bc255c797bf28c59a58208fe27573/RationalAbc/Transfers/Factor.lean) translates that first digit at the marked point and propagates weight using polynomial multiplication. This input is not a divided difference between two lifts to A_inf. That distinction does not rule out another argument involving higher Witt digits or divided lifts elsewhere; it prevents silently replacing this particular input.

## Precisely where a divided lift obeys calculus

Let R be a commutative ring with non-zero-divisor ξ, and let f,g:P→R be two ring maps with identical reduction to R/(ξ). The map D=(f−g)/ξ satisfies
```
D(ab) = g(a)D(b)+g(b)D(a)+ξD(a)D(b).
```
Modulo ξ this is a derivation along the common reduction. If P includes the integers, both maps agree on them: D(p)=0. To have D(t)=1, take a **named variable** t and choose f(t)=p, g(t)=[p^flat] in A_inf with a compatible sequence of roots. With ξ=p−[p^flat], D(t)=1. Here [p^flat] is a marked lift of the variable's value, not the image of the integer constant p under a ring section. See [Bhatt–Morrow–Scholze on the theta map](https://pmihes.centre-mersenne.org/item/10.1007/s10240-019-00106-9.pdf#page=2). For t^m the exact coefficient expansion is
```
f(t)^m = Σ_(j=0)^m binom(m,j) ξ^j [p^flat]^(m−j).
```
It yields m p^(m−1) in the first layer after theta. At arbitrary j the binomial coefficient is an integral Hasse coefficient; there is no instruction to divide a formal j-th derivative by j! inside a residue field. In particular for a p-th power the first reduced digit can vanish while the p-th coefficient is 1. More generally the first nonzero coefficient of (u+T)^m−u^m over F_p for a unit u is at j=p^v_p(m), by writing m=p^v m₀ and Frobenius before expanding. Vanishing of the first reduced digit alone is not a multiplicity certificate.

## The exact two-switch tournament comparison

For an n-vertex tournament with two marked arcs fix all other arcs, and let H_uv count directed Hamiltonian paths after the two flip bits u,v. Its unique multilinear polynomial over the integers is
```
H_00 + u(H_10−H_00) + v(H_01−H_00)
     + uv(H_11−H_10−H_01+H_00).
```
This can be obtained by replacing each marked edge indicator by u or 1−u (similarly v) in the path sum; a path uses each unordered edge at most once. It gives a literal two-mark jet: substituting u=v=ξ in this interpolation polynomial brings both first-order gains into the ξ coefficient and keeps their interaction independently at ξ². These are formal weighted paths, not physical orientations at u=v=ξ. In the [fixed thirteen-vertex board](https://github.com/eliottcassidy2000/math/blob/60a4baf1cd8234fa3922fc2cdbcb6739932686a3/research/nine-clock-k4-exact-return-and-hundred-interaction.md) with (25,125,125,325), the jet is 25+200ξ+100ξ²; ignoring the mixed term gives the wrong double flip although both individual reads agree. This supplies an elementary shared-interface control for the divided-lift narrative.

Neither jet supplies a global height or prime-selection theorem; the algebraic coefficients say what survives a marked comparison, not that compatible states can be found within the required budget. The other linked preprint is a separate claim and is not evidence that this prime-selection step is a divided A_inf calculation.
