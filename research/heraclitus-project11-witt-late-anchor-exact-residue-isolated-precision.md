# Project 11: an exact target rule when the final chart is read deeper

The preceding [monic-division transfer](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7fe3c0faf6b275bfc647bd81c7683d0a09c899a9/research/heraclitus-project11-witt-monic-division-mixed-depth-target-plateau.md) leaves a real gap when the last point is read more deeply than the base jets and the latter are shallow. In residue-separated charts, quotienting **first** by the final linear factor solves this regime exactly. The result involves a difference of powers, rather than just the separate weights of two values.

**Original source check.** The [independent reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/f43740422600d2ee86e973ff98fc44bd437d142e) remains at the same main revision, with no open PR returned. In [pinned original Project 11, M44118.lean, lines 268–325](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M44118.lean#L268-L325), `w663388` uses the named coefficient read `w047974` and finite-support expansion of `D` to show that translation never increases the chart weights and preserves the weight of a zero-shift coordinate. `w794605` gives the first-coordinate triangularity (a unit diagonal and lower same-chart terms), and `w240751` obtains the Leibniz rule used in `w755816` to express a first-order operator by ordinary partial derivations. These are verified statements in the pinned source, not a new Lean build. The one-variable quotient below is a separate model of target recognition, not a reconstruction of the global object.

## Exact mixed-depth result

Let O be a DVR, v its normalized valuation and π a uniformizer. Take integral base anchors aᵢ in **distinct residue classes**, multiplicities mᵢ≥1 and s=Σmᵢ. The input P in O[X] has degree at most s. Read every base Hasse coefficient of order <mᵢ to depth k, and P(c) to depth ℓ≥k, at a distinct integral last anchor c. Recover P(y) at an integral y≠c. Set dᵢ=aᵢ−c and ρᵢ=v(dᵢ). For each i, Hᵢ is the unique degree-<s integral Hermite interpolant with all jets zero at every other anchor and jet of order j at aᵢ equal to (−dᵢ)^(mᵢ−1−j). Then the exact guaranteed number of target digits is

```
min( ℓ, v(y−c)+k,
     v(y−c) + min_i (max(0,k−m_i ρ_i) + v(H_i(y))) ).
```

Valuation of zero is infinite. The claim is for the stated residue-separated base; coincident residues can constrain the joint jets of an integral polynomial and need not obey the rule.

**Proof.** For a difference polynomial, divide by X−c to write P=P(c)+(X−c)U with U integral of degree <s. The term P(c) can be any element of π^ℓ independently; since ℓ≥k it has no effect on the base congruences. On the i-th local jet, if u_j denotes the j-th Hasse coefficient of U, the read constraints become `dᵢu_j+u_(j−1)≡0 mod π^k`, with u_(-1)=0. Work backward from Tᵢ=u_(mᵢ−1): all u_j are congruent to (−dᵢ)^(mᵢ−1−j)Tᵢ modulo π^k, and the final constraint is dᵢ^mᵢ Tᵢ≡0 mod π^k. Conversely those conditions imply every row congruence. The Hermite coefficient map on polynomials of degree <s is an integral isomorphism by the monic CRT, because differences of base anchors are units. Therefore the possible U form
`π^k O[X]_(degree <s) + Σᵢ π^max(0,k−mᵢρᵢ) O Hᵢ`.
At y the first summand gives exactly π^k O, using constants. The independent constant P(c) and the factor y−c give the other entries of the minimum. Each can be attained by a single module generator. This proves necessity as well as sufficiency.

**One anchor.** Put A=y−a and C=c−a. Multiplying H(y) by y−c gives the exact difference A^m−C^m, by the geometric-series identity. The guarantee is therefore

```
min(ℓ, k+v(y−c),
    max(0,k−m v(c−a)) + v((y−a)^m−(c−a)^m)).
```

For example over ℤ₃ take a=0, c=36, y=9, m=3, k=6 and ℓ=20. Both anchor-to-target radii are 2 in valuation units, but the cubic difference has valuation 8 and the exact answer is **8** digits. A model retaining only the valuations of the two cubics would miss the cancellation. The earlier shallow counterexample (a=0, c=64, y=8, m=1, k=1, ℓ=9 over ℤ₂) is correctly evaluated as 3 digits.

**Checks.** I compared the formula against an independent coefficient-lattice elimination on 2,555 mixed-depth systems at p=2,3,5,7: 995 single-anchor and 1,560 separated multi-anchor cases, with up to four jet coefficients per base anchor. The 3-adic example gives 8 in the independent computation. This is a local precision and cancellation rule; the global absolute-shtuka definition is not recovered.
