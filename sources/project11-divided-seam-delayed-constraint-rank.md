# Exact rank of the divided seam after higher congruence constraints

This combines the [marked preimage model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/884062885a1245409370b25ff60eef329bd0c8b0/sources/project11-divided-seam-as-marked-preimage.md) and the [common-prefix rank polygon](https://github.com/eliottcassidy2000/math/blob/0d1974a80a5171248cb661664098b49570e204a5/research/ulam-optimal-common-prefix-entropy-rank-polygon.md). The atlas's [pinned-output Helly card](https://github.com/eliottcassidy2000/abstract-structures/blob/3fce52626e01c6665f2c782f1cdcc3037724e365/translations/absolute-shtuka/pinned-output-affine-factor-helly.md) likewise measures what trusted common equations leave, but asks for a small refuting subfamily, not the exact space of liftable first digits.

## A divided frame may carry constraints at more than one precision

Suppose the joint free frame and the named divided output are already supplied. Write the variable portion in that frame as p^n h, so the output has the form z=z_0+J h mod p. After fixing the outer data, suppose h ranges over the solutions of an integral matrix congruence M h=c mod p^m, where m≥1. If rows are imposed to possibly different precisions m_i≥1, use m=max m_i and multiply each row and its target by p^(m−m_i). Fixed offsets and known right-hand sides must be carried along when making this transformation.

Work over Z_p or modulo p^m. Choose a Smith diagonalization U M V with diagonal entries p^(e_i) after absorbing units; put e_i=∞ on every unconstrained input coordinate. If the system is inconsistent, there is no fiber. Otherwise choose one actual solution h_0. The exact image of the solution fiber in the first digit is

    h_0 mod p + K_m,   K_m=span_Fp{V e_i^std mod p : e_i≥m},

where e_i^std is the ith coordinate vector (not the diagonal valuation). Indeed, differences are homogeneous solutions. Their ith coordinate in the V frame must be divisible by p^(max(0,m−e_i)), interpreting the exponent as zero when e_i=∞. Its first digit is therefore arbitrary just when e_i≥m, independently across the permitted coordinates. All first digits in the coset have the same number of lifts, because reduction of the homogeneous solution group is a homomorphism with constant fiber size. This also proves uniformity on the first-digit coset **if** h is sampled uniformly from the finite solution set; it says nothing about a distribution of source primes or witnesses.

For marks S given by named rows J_S, the correct rank for the entropy polygon is

    r_m(S) = rank_Fp((J_S V)[:, {i:e_i≥m}] mod p).

This is unchanged by the affine translate, and constant output rows contribute no information. It applies on the existing witness fiber, without selecting a new witness. The output is uniform on its affine image with one copy of each allowed first-digit output per equal number of lifts. Thus Kaczynski's weighted rank polygon applies to independent uniform replicas of this specified fiber. When all constraints are imposed mod p, K_1=ker(M mod p). Reusing that kernel after deeper constraints is not valid in general.

## A two-variable audit

Take M=(p^2,0), c=0, with z=h_1 mod p. First-digit rank is one under the depth-two constraint and zero under the depth-three constraint. With the compatible c=p², the depth-three rank is still zero but the forced output is 1, not 0. Even knowing the correct rank therefore cannot replace the marked affine output. The active direction is killed by going one digit deeper, although M mod p is zero in both cases.

For a nontrivial prefix budget, take the mark multiset a,a,b,c,b+c on the three input coordinates, and constrain p²a=0 mod p^m. The rank-weight curve has vertices (0,0),(1,2),(3,5) for m≤2. For m≥3 the two a marks become constant and the remaining curve has vertices (0,0),(2,3). One digit per replica now retains at most 3/2 total mark information per replica rather than 2, with equality asymptotically by spending two digits on half the replicas. The unchanged congruence mod p sees none of that difference.

A direct enumeration checked 576 invertibly mixed two-coordinate controls: p in {2,3,5}, m in {1,2,3}, both diagonal valuations in {0,1,2,3}, and four mixes. Write L(a)=[[1,0],[a,1]], R(b)=[[1,b],[0,1]]. Use M=R(t) diag(p^e,p^f) L(s)R(t) and target M(1,2), with (s,t) in {(0,0),(1,1),(1,2),(2,1)}. Enumerate both coordinates modulo p^m and compare their first-digit pairs with h_0 plus the permitted columns of (L(s)R(t))^(-1). All match; 228 have a smaller direction space than reduction of M mod p alone advertises.

## Source limit and archive transfers

The [named preimage in M32461](https://github.com/Deicyde/alpoge-dec14/blob/main/Arithmetic/project-11/src/P/M32461.lean#L29-L69) is a candidate operation for transporting such a supplied fiber. It does not by itself identify the joint cyclotomic frame, its actual row precisions, or a named divided output in the released construction. If the remaining constraints are nonlinear or if each mark has a different, separately quantified lift, the rank formula is not a substitute for a joint matrix presentation.

- [Steenrod/filtered-topology notebook](https://github.com/eliottcassidy2000/math/blob/47e1088f47ed76bcebcfabb9691c01ae0d7f3378/04-computation/algtop_spectral_23.py): the first page is not the answer at the limit. In the seam fixture the exact first-digit survivor filtration drops at m=e_i+1, and Smith form identifies the dropped direction.
- [certified artanh sandwich](https://github.com/eliottcassidy2000/math/blob/0018beedb89c5c651c22e099bf50e3719a2a88d4/04-computation/lean/TournamentH7/TournamentH7/ArtanhSandwich.lean): a bound on the discarded tail is not the discarded tail. The depth-two to depth-three witness above isolates the first term at which a coarse read stops certifying the required value.
- [two-involution seam audit](https://github.com/eliottcassidy2000/math/blob/e219c26c8730f4f59f8ad836c8abbb2848dbd85a/05-knowledge/results/session71_dissection_norm_alignment_20261026/session71-matching-audit/AUDIT.md): the product of the involutions can forget the named fibers. For divided outputs, keeping both the rank and the actual translate is the analogous check; c=0 versus c=p² falsifies a rank-only read.
