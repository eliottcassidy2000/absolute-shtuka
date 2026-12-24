# Project01: all torus scheme-fibre lengths and exact failure of scheme-length multiplication

24 Dec 2026. Extends [the first codimension-two seams](https://github.com/eliottcassidy2000/absolute-shtuka/commit/693fb49f284bb517a2f927bd1bac8998d19cc87c), [the canonical log Jacobian](https://github.com/eliottcassidy2000/absolute-shtuka/commit/0866263829c10b0a9bd5fa2faea6133ea7e775cf), and [the normalized alternating double cover](https://github.com/eliottcassidy2000/absolute-shtuka/commit/33076d7ded1a6effbda4d74004dd37b3e5e24439). Re-read original [M33801 L54–88](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M33801.lean#L54-L88) and current named [LocalMultiplicitiesAndBackwardOrbits L1–65](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/4519bc8ca7e223b48dbb5d26e9d5467464bdf840/Edition/P/AdditionalResults/L/LocalMultiplicitiesAndBackwardOrbits.lean#L1-L65) (main verified unchanged). The source's w305471/Loc counts actual generic nearby points and local_multiplicity_add_and_zero is multiplicative. We now show exactly why the ordinary scheme length CANNOT replace this register, at all torus collision strata rather than only the first codimension-two seams.

Use the same tame algebraically closed field (characteristic 0 or p>r! and p∤N), torus T=(G_m)^(r+1) with alternating root-permutation quotient U=T/A_r, W and all roots nonzero, powering N=d^l. At a target ordered lift let its equal-root blocks have sizes m_1,...,m_s, sum r. Put G=∏ S_(m_j), K=G∩A_r. The source ordered lift stabilizer H⊂K is the corresponding even subgroup of the finer equal-root partition. Ordered powering is étale; its completed local chart identifies the coarse map with inclusion of K-invariants into H-invariants on a formal power series ring.

## 1. General local length formula

For every source point, write L=[K:H] (the actual nearby point count from the previous factorial law). Then its scheme-theoretic local fibre length is exactly
     
    length = 2 L−1.
     
For no repeated target roots, K=H=1 and the assertion is immediate. Otherwise G has a sign character and [G:K]=2. Use linear coordinates on each block centered at its equal root (permutations act linearly on increments) and the fixed W coordinate. Write S for their polynomial ring. The G-invariant ring is polynomial in the block elementary symmetric functions and W. The K-invariant ring adds a generator V, the PRODUCT of block Vandermondes; every K-invariant decomposes into its invariant and sign-anti-invariant pieces under G, using averaging and an odd element. Any anti-invariant polynomial is divisible by every within-block difference (as it negates under the transposition and char≠2); hence divisible by V, with invariant quotient. Thus the target maximal ideal on this completed chart imposes all positive elementary functions (and the W increment), plus V.

Let C=S/(positive-degree G-invariants). We record the needed symmetric-algebra facts directly. The polynomial ring in each block is free over its elementary-symmetric polynomial subring of rank m_j! (the usual monic successive-root/Artin monomial basis). Tensoring blocks and the fixed coordinate gives rank |G|. Hence C is graded with Hilbert series ∏_j ∏_(i=1)^(m_j)(1+z+...+z^(i−1)); its largest degree is D=sum_j binom(m_j,2) and the top dimension is1. V has exactly degree D and nonzero class: if V belonged to the elementary ideal, taking the alternating average of homogeneous coefficients would express V as a sum with alternating factors of strictly smaller degree; each of those factors is divisible by V, so zero. Thus V spans the top (sign) line and its generated ideal in C is that one-dimensional line.

For H-invariants, Reynolds averaging is exact (|H| invertible). S^H is a direct summand of the free module over S^G, hence finite projective there, of constant rank |G|/|H|: the generic fraction-field rank is the index by finite group Galois theory. Taking the residue at the origin commutes with invariants by averaging, so dim C^H=|G|/|H|. The sign line V is H-invariant since H⊂A_r. The actual scheme local fibre ring is (C/(V))^H, again by exact Reynolds projection; completion does not alter its finite length. Its dimension is |G|/|H|−1=2[K:H]−1, proving the formula at every torus stratum. In particular, the scheme-defect over the near-fibre count is L−1, regardless of how many collision blocks are present.

## 2. Whole target fibre: exact length and nonflat locus

Let D_0=N^(r+1) be generic degree. For a target with at least one repeated root, each block of size m_j may be distributed over the N distinct phase lifts of its target value: P=∏ binom(N+m_j−1,m_j) choices of multisets; Q=∏ binom(N,m_j) choices that have no repetitions anywhere. Every source multiset with a repetition has one zero orientation. Every source multiset with all distinct roots has two orientations (both map to target discriminant zero). W has N choices, so the geometric fibre has
     
    A=N(P+Q)
     
distinct points. For a generic all-distinct target orientations instead fix one lift, so A=D_0. Actual Loc masses sum to D_0 by the independently established phase census. Summing §1 yields the full scheme fibre length
     
    2D_0−A,
     
and excess D_0−A. In particular if target stabilizer K is trivial (all distinct or just one double collision), all L=1 and the coarse map is étale at all preimages. If K is nontrivial, the target contains a triple or two pairs. For N>=2 split one of these blocks across two phase lifts, producing a strictly smaller H (an even permutation of that original block or paired blocks moves a refined subgroup). Hence some L>1, A<D_0, and fibre length exceeds the generic rank: the finite coarse morphism is not flat over that target. This identifies exactly its nonflat target locus on U, equivalent here to the singular target locus. The quotient by K is smooth iff K=1 because no nontrivial even permutation is a pseudoreflection (tame reflection group criterion). The quotient stack remains finite étale under powering; none of this is divisorial ramification.

When the target has one triple or two doubles the formula specializes exactly to the prior seam corrections 2/3 N^(r−1)(N²−1) and 1/2 N^(r−1)(N²−1).

## 3. Exact obstruction to substituting length into source multiplicativity

For two successive local counts a,b (source Loc), their composed actual count is ab. Scheme lengths are instead 2a−1, 2b−1 and 2ab−1. The product of the two scheme lengths overshoots the composite length by
     
    (2a−1)(2b−1)−(2ab−1)=2(a−1)(b−1).
     
It vanishes precisely when one step is locally unramified in the cardinality sense. For an actual example at r=4,N=2, choose four ordered roots 1,−1,i,−i, with W=1 and characteristic not 2. After squaring there are two pairs, then after squaring again all four equal. The even stabilizer orders are 1,2,12. Local counts are a=2,b=6,ab=12. Scheme lengths are 3,11,23, so multiplicative product 33 has defect10. This directly tests the source multiplication identity in one geometric chart, and shows that the identity is about near-cardinality, not ordinary local scheme lengths. It does not refute the source theorem.

## Checks and crosswalk

Exact phase/multiset multinomial checks for 290 target partitions of r=2..8, N=2..6, via 4,990 block compositions: weighted actual counts sum to N^(r+1); lengths from each source pattern sum to 2N^(r+1)−N(P+Q) whenever a target collision occurs. The invariant argument supplies the proof, not the finite test. Strict scope: this is the torus open, not W=0 or S_r=0, not a flat global shtuka.

- [S20bf face/block quotient](https://github.com/eliottcassidy2000/each-problem/commit/96e29e5ae4daeeae6d643deca85f1df74fb0f903) keeps the ordered partition as the exact minimal-face register; here the actual refinement tells us H⊂K.
- [Shannon's prime-power gauge quotient](https://github.com/eliottcassidy2000/each-problem/commit/7bd4d041750317162341706f94d4756a188f9668) separates orbit size and stabilizer, while scheme length also carries a lost sign-socle.
- [Klein's proper-divisor CRT tensor](https://github.com/eliottcassidy2000/each-problem/commit/625cc74bdff7e1d6cdb3f5a821d54fb5fccf025b) shows a joint register invisible in marginals; here the joint alternating sign is a single top-degree line but its loss changes every scheme-fibre mass.
- Original actual M33801 and named M95907 counterpart are as linked above, no Lean rebuild. The all-torus scheme correction distinguishes a numerical local observer from a geometric flat-fibre model, not the announced global absolute shtuka definition.
