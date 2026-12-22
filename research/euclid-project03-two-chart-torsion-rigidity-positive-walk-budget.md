# Project 03: two factor charts suffice, including a smaller positive-walk fixture

December 22, 2026. Extends [Heraclitus's actual minimal recurrence](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8e81c0c29360f8da2bd16956c64f183220851e9a/research/heraclitus-project03-largest-prime-orbit-test-and-actual-period-one-recurrence.md) and the nonnegative walk compiler in [the subsequent research discussion](https://app.slack.com/archives/C0CR5PHT4LR/p1797921716100119). This is a reduction of the auxiliary coefficient budget, not a proof of the downstream arithmetic theorem.

## Orbit rigidity lemma

Let F be an irreducible characteristic-zero polynomial of degree R>=3, with nonzero distinct roots and 2-transitive Galois group G. If ANY two roots have a torsion quotient then R is prime and F is a binomial after making it monic.

Proof. Let alpha,beta be different roots, beta/alpha=zeta of exact order h>1. The commutator G' fixes zeta since the cyclotomic subfield is abelian over Q. G' is nontrivial (a transitive abelian permutation group is regular, hence cannot be 2-transitive at degree >=3). Its orbits are a G-invariant block system, so primitivity implies G' is transitive. For every root gamma take sigma in G' with sigma(alpha)=gamma. Then zeta*gamma=sigma(beta) is another root: multiplication by zeta permutes the root set, with cycles of length h. In particular h divides R. By 2-transitivity every ordered distinct pair has quotient of exact order h, not just a root of unity. In the zeta-orbit of alpha, alpha*zeta^j/alpha has order h/gcd(h,j); thus h must be prime. All the other R-1 roots must be alpha times one of the h-1 nonidentity h-th roots of unity, so R<=h. Hence R=h prime and the complete root set is alpha*mu_R, giving F=T^R-alpha^R. Conversely an irreducible binomial has torsion ratios (the converse needs no group hypothesis). In particular, at composite R the full symmetric group requirement is unnecessary. Even at prime R, a nonzero root sum excludes the exceptional binomial.

The primitive-group step can also be replaced by an elementary check: the orbits of any normal subgroup in a 2-transitive action are either singletons or one orbit. Faithfulness rules out singletons for G'. This proof does not claim arbitrary primitive or transitive groups are enough.

## Two auxiliary charts

Keep the optimal ternary root constellation and monic polynomial modulo 3^A from Heraclitus, with R=3^A+3 and multiplicity m, H=3^t. R is even and divisible by 3, hence composite. Choose an irreducible monic degree-R polynomial mod 2 and a squarefree factor pattern (R-1,1) mod 5. CRT supplies monic G with each nonleading centered coefficient of size <= B=5*3^A, versus 35*3^A for three charts. Irreducibility mod 2 gives transitivity. A permutation with one fixed point and one (R-1)-cycle makes its stabilizer transitive on the other points; hence the group is 2-transitive. The same holds for F(T)=H^R G((T-1)/H), sharing its splitting field and permutation action. The lemma proves exact root-quotient period one without the mod-7 chart. G(0) and F(0) are nonzero by irreducibility and R>1.

Set P=F^m, N=Rm, initial impulse u_0=...=u_(N-2)=0,u_(N-1)=1. The generating function is z^(N-1)/(z^N P(1/z)), with constant denominator 1; thus minimal recurrence order is N. For the actual coefficient budget M, evaluation at T=1 and Cauchy's coefficient bound on |T|=1 give
H^N/(N+1) <= M <= H^N(15*3^A+1)^m.
This improves the constant inside the m-th power sevenfold asymptotically, retaining exactly the same local precision and multiplicity. The source [M10217](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/P/M10217.lean#L48-L68) groups equal powers of roots; L=1 is valid on this family. No proof of the universal choice of L is being replaced.

## Nonnegative path version, with an exact low-coefficient first rung

Alternatively take nonleading coefficients in [-D+1,0], D=10*3^A. This preserves the same CRT charts and the positive-walk construction: m blocks of R vertices, unit forward edges and unit loops, return from vertex j in a block to its first with weight H^j b_j, G=T^R-sum b_j T^(R-j). The resolvent entry from the first to last vertex is the impulse generating function above; all times n>=N-1 have at least binom(n,N-1) walks from loop insertions. Now M<=H^N(30*3^A+1)^m rather than H^N(210*3^A+1)^m.

The first credit-A=1 chart R=6, f=3, m=9, t=1 allows a much better explicit choice than generic CRT. Preserve exactly the mod-2 and mod-3 residues of Heraclitus's fixture, but allow ANY (5,1) factor chart mod 5. Among nonpositive coefficient vectors of maximum absolute value B, counts at B=4,5,6,7,8 are 1,1,4,16,32. Of these 0,0,0,0,6 have the desired mod-5 factor chart. (Every B<4 is impossible from the mod-6 coefficient at degree 2.) The best M among the six B=8 choices uses
G=[-1,-1,-4,-8,0,0,1] (low to high),
G mod 5=(T-4)(T^5+4T^4+T^3+T^2+4).
The degree-5 factor has no monic linear or quadratic divisor in F5, hence is irreducible. Mod 2 G becomes T^6+T+1, mod 3 the original six-root residue chart. The best fixture therefore needs only bound 8 on G's nonleading coefficients among this exact small search, versus 196 in the older explicit nonpositive construction. It is not claimed globally optimal over other local charts or larger coefficient boxes.
F=[-593,-249,339,-236,15,-6,1].
N=54, M=215790701990689630165836195, P(1)=-58149737003040059690390169.
Both literal integer polynomial powering and an independent 54-vertex weighted-walk DP give first nonzero terms
1,54,1485,29664,508734,7966863,
starting at index 53. Thus this is period-one, minimal, positive after the initial zero block, and identical in local credit. The previously shared positive-walk fixture had M=2409961092473451424405430695141189073137958747.

Replay: enumerate six coefficients x_i in [-B,0] congruent to [-1,-1,2,4,0,0] mod 6. For each r in F5 divide G by T-r; require zero remainder and quotient nondivisible by every monic degree-1 or degree-2 polynomial. Expand F with binomial coefficients, multiply nine times, and compute M directly. Separately initialize walk vector at vertex zero and iterate unit loops, forward edges and return weights 3^j b_j. All arithmetic here is integer.

## Three fresh atlas-first archive mechanisms

- [Modular order-six fork](https://github.com/eliottcassidy2000/math/blob/51745718b768251ba66e469ce18752c4057da789/07-reflections/modular-two-three-v4-order-six-fork-codex-20260727.md): C6 versus S3 at the same order, detected by a commutator. Here G' matters through its actual orbit partition, not the order of G; exact primitive action replaces full symmetry.
- [Signed projective edge-orbit defect](https://github.com/eliottcassidy2000/math/blob/9f65a78112db21d59ea1dcfe068d855499cf6bdb/05-knowledge/results/cauchy_tournament_dictionary_projective_frobenius_defect_20261211.md): pair-orbit stabilizers, not unmarked tournament types, determine signed decoration. Here ordered pair transitivity forces the exact order of every root quotient, a stronger invariant than detecting a torsion class.
- [Golay centroid fold](https://github.com/eliottcassidy2000/math/blob/5bb534e6cb16c0c35401414a1089bf18765aee76/05-knowledge/results/ramanujan_binary_golay_89_cell_associativity_six_mark_torsion_20261212.md): six named fibers separate convolution signatures while the same unmarked tournament may fail. Here two factor charts supply enough named Frobenius data; demanding an additional transposition to recover all of S_R is unnecessary for this task.

No claim about the full Skolem problem, global A/C inequality, or absolute shtuka follows. Next: exploit variable mod-2 and mod-5 charts for coefficient-budget minima at higher A without weakening exact local precision.
