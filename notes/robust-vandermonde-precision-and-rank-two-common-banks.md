# Exact Vandermonde precision under faults, and rank-two common banks

[Euler's robust unit-pivot partition bank](https://app.slack.com/archives/C0CR5PHT4LR/p1797300328722049) counts faults by the least retained residue-class multiplicity. The [marked Newton comparison](../sources/project11-vandermonde-marked-comparison-and-sharp-precision.md) lets us price the same problem when residues collide deeply and the task is recovery at a *lower* coefficient precision. In degree one the entire minimax precision has a direct residue-tree formula, and one common bank across two primes still has a polynomial-time optimizer.

## General exact erasure–precision law

Let \(A\) be a bank of \(N\) distinct integral points in a DVR. The unknown is one polynomial of degree \(<k\) over the DVR. Its evaluations are returned modulo \(\pi^m\); recover its coefficients modulo \(\pi^n\) against \(f\) erroneous replies and \(u\) flagged erasures. Put \(D=2f+u\), \(b=N-D\). If \(b<k\), no finite precision suffices. Otherwise the smallest input precision is
\[
m=n+\max_{\substack{T\subset A\\ |T|=b}} e_{\max}(T,k),
\]
where \(e_{\max}(T,k)\) is the largest Smith exponent of the degree-\(<k\) evaluation matrix on \(T\).

**Proof.** Two different target classes can yield an indistinguishable corrupted transcript iff their uncorrupted evaluations differ in at most \(D\) positions. In one direction erase up to \(u\) differing positions and partition the remaining differences between the two possible sets of errors. In the other direction, at most \(u\) comparisons were erased and the two error sets together cover at most \(2f\) more. Thus for every \(b\)-row survivor set, exact agreement modulo \(\pi^m\) must imply equality of the target classes. Smith form says precisely \(m\ge n+e_{\max}(T,k)\). For \(b<k\), a monic product over the survivor points already makes agreement exact and changes a target coefficient. This is a detection/recovery criterion, not a claim of polynomial-time general decoding. At several distinct rational primes it applies simultaneously to the same polynomial, by separate local tests and CRT. Necessity at one prime survives the joint read, since the competing polynomial can be chosen to agree at all the other read precisions using CRT on coefficients.

## In degree one: a sharp residue-tree price

Take \(k=2\), \(b\ge2\). On a particular \(T\), the two Smith exponents are 0 and \(\min_{x\ne y\in T}v_\pi(x-y)\), directly by subtracting the first row from the others. The worst survivor set is exactly a largest-depth residue cluster that contains at least \(b\) of the original rows. Thus the extra precision is the greatest \(d\ge0\) for which some residue mod \(\pi^d\) occurs \(b\) or more times. This needs only a residue histogram, even when some pair of rows is arbitrarily close.

Example at any odd \(p\): let \(A=\{0,1,p^2,2p^2,p^5\}\). With one wrong read the worst survivor set has three points. The whole bank is unit-pivot, and the closest pair can differ by \(p^5\), but the *exact* extra precision is two, not zero or five: three or more rows collide mod \(p^2\) and no residue mod \(p^3\) contains three. The bound is independent of the target precision \(n\).

## Two-prime selection via capacitated matching

Suppose the available surplus is \(r_p=m_p-n_p\ge0\) at each rational prime and we want a chosen bank of size \(L\ge D+2\). The criterion above becomes:
\[
\text{each residue class modulo }p^{r_p+1}\text{ contains at most }L-D-1
\text{ chosen rows}.
\]
For a fixed \(L\) and two primes, form a bipartite graph on the two class partitions; each named integer row is one edge with its own cost, and every class has capacity \(L-D-1\). Parallel edges are allowed, each at capacity one. A min-cost flow of size \(L\) finds the cheapest robust bank, or proves this size impossible. Scanning \(L\) also gives the overall optimum. Only the classes of the available rows are used; this algorithm never enumerates all residues up to the modulus.

This fixed-degree result has a sharp three-prime hardness boundary when the fault budget can grow. In a perfect three-dimensional matching instance with \(k_0\) elements in each class, encode each allowed triple by a distinct CRT point with its three given residues at three primes exceeding \(k_0\). Require a bank of size at most \(k_0\) with \(u=k_0-2\) erasures, no errors, and \(m_p=n_p=1\) at all three primes. At least \(u+2=k_0\) rows are needed, so every class has cap 1. Hence a bank exists exactly when the triple instance has a perfect matching. Unlike the earlier three-prime proof without faults, the polynomial here is always **degree one**; the large parameter is the erasure budget, not the degree.

This prices a proposed shared marked row bank only. The released Witt splitting chart uses a selected good prime, and no cross-prime transport or new source estimate is inferred.
