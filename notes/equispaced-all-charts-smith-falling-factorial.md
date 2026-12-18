# All t-site charts on an arithmetic progression: the exact Smith list

Let the marked addresses be \(0,M,2M,\ldots,(n-1)M\), with \(M\ge1\). Let \(L_t\) consist of integer reports that admit an integer polynomial on every \(t\)-site subset (not just consecutive windows). Let \(L_n\) be the global interpolation lattice. Write \(c_k=\Delta^k v_0\), \(r_k=\min(k,t-1)\), and
\[
H_{k,r}=\mathop{\rm lcm}_{\substack{S\subseteq\{1,\ldots,k\}\\ |S|=r}}\ \prod_{i\in S}i,\qquad H_{k,0}=1 .
\]
Then the full \(t\)-chart condition is *diagonal*:
\[
 M^{r_k}H_{k,r_k}\mid c_k\quad(0\le k<n).
\]
Consequently the integral obstruction has Smith factors
\[
\frac{M^kk!}{M^{r_k}H_{k,r_k}}\qquad(0\le k<n).
\]
At a prime \(p\), the factor in position \(k\) has exponent
\[
 (k-r_k)v_p(M)+\sum_{a\ge1}\max\bigl(0,\lfloor k/p^a\rfloor-r_k\bigr).
\]
This fills in arbitrary \(t\)-charts between the [pair-and-sliding bank](https://github.com/eliottcassidy2000/math/blob/c52ff56567b56440f30dbe61563d50f95c3cb289/research/absolute-shtuka-pairwise-sliding-newton-smith-ledger.md) and the [all-one-puncture case](https://github.com/eliottcassidy2000/math/blob/f701d4dec37bb266ae91f44b38ab2e7ac75c93b3/research/absolute-shtuka-all-punctures-one-hidden-integral-mark.md). It also covers progressions whose deeper residue tree is not equidistant.

## Sufficiency: falling-factorial blocks under a divided difference

It suffices to show that \(M^{r_k}H_{k,r_k}\binom{X/M}{k}\) passes all \(t\)-charts. On integer index sites first consider an order-\(j\) divided difference of \(\binom{Y}{k}\), where \(0\le j\le r_k\). In the divided-difference product rule applied to \(\prod_{i=0}^{k-1}(Y-i)\), a linear factor either contributes its value at the current node or one first divided difference, equal to 1. Higher differences vanish. Every surviving term therefore deletes \(j\) linear factors and assigns each of the \(j+1\) remaining consecutive blocks to its own integer node in order. If the lengths are \(\ell_0,\ldots,\ell_j\), then \(\sum\ell_i=k-j\), and the term is divisible by \(\prod\ell_i!\): each block is a product of consecutive integers.

For \(q=p^a\), the equality \(k=\sum_i(\ell_i+1)-1\) implies
\[
 \lfloor k/q\rfloor\le j+\sum_i\lfloor\ell_i/q\rfloor .
\]
Hence the numerator’s valuation is at least \(\sum_a\max(0,\lfloor k/p^a\rfloor-j)\), for every term and therefore for the sum. On dividing by \(k!\) the denominator's \(p\)-valuation is at most \(\sum_a\min(j,\lfloor k/p^a\rfloor)=v_p(H_{k,j})\): the lcm selects the \(j\) indices with greatest \(p\)-valuation. Changing sites from \(Y=i\) to \(X=Mi\) introduces the extra factor \(M^{-j}\). Since \(M^j H_{k,j}\mid M^{r_k}H_{k,r_k}\), all requisite Newton coefficients on every chart are integral. If \(j>k\) the divided difference is zero. This argument works for any selected chart, not only a window.

## Necessity: a pivot at the last site of a prefix

The integer Pascal transform is unimodular, so the reports have the unique expansion \(v_i=\sum_k c_k\binom{i}{k}\). Induct on \(k\). Subtract the terms of smaller index, which pass by sufficiency and the induction hypothesis. The remaining report has zero values at sites with indices \(<k\) and value \(c_k\) at \(k\). Test \(k\) together with any \(r_k\) earlier indices \(i_1,\ldots,i_{r_k}\); if this chart is smaller than \(t\), extend it to a full chart and restrict back. Its leading divided difference is \(c_k/[M^{r_k}\prod_j(k-i_j)]\), which must be integral. Taking the lcm as the earlier indices vary proves the divisibility.

For \(t=n\) one has \(r_k=k\) and \(H_{k,k}=k!\). Quotienting the diagonal lattices gives the displayed list. The \(p\)-exponents vanish for \(k<t\) and then increase weakly in \(k\); thus these are invariant factors in divisibility order, not merely an unordered cyclic decomposition.

## Exact comparisons and scope

* At \(0,2,4,6,8\) the bank consisting of all pairs and sliding triples leaves \(\mathbb Z/2\oplus\mathbb Z/16\) by the earlier calculation. Observing *all* triples leaves exactly \(\mathbb Z/2\oplus\mathbb Z/4\). E.g. the report \((0,0,0,0,96)\) passes every triple but has exact global denominator 4.
* At unit spacing, every \(t\)-chart test implies global integral interpolation iff \(t\ge\lceil n/2\rceil\). The prime 2 realizes the worst first-level cluster. For general \(M\) and \(t<n\), every prime dividing \(M\) keeps at least one hidden factor, agreeing with the [residue-cluster criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/34cf95ac6a931394d96a5fe8969ea36291da5720/notes/multi-puncture-interpolation-residue-clusters.md).
* The exact largest denominator is the last factor; using it as the single clearing multiplier in the existing Lagrange norm estimate clears *the same* rational interpolant. The mechanism is a local integer-lattice calculation. It does not supply a global shtuka or Frobenius comparison.
