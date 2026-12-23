# Project-01: a meeting need not give admissible zeta, even within the shift-chain cutoff

2026-12-23. Extend the [toric phase fixture](https://github.com/eliottcassidy2000/absolute-shtuka/commit/4238b1ec8046acf64ae47b18caa674c779e81151), in which a meeting automatically gave identical value fields. This is the opposite, non-Kummer test. Both source heads checked unchanged: original `0cb509cce46cf3c52b5514417d83a031936988ce`, reading edition `89c18719ab6e85eec95ed09d8bcd0a8456d594a8`.

## 1. Source contract and actual Scheme2 model

[Original M33801, lines16–105](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M33801.lean#L16-L105), [reading edition lines35–105](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/89c18719ab6e85eec95ed09d8bcd0a8456d594a8/Edition/P/AdditionalResults/P/PolarizedDynamicalSystemDefinitions.lean#L35-L105). w384491 = valuesMatchAwayFrom; v810589 = GridBoundary, excluding FORWARD iterates of a finite list of ideals at the *current* time; v307400 = IsAdmissibleZeta requires both a meeting and this separate value-covering property. w733139 = ShiftChainCondition. The [original M26042 compositum lemma](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M26042.lean#L6441-L6568) has admissibility as a hypothesis, not a consequence of meeting.

Take k=algebraic closure of F_11, n=3, M=0, I=0, d=2, on affine 3-space:
    F(x,y,z)=(x², y²+xz, z²).
This satisfies the actual algebraic and polarization fields of Scheme2: polynomial ring normal and integral, independence tautological, no extra coordinates, homogeneous degree two. The pole identity holds for EVERY valuation over k. If |y| strictly exceeds both |x| and |z|, its square dominates xz; otherwise a maximal x or z supplies its square and the middle coordinate cannot exceed the maximum square. The truncation at 1 preserves the equality. The map is finite (x,z each solve a monic quadratic and y does after adjoining them), generically separable, and generic degree 8. ShiftChainCondition holds since the relative main-field degree is 1 and 2³=8<11.

## 2. The first pair of inverse fields and the lost half-valuations

Let x,z,B be independent transcendentals over k, and take Ω an algebraic closure. Define the common time-zero generic point as (x²,B,z²). Two depth-one lifts are
    (x,u,z),       (-x,v,z),
    u²=B−xz,      v²=B+xz.
Extend the discrete valuation of k(x,z,B) at B−xz=0 to Ω, normalized by ord(B−xz)=1. The two depth-one fields contain the common field k(x,z,B); the first adds u and the second v. Their value groups (additive notation) are respectively (1/2)Z and Z: the first polynomial is Eisenstein at this valuation, the second is a square-root of a unit with separable reduction since B+xz reduces to 2xz≠0. An étale algebra over a DVR gives unramified local factors. Thus these are unequal fields, and even their value sets are unequal. The compositum already realizes the half-value missing on the second shore.

Choose *any* backwards continuations of both points in Ω, possible by finite surjectivity; the earlier times are the identical forward iterates of the common anchor. Every point remains generic (finite map preserves transcendence degree).

## 3. The mismatch cannot be repaired by a finite forward-grid exception

On xz≠0 define r=y²/(xz). Exactly
    r(F(x,y,z)) = (r+1)² = f(r).
At the chosen valuation the residues of x and z remain nonzero at every inverse depth, since all ancestors have nonzero residues. At depth one the two residual r-values are 0 and −2, respectively. Over F_11:
    0 → 1 → 4 → 3 → 5 → 3 → ...,
    −2 → 1.
Both 0 and −2 are nonperiodic, and the forward orbit of 0 never reaches −2. Hence at every depth j≥2 the residual r-values on both shores are nonzero, and on either shore the sequence of residues over successive depths never repeats. Indeed any repeat would give a periodic value whose forward image at depth one was periodic. All inverse values are integral: each inverse coordinate satisfies an integral monic equation after adjoining the integral square-roots of x,z.

At depth j≥2 each step is unramified: x,z square-root radicands are units, and the y square-root radicand is a unit exactly because the new r-residue is nonzero. Each local extension of the corresponding height-one DVR is therefore étale. The value groups stay (1/2)Z and Z forever. A unit of one of the fields has valuation 0, and a uniformizer exists in each discrete restriction, so equality of value sets really is equivalent to equality of these groups (including the zero element separately).

The center of each point is height one, by integrality/finite extension over the original divisorial valuation. At depth j≥2 it is the divisor D_c=(y²−c xz) for the corresponding nonzero residual r-value c∈k. This polynomial is irreducible (view it as primitive degree one in x over k[y,z], with coprime coefficients c z and y²); the divisor is height one and contains the actual center relation. At depth one use (y) instead of (y²) for c=0. These divisors on each shore are all distinct.

Every finite exception set C of *arbitrary ideals* can cover at most finitely many of the D_c under all forward iterates. To prove this, first pass to the finitely many minimal prime ideals over each member. If an iterated contraction of an ideal is prime, the contraction of its radical is that prime, so one of the finitely many minimal primes contracts to it (finite intersection of strictly larger ideals cannot equal a prime). For a prime P whose jth push is D_c, finiteness gives dimension two; xz is not in P because xz is not in D_c. In its function field f^j(r)=c. As k is algebraically closed, r is constant, say a∈k, so P is the corresponding fiber divisor, including the reduced fiber y=0. Its forward r-values are f^j(a). Every a∈algebraic closure of F_11 lies in a finite field, so each such forward orbit is finite. This proves the finite-grid assertion also for nonprime members of C.

At arbitrarily late (indeed all sufficiently late) depths both current centers lie outside the grid of ANY proposed finite C. At those depths the same valuation detects the strict half-value mismatch. Therefore the two generic backward orbits meet but fail w384491 for every finite C; v307400 is false. This is not a counterexample to the original compositum theorem, which assumes v307400. It is a proof that the missing admissibility field is genuinely independent of meeting and the shift-chain numerical cutoff.

The mechanism extends to k=algebraic closure of F_p, p>8 whenever 1 is nonperiodic under f: both of its predecessors 0 and −2 are then nonperiodic, and 0 cannot reach −2 (else 1 is periodic). The explicit p=11 orbit above is enough for the counterexample. The characteristic check uses only five distinct residues; all valuation and finite-grid arguments are symbolic.

## 4. Bridges, scope and next target

- [Old signed incidence pentagon](https://github.com/eliottcassidy2000/math/commit/9c25e80cabd93626cc8a02ced5b246582e42e9ba): closure of literal signed constraints does not determine intermediate seams. Here forward-grid membership cannot substitute for past ramification on the inverse tree.
- [Unequal-height Smith overlap](https://github.com/eliottcassidy2000/math/commit/37b951b0b43badb2cc63c6dcaf526a6ad1e6c37a): actual separate valuations retain a one-bit half-value obstruction that no common point observes.
- [Integral Veronese local source fixture](https://github.com/eliottcassidy2000/absolute-shtuka/commit/68c8e0fb977879dc8430eefc22e6f988bb49b5ed): same polarization but all phase fields equal. The triangular cross term changes the conclusion, not just the count.
Next read the source's exact matching hypothesis in v307400.w002671 against inverse branch history. A backward saturation of critical divisors is different from a finite forward grid, and would be too strong if used without checking the source deductions. This is an independently proved model/countermodel to a proposed simplification of the definitions; not Lean rebuilt, not the missing absolute shtuka, and not an assertion about an actual unpublished global theorem.
