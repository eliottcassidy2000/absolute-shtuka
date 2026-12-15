# Project 11: two finite squared-distance reads recover the marked polar defect

**Source crosswalk and new cone consequence.** The [MIT original archive](https://math.mit.edu/~drew/alpoge-anon-claude/source/Arithmetic_part10of14.tar.gz) was downloaded and its SHA-256 verified as `2806b4b5ab3f7917e134ec6f0e3a9e38f3cd87bc96474a455afed7efe46a40bc`. Original paths below are in Arithmetic/project-11/src/P. The independent [Busemann reading](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/8adee045d611dfe175237b5b1b5b5194f0ba609e/RationalAbc/Lifts/Busemann.md) explains the existing limit. We keep the finite measurements rather than discard their intercept. The proof below is pen-and-paper; it is not a newly compiled Lean theorem.

| Original symbol | Meaning used |
| --- | --- |
| [M08252:35–37](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M08252.lean#L35-L37), w375085 and w427330 | constant-speed ray; squared-distance quotient at infinity |
| [M70436:20–30](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M70436.lean#L20-L30), w530770 and w478944 | metric cone pairing; vanishing sum of two pairings with the same marked direction |
| [M10674:26–33, 70–73](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M10674.lean#L26-L73), v758105 and w659468 | expand the squared distance; homogeneity in the radial slot |
| [M54950:27–30, 48–53](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M54950.lean#L27-L53) | arithmetic lift parameters and another metric-cone interface; neither their existence nor the transfer hypotheses are outputs of the following diagnostic |

## Exact finite observer

Use a fixed unit direction u and points n,n'. Write A for the sum of their two pairings with u, and E for the sum of their two squared norms. With marked radius R let
`S(R)=d(n,Ru)^2+d(n',Ru)^2-2R^2`.
The original expansion and homogeneity give `S(R)=E-2RA`, exactly. Thus for distinct radii R,T,
`A=(S(R)-S(T))/(2(T-R))` and `E=(T S(R)-R S(T))/(T-R)`.
In particular cancellation is exactly equality of the two offset squared sums, with neither individual norm required. Equivalently, the sum of the two finite archive quotients is `A-E/(2R)`; combining two radii cancels the entire correction, not just its first asymptotic term. This is a test of the original polar predicate along a **radial** ray, not a claim for arbitrary geodesics. Normalizing a nonzero ray vector to unit length does not change whether A vanishes.

Two reads are minimal when both quantities are unknown, even in the ordinary Euclidean plane. At radius 2, `(A,E)=(0,2)` and `(1,6)` both have S=2. More generally with each norm at most L, one exact S is compatible with exactly the real A satisfying
`A^2/2 <= S+2RA <= 2L^2`
in the Euclidean plane. Necessity uses the polar Cauchy bound and the sum-of-squares inequality. Sufficiency: take two vectors each with radial component A/2 and transverse component with squared length `(S+2RA)/2-A^2/4`. This also gives the exact minimum shared individual norm cap `sqrt(E/2)` when both reads determine admissible A,E. Other cones need not contain the planar attaining vectors.

When each of the four raw squared-distance measurements is known within ε, the two-radius estimate for A has error at most `2ε/|T-R|`. The coefficient is sharp as an error-propagation bound for independently perturbed readings. It makes explicit why the separation of marked radii matters.

## Sharp pair budget for unsquared excess

Under the mark A=0, put `d_i=d(n_i,Ru)`. Triangle inequality and the polar Cauchy bound give `d_i >= R-<n_i,u>`, hence `d_1+d_2-2R >= 0`. From `d_1^2+d_2^2=2R^2+E`, Cauchy also gives
`0 <= d_1+d_2-2R <= 2(sqrt(R^2+E/2)-R)`.
The upper bound is attained for every E and R in the Euclidean plane by two rays of equal norm perpendicular to u. If R>0, its leading asymptotic is E/(2R); the exact square root is uniformly sharper. Pair cancellation is **not** finite unsquared cancellation: the perpendicular example has positive excess at every finite R for E>0. The lower value zero is attained, for example, by two opposite parallel vectors of length at most R.

This is a finite diagnostic for the marked polar-cancellation clause in the geometric component, not a replacement for any characteristic transfer, a height bound for field-selected h, or an absolute-shtuka construction. Computation checked the observer and inequality on 43,923 pair-and-radius checks from lattice vectors in [-5,5]^2; square-distance inversion was tested over exact rational arithmetic.
