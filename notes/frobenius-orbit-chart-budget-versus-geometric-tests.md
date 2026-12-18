# A Frobenius-stable chart costs a whole residue orbit

A local coefficient-ring compression and a physical chart bank are different operations. The [unramified Smith presentation](https://github.com/eliottcassidy2000/math/blob/f95adf4f70338ab9e167c40309750c9892a646a6/research/weil-shtuka-local-minimal-smith-over-unramified-residue-orbits.md) can store one equation over an unramified extension rather than its several geometric conjugates. But if tests themselves must be Frobenius-stable, the same budget of geometric addresses tests *fewer marks in each residue cluster*.

## Full budget law

Let \(R\) be a complete DVR with finite residue field and \(R'/R\) a finite unramified Galois extension. The full set of distinct marks is Frobenius-stable. Assume each mark has the same unramified degree as its residue (equivalently, the stabilizer of its residue fixes the mark). Reports are equivariant under Frobenius.

Take an orbit \(O\) of residue classes of length \(d_O\), and choose a representative cluster of size \(m_O\). It lies in the degree-\(d_O\) unramified ring \(R_{d_O}\). Tests may use at most the stated number of geometric marks. Then:
* **All geometric charts of size at most \(t\):** on the representative cluster, this is exactly the \(\min(t,m_O)\)-site bank.
* **All Frobenius-stable charts of size at most \(B\):** on that same cluster, this is exactly the \(\min(\lfloor B/d_O\rfloor,m_O)\)-site bank.

The full obstruction is the direct sum, over residue orbits, of the local all-chart obstructions over \(R_{d_O}\), with each exponent repeated \(d_O\) times on restriction to \(R\). The [residue-tree recursion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/57468f993de25f96274a11ad00248397941504dc/notes/arbitrary-address-all-chart-smith-residue-tree.md) computes each block. A zero-test bank has the same effect as a one-site bank since the reports are already integral.

For \(t\ge2\), to infer the entire geometric \(t\)-site bank from stable charts for every possible report, the smallest budget is
\[
 \max_{O:m_O\ge2} d_O\min(t,m_O)
\]
(with value zero if the maximum is empty). For \(t=1\) no read is needed.

## Proof

A selected mark in the representative cluster determines its entire Frobenius orbit of \(d_O\) marks, exactly one in each conjugate residue cluster. Conversely every subset of the representative cluster is attainable by taking the union of its mark orbits. Thus the intersection of a stable chart with that representative has at most \(\lfloor B/d_O\rfloor\) marks, and all such subsets occur. Charts mixing residue classes impose no new conditions by integral CRT across unit-distance clusters. The rational remainder for a stable chart with equivariant reports is fixed by Frobenius by uniqueness; its integrality after extension is equivalent to integrality over the base. The same argument transports whole report lattices, and not just indices: a report on the representative may be chosen arbitrarily in \(R_{d_O}\) and determines its conjugates. Finally \(R_{d_O}/\pi^e\) restricts to \(d_O\) copies of \(R/\pi^e\).

For the budget lower bound, if the effective representative tests have size \(b<\min(t,m_O)\), use the report on that cluster from \(F(X)=(X-a)^b/\pi\) for \(b\ge1\); use \(b=1\) if no tests occur. Here \(a\) is an address in the cluster. It passes up through size \(b\) because mod \(\pi\) all those chart polynomials divide the numerator. On any \(b+1\) of the cluster's distinct sites its unique polynomial remainder of degree at most \(b\) is \(F\), not integral. Extend equivariantly to the orbit and set other reports to zero. This distinguishes the two banks. The case of empty test size still yields the counterexample on a pair, since the report values are integral. The matching upper bound follows directly from the effective test sizes.

## Exact quadratic example and unbounded loss

Over \(\mathbb Z_3[i]\), \(i^2=-1\), use \(i+3j\) and \(-i+3j\), \(j=0,1,2\). Frobenius interchanges the two clusters. A stable two-mark chart is one conjugate pair: the internal residue separation makes that chart integral for every equivariant report. The stable bank therefore leaves exponents \((1,1,2,2)\) over \(\mathbb Z_3\). Testing *every split pair* leaves \((1,1)\). Compensating requires stable charts of up to four marks.

More generally take \(m\) equidistant translated marks in each conjugate cluster with internal spacing valuation \(s\), using \(m\) distinct elements mod the base residue field as the scaled offsets. At budget \(db\), stable charts test \(b\) within a cluster but split charts test \(db\). If \(m>db\) the largest exponent changes from \(s(m-b)\) to \(s(m-db)\), a gap of \(sb(d-1)\), with all the respective directions repeated \(d\) times. This gap is a change of the observed lattice, not a loss caused by the coefficient-ring compression itself.

This uses genuine unramified equivariance at one prime. It does not supply an identification across primes or an absolute shtuka.
