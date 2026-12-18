# Axis-optimal linear Witt sections pay the full many-factor direct-sum price

2026-12-18. Combines the simultaneous two-factor classification of [Ramanujan](https://github.com/eliottcassidy2000/math/blob/4de502e8daa2ad6dcf9cdba0e9bd8239ff6abc12/research/ramanujan-witt-simultaneous-carry-curvilinear-minimum.md), the independent [multifactor calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e79d6dab7050a5def62f973075de3328adb15d14/sources/witt-higher-precision-multifactor-carry-exact-tensor-rank.md), [Hardy's one-line mixed lift](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1a2254866ebdd92d505cf3968cf2bb2fbd1b241e/sources/hardy-witt-mixed-direction-carry-perfect-imperfect-ranks.md) and the [all-cut/border calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cf80eb5ceb37d6e0cd7fde5b6ba110a729a28a3f/sources/fermat-witt-many-factor-simplex-carry-rank-and-border.md).

## A colored top-shell tensor lemma

For k>=2, d>=1, give every tensor leg s colors and d index levels. A tensor T is indexed by pairs (a_i,j_i), where 1<=a_i<=s and 0<=j_i<d. Suppose:
- coefficients vanish when sum j_i>d-1;
- at sum j_i=d-1 they are zero unless all a_i agree, in which case they are the fixed nonzero scalar c_(a_1);
- below that shell the coefficients are entirely arbitrary, even for nonmatching colors.

Then rank(T)>=s[(k-1)(d-1)+1], over any field. The pure top shell has equality over any field with at least (k-1)(d-1)+1 scalars. It has geometric border rank sd (and every colored shell including lower perturbations has border rank >=sd).

Proof by induction. At k=2 order by index level: the anti-diagonal blocks are diag(c_1,...,c_s) and the blocks above the shell vanish. Thus the sd-square matrix has rank sd. For k>2 the first-leg slices are independent: in a putative relation choose the lowest index level j having a nonzero coefficient in some color a. Test all other colors equal to a and their index sum d-1-j; all higher-index slices vanish and the top shell leaves exactly the nonzero coefficient times c_a. Therefore in any rank decomposition the first-leg vectors span K^(sd). Modulo the s-dimensional subspace spanned by the level-zero coordinate vectors, select s(d-1) decomposition vectors forming a quotient basis. There is a linear functional on the entire first leg which kills those selected vectors and equals 1 on **every** level-zero coordinate vector. Contract T against it. All entries above the shell of the remaining k-1 indices vanish, and on that shell only the matching-color level-zero slice contributes, with coefficient c_a. Lower entries are arbitrary. The contraction is another tensor of the stated type. At most R-s(d-1) decomposition terms survive; induction forces the claimed bound. This proof is not a general tensor-rank direct-sum conjecture; the special common filtration and diagonal top shell are essential.

For the bare upper bound sum the s separate shell decompositions by ordinary interpolation. Every nontrivial bipartition flattening contains the sd-square anti-triangular block: on each side vary just one index level, keep the other levels zero and require every color on that side to equal the chosen color. Hence border rank >=sd. The pure shell has a sum of s separate d-point coalescing degenerations, proving equality there.

## Application to simultaneous Witt carry

m=p^r, k positive factors, d=m-k+1, 2<=k<=m. A linear section chooses one lift f_a for each pure next-digit operator D_(m e_a); old corrections are allowed. Require the two-factor reduced tensor on each axis f_a to attain its individually minimal rank m-1. By Ramanujan's quotient classification such a lift factors through K[x]/(x^(m+1)) with one nonzero linear coordinate coefficient; all other variables map to terms of degree at least 2. In particular its top degree-m row is precisely D_(m e_a), and all higher-degree rows vanish. Lower degree rows can contain genuine mixtures.

For a mark c supported on s axes, the linear lift sum c_a f_a therefore has pure diagonal top row and no terms above degree m. In the k-factor reduced product tensor restrict every leg to the pure powers y_a^i with a in the support, 1<=i<=d. Shift i=j+1. The colored shell lemma applies exactly. Consequently every such linear section has

    rank >= s[(k-1)(m-k)+1],
    every bipartition rank >= s(m-k+1).

The bare section attains both simultaneously (ordinary rank over infinite K), and has border rank s(m-k+1). Over perfect K, if the correction is allowed to depend nonlinearly on c, a single line lift reaches [(k-1)(m-k)+1] independently of s, as the nonzero named-axis restriction gives the matching lower bound. Thus the **exact factor-s sharing penalty** extends from two to every arity. In particular at m=128,k=65, a 3-axis mark costs at least 12,099 exact simple terms under any axis-optimal linear section; the bare section needs exactly that, while pointwise perfect-field compression needs 4,033. The border and cut floors are 192 versus 64. At k=m the gap is s versus 1. Linear section without the two-factor axis-optimal requirement is not priced by this theorem.

This is an exact structural statement about ambient coefficient probes, not a lower bound on an unspecified Lean certificate subspace. If the arithmetic object retains the axis marks and all k pure-power witnesses, the lower bound survives restriction; that visibility is a separate source-level obligation.
