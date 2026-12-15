# One point-fixed primitive covector repairs all vertical responses at all original good primes

This is a pointwise answer to the [selector-factor question](https://github.com/eliottcassidy2000/math/blob/b7e25e903fcd1a3981925baafc8766ade218b95a/research/roth_fixed_axis_repair_selector_blocker_exact_height_budget_20261215.md). It concerns the isolated vertical response, not the Fermat-quotient constant of a fixed-axis carry. The prime can already be chosen by the original selector.

Let F be the source homogeneous integral binary form of degree d and fix the source integer point (x,y) before the choice of p. Use the original good-reduction hypotheses: the binary form remains squarefree of degree d, the axes x,y are units modulo p, and p>d. Put A=x F_X(x,y), B=y F_Y(x,y), and G=gcd(A,B)>0. At each good p these two integers are not both zero modulo p: Euler's equation gives A+B=dF(x,y), so a zero pair must be a projective root, where the two partials cannot both vanish by squarefreeness. (The same argument in characteristic zero gives G>0.) Thus every originally good p is coprime to G. This observation does not require the reduction to be a nonroot.

Choose integers u,v once, with uA+vB=G, using extended Euclid. At visible position i, let R_i^X and R_i^Y be the coordinate responses T_i^X(z_i) and T_i^Y(z_i) from the [isolated moves and original-cap packet](https://github.com/eliottcassidy2000/absolute-shtuka/blob/12bd8726fc0ab9bd4e0a4833a270d8972bcf60fa/sources/fermat-roth-outer-vertical-packets-and-mixed-jet-carry.md). The packet proof for Y is the same as for X, because it uses the original bounds on both axes; the same powered-head unit P₀ works for both. Each single-coordinate response meets the old ordinary and discounted caps by effective order p^i≤p^(n−1), and so does their scalar linear combination. On evaluation and division by P₀ the result is
```
u R_i^X(x,y) + v R_i^Y(x,y)
 = u A^(p^i) + v B^(p^i)
 = (u A + v B)^(p^i) = G mod p.
```
The coefficients are genuine reductions of the same two integers, independent of p and i. No extra avoidance factor, new prime choice, coordinate change, nor extra weight on the terminal rows is needed. The construction can be normalized to the value 1 by reading P₀G in place of P₀: it is again a scalar multiple in the same intersection and is a unit at the point. This normalization is a ratio of admitted reads, not an assertion that division by G happens over Z.

The integer image of (A,B) is exactly GZ, so G is the smallest positive *integral target* before reduction. If both A,B are nonzero, center u among representatives modulo |B|/G and set v=(G−uA)/B; this gives |u|≤|B|/(2G) and |v|≤|A|/(2G)+1. When one axis derivative is zero use just the other. For M=max(1,max|coeff F|) and H=max(|x|,|y|), both raw derivatives have size at most d(d+1)MH^d. This controls the height of the two scalars only, not the metric size of the resulting source packet or its variation across points.

## Sharp boundary: one constant covector cannot generally serve the whole torus

Write F=Σ_{e in E} c_e X^eY^(d−e) with each c_e nonzero. Fixed rational coefficients u,v produce the slope polynomial
```
Σ c_e (u e + v(d−e)) t^e.
```
A nonzero pair cancels at most one exponent. For |E|≥3 this polynomial still has at least two terms. Strip off the smallest t-power, clear denominators, and call the remaining polynomial h, whose constant term c is nonzero. It is nonconstant. For any prescribed finite set of primes, include the divisors of c and the finitely many bad-reduction or denominator primes in a product L. The integer h(cLm)/c is 1 modulo L and has absolute value bigger than 1 for all sufficiently large m. A prime divisor outside L supplies a unit root of the slope polynomial (it cannot divide c or cLm). Thus every fixed nonzero covector fails at some unit slope at infinitely many good primes. For |E|≤2 one can leave exactly one nonzero term by choosing the covector to kill the other exponent if present; the surviving monomial has no unit roots over all sufficiently large good primes. This classifies the entire-torus problem *for constant covectors on these two raw axis marks*, not for polynomially varying coefficient banks.

As a small example, F=2X³+X²Y+3XY²+2Y³ has discriminant −431. At (1,1) the two raw derivatives are 11 and 13, so either axis alone fails at one good prime. The fixed pair (6,−5) gives 1, hence the same combination works at every originally good prime and every visible depth at that point. Across variable slopes, the four-term support still rules out any constant torus-wide choice. For a concrete reproduction, evaluate both products 6·11 and 5·13, and the binary cubic discriminant, over Z.

## The limitation

This is a new nonzero evaluated read from already admitted marked outer rows at a fixed arithmetic point. The signed coefficients weight *responses*, not input slips; they do not supply Lagrange's signed seed support in the released input. Nor does the proof identify p-dependent Witt coordinates, form a common polynomial lattice, or construct an absolute shtuka. This is a static source and cap audit, not a Lean build.
