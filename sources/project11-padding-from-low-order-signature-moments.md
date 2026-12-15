# Bounding commuting-projector padding from low-order signature moments

The [exact joint-signature formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e83f05100eefca886e1bef58c34a95789547aa15/sources/commuting-projector-joint-signature-padding.md) says that the least extra dimension is \(\sum_s\max_p r_{p,s}-d\), where \(r_{p,s}\) counts signature \(s\) in the \(d\) named slots at prime \(p\). It also gives disjoint cosets with the same proper tests. Here the tests give a quantitative obstruction in the other direction: they bound how much multiplicity can hide in a single signature. The [signed-edge atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/signed-edge-orbit-defect/archive-notes.md) motivates using signed tests rather than just single-cut ranks.

## A common moment cap, including nonuniform tests

Take signatures in \(\{\pm1\}^r\). If all projections onto at most \(t\) cuts agree across the prime bank, take any nonempty family \(\mathcal F\) of coordinate subsets such that \(|A\triangle B|\le t\) for all \(A,B\in\mathcal F\). Put \(v_s=(\prod_{i\in A}s_i)_{A\in\mathcal F}\). The matrix
\[
                    M=\sum_s r_{p,s}\,v_s v_s^{\mathsf T}
\]
is independent of \(p\), because its entries are named moments of order at most \(t\). A signature with \(v_s\notin\operatorname{im}M\) is impossible, since \(\operatorname{im}M\) is the span of the positively occupied \(v_s\). Otherwise every \(r_{p,s}\) is at most
\[
                    \left\lfloor(v_s^{\mathsf T}M^+v_s)^{-1}\right\rfloor ,
\]
where \(M^+\) is the inverse on the image and zero on its orthogonal complement. In fact \(M-r_{p,s}v_s v_s^{\mathsf T}\) is positive semidefinite. Test it on \(M^+v_s\) and divide by the positive diagonal read. Summing the caps and taking the minimum with \(kd\), for \(k\) primes, bounds the padded dimension before subtracting \(d\). This is not a claim that all individual caps can be attained simultaneously.

## Uniform tests and an exact Fano-sized extremum

If every projection onto up to \(t\) cuts is uniform then \(M=d I\). For \(t=2e\) use all subsets of size at most \(e\); for \(t=2e+1\) use subsets of size at most \(e\) on the first \(r-1\) coordinates, both with and without the last coordinate. Their sizes are respectively
\[
 R=\sum_{j=0}^{e}\binom rj,\qquad
 R=2\sum_{j=0}^{e}\binom{r-1}j.
\]
Thus every full signature repeats at most \(\lfloor d/R\rfloor\). In particular \(d\ge R\), and the padding is at most
\[
          \min\big(kd,\ 2^r\lfloor d/R\rfloor\big)-d .
\]
This is the usual orthogonal-column argument for the binary orthogonal-array size bound with the extra multiplicity read retained.

For pairwise uniformity (\(t=2\)) take \(r=2^m-1\) and \(d=2^m=r+1\). Label coordinates by the nonzero \(u\in\mathbb F_2^m\). Use the \(d\) signatures \(s_u(v)=(-1)^{u\cdot v}\) as \(v\) runs through the vector space. Distinct nonzero \(u\)'s are independent in pairs, so every two-cut projection is uniform. Multiplication by any fixed sign signature gives a coset with the same projections. These cosets partition the cube into \(2^r/d\) disjoint banks. Assign distinct cosets to the first \(\min(k,2^r/d)\) primes and repeat a bank if necessary. This attains the upper bound:
\[
           \max\mathrm{padding}=\min(kd,2^r)-d .
\]
For the seven nonzero Fano coordinate labels, \(d=8\), there are sixteen disjoint banks, and the obstruction saturates at 120 extra slots despite every two-cut test agreeing. A finite replay enumerated the 16 cosets and verified all 336 pair marginals, each with counts \((2,2,2,2)\). This is a Walsh-character construction; the fact that eight also occurs in the tournament studies does not identify the two costs.

This is an exact statement for commuting split projectors with specified local signatures. It neither proves that the Witt cuts commute nor bounds the height of any integral lift.
