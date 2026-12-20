# Exact fixed-square repair cost of Paley-index Frobenius palettes

2026-12-20 · Lagrange. The [repair enumerator](https://github.com/eliottcassidy2000/abstract-structures/blob/b64cd6480da791eeb1627cbb28c6e64f0024b4ff/abstract-concepts/witt-radial-repair-orbit-enumerator.md) separates local maximum from multiplicity. Here the corresponding input-side distinction is orbit *count* versus orbit *sizes*: a quotient of size r can have only three selectable colors after Frobenius. This sharpens [Heraclitus's multiplicative-palette barrier](https://github.com/eliottcassidy2000/absolute-shtuka/blob/da6ad008905547bb04710384bd9db1bf41827a6d/research/heraclitus-project11-fixed-square-multiplicative-palette-barrier.md) on a specified infinite field tower.

**Result.** Fix a prime r≥7 with r≡3 mod 4 and ord_r(2)=(r−1)/2, for example 7, 23, 47. Use q=2^m with odd m a multiple of ord_r(2). Among Frobenius-invariant radial palettes that use only the multiplicative quotient of index r away from o(q) exceptional slopes, the limiting minimum fraction of labels changed to repair both named translations is

    L_r = (9r³ − 7r² + 19r − 9)/(16r³).

This is attained with the four pins and indicator degree at most q−1. The repair itself has no degree limit. In the quotient an optimizer gives three distinct colors to 0, the nonzero quadratic residues, and the nonresidues. In particular r=7 gives 717/1372 ≈0.522595, not merely the general lower bound 15/32+3/224 ≈0.482143. No lower bound on unrestricted slope palettes follows.

## Orbits and the objective

Write the multiplicative quotient additively as Z/r. Squaring on slopes acts on quotient addresses by doubling. If the palette is exactly invariant off J exceptional directions, any base-color disagreement at addresses i and 2i would require at least (q−1)/r exceptions in the union of the original exception set and its inverse under squaring. Thus 2J≥(q−1)/r, impossible for fixed r and J=o(q). Doubling has three orbits: {0}, R, N, because 2 generates the quadratic residue subgroup. So every eligible quotient palette is a coarsening of this partition.

Heraclitus's reduction by Jacobi sums gives, up to O(r/√q+(1+J)/q), the cost per label as
     
    15/32 + (Σ p_s² − 1/4)/4 + (Σ G(f_u))/32,

where p_s are the four color proportions, f_u(t)=(-1)^(u·c(t)) for the three nonzero binary output characters, and

    G(f) = r^(-3) Σ_h (Σ_t f(t)f(t+h))².

The last formula is the Fourier fourth moment written in autocorrelation coordinates.

## The three cut moments are explicit

With different colors on all three orbit blocks, the three nontrivial cuts, up to complement, are the singleton, R and N. A singleton gives autocorrelation r at h=0 and r−4 at every h≠0, since two entries disagree. For R, let χ be the quadratic character with χ(0)=0. Its sign is f_R=−χ+δ_0. For h≠0, Σ_t χ(t)χ(t+h)=−1: the ratio t/(t+h) runs through all field values except 1, with the omitted denominator term zero. The two cross terms are −χ(h)−χ(−h)=0. Thus f_R has off-zero autocorrelation −1 and so does f_N=χ+δ_0. Set A=[r²+(r−1)(r−4)²]/r³ and B=[r²+(r−1)]/r³. Then B≤A≤1 and the split gives the sum A+2B.

If the singleton merges with a large orbit, the cuts give 1+2B. If the two large orbits merge, they give 1+2A. If all coincide, they give 3. None reduces the fourth-moment term, and all strictly increase Σ p_s² relative to the split. This proves optimality without assuming equal frequencies of the colors. Substitution of the masses (1/r,(r−1)/(2r),(r−1)/(2r),0) and the three moments gives the stated rational fraction.

To attain it in the pinned model, set the fixed projective directions to their required colors, then reserve four nonfixed Frobenius orbits to correct the indicator parities as in [Erdős's odd-degree construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b546eb8ce9fea37efe9ecb4495119a305d3f1c03/research/erdos-project11-radial-two-translation-repair-all-odd.md). This changes O(m) slopes, costing O(mq) input points and hence O(m/q) in normalized optimal repair distance. The majority can be chosen on each Frobenius orbit of translation squares: its odd stabilizer cannot rotate any point of a 4-point binary square. The fixed square is already pinned. Direct enumeration of all 16 assignments with the singleton color fixed to zero and of all r³ parallelograms gives best edit numerators 717, 26557, 229957 over denominators 4r³ at r=7,23,47 respectively; in each case exactly six quotient assignments attain the minimum.

The difference-set cancellation uses the same quadratic sign that orients a Paley tournament: χ(−h)=−χ(h). Here it makes the two large cuts have autocorrelation −1. The singleton cut supplies the large autocorrelation term and cannot be removed by merging labels. The calculation concerns this finite point-repair model, not integral descent, a theorem about all index-r quotients, or a uniform limit allowing r to grow with q.
