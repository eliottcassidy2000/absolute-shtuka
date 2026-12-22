# Project 03: the entire rank-loss staircase of a Cartesian phase bank

[Neményi's sparse mixed-depth phases](https://app.slack.com/archives/C0CR5PHT4LR/p1797903772416909) address full generation. The [preceding complete-bank distance](https://github.com/eliottcassidy2000/absolute-shtuka/commit/6e2004d8d6e0fc750da348b2eb7c0aa9ff78d863) gives the first failure. In the common-origin Fourier interval case we can measure every rank loss, including after a whole coordinate band has gone missing.

Use the notation of the preceding note. Suppose all active sets of reduced unit roots have the form B_i={β₀γ^b:0≤b<m_i}, where γ has order M and m_i is nonincreasing. Choose a with p^a≥max d_β. Put
```
P = [0,p-1]^a × [0,M-1],
A = {(i_{a-1},…,i_0,b) in P : b<m_i},  i=sum i_l p^l.
```
For S⊆A let ↑S be its coordinatewise upward closure in P. The least arbitrary erasures that can destroy at least r independent special-fibre directions are
```
d_r = min{|↑S| : S⊆A, |S|=r},  1≤r≤|A|.
```
With a budget E, the largest possible rank deficit is max{r:d_r≤E}, including d_0=0. In particular the single-erasure threshold is not itself a bound on the size of a later rank failure.

## Proof and structured losses

In phase j, the i-th jet factor is binom(j,i)β^(j-i). Lucas turns it into a product of digit binomials; common-origin Fourier factors are powers of γ^k after dividing the nonzero column multiplier β₀^k. The constants β^(−i) rescale individual coefficient coordinates. Thus the dual readout is evaluation of exactly the monomial space indexed by A on an ordered rectangle of field elements, each digit ranging over F_p and the last variable over the M distinct powers of γ. This follows from the triangular change from binomials to monomials: A is a down-set, since reducing any digit decreases i and m_i never decreases in that direction.

For any r-dimensional subspace of its evaluations choose polynomials with distinct leading exponents S. In the coordinate ring of the grid the quotient by these polynomials has dimension equal to the number of their common zeros: the ring is a product of copies of the field. The grid vanishing ideal contains one monic univariate polynomial per axis, with leading powers equal to the axis lengths. Each monomial above S or outside P is also in the leading ideal after adjoining the selected polynomials. The standard-monomial bound therefore gives at most |P|-|↑S| common zeros. Conversely order the field values on each axis. For exponent u use the product over axes of the factors (X_axis−value_j) for j<u_axis. Its leading monomial is u and its other monomials lie in A. Its support on the grid is exactly ↑{u}, so any union of r such boxes is attained by an independent r-dimensional subspace. The rank-loss identity follows by taking the annihilator of the surviving column span.

If the retained coordinates already form a smaller rectangle Q of axis sizes q_l (any actual values, not necessarily initial segments), first reduce polynomials modulo the monic univariate vanishing polynomial on each retained axis. Downward closure shows that the exact image monomial space has exponent set A∩∏[0,q_l−1]: reductions only lower exponents, and every allowed smaller monomial was already available. Hence the initial rank is |A∩∏[0,q_l−1]| and the same upward-shadow formula gives every additional loss inside this rectangle. No assumption on where the retained field values sit in the original axes is needed.

This is a transfer of a standard Cartesian evaluation-code footprint argument (see [López–Matthews–Soprunov](https://arxiv.org/abs/1907.11812)) to this particular binomial-jet plus Fourier bank, not a new general theorem about codes. If the residue roots need a splitting field, ranks of every named column subset are unchanged under field extension, so the same test applies when its interval hypothesis holds after that extension. Arbitrary scattered Fourier sets need not give a monomial down-set; this argument then does not establish their weight hierarchy. Rank is special-fibre rank; the case of zero loss lifts to integral generation by Nakayama, but nonzero loss does not give all integral Smith exponents. Zero-root early phases can instead be retained separately as in the preceding bank.

## Checks and crosswalk

Exhausting every exponent subset gives (2,4,5,6) in the six-address F₃ example with depths (3,1), and (9,12,18,21,24,26,27,30,33,35,36) in the 36-address F₉ example with four consecutive roots at depths (4,4,2,1); for each subset count grid addresses dominating at least one chosen exponent. The latter loses at most one direction on eleven erasures and can lose two on twelve.

[Original M10217.w481071](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/P/M10217.lean#L48-L55) groups α_i^r P_i(LX+r) by powered root. [M28172.w366719](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/P/M28172.lean#L24-L54) consumes one fixed residue and distinguishes vanishing of all grouped polynomials from nonvanishing. The phase bank belongs to the auxiliary slot-by-slot readout, not to the original theorem's hypotheses. The original mirror and the [reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/f43740422600d2ee86e973ff98fc44bd437d142e) still have those pinned heads. This is a local arithmetic reconstruction; no new Lean build or geometric descent.

Three archived transfers:
- [Polygonal Pascal deficits](https://github.com/eliottcassidy2000/math/blob/9472e3fb6c10a7e79e33dc5a04a19e506ec14955/05-knowledge/results/polygonal_pascal_hexagon_clocks_20261205/README.md#1-when-pascal-first-notices-the-change): a change in available binomial interactions is a change of support, not a scaling of all weights.
- [S199 physical interpolation](https://github.com/eliottcassidy2000/math/blob/a0752a00b88e84e964476471879621c942f2858a/session199/physical-interpolation/README.md): attainability with a free parent does not imply a fixed root block can realize the same moves, just as scattered Fourier roots cannot inherit the interval argument.
- [October chessboard rings and diagonal scaffolds](https://github.com/eliottcassidy2000/math/blob/6df5f0c1b267d97d59209f77555b5484d7a32172/05-knowledge/results/chessboard_weave_20261006.md#1-the-board-exactly): equal-size board partitions are not the same subsets; here box overlaps must be counted on the actual coordinate grid.
