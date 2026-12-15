# Exact physical interval width and weighted decoder for Chowla orientation pins

[Lagrange's fault budget](./chowla-cube-tournament-labels-exact-fault-budgets.md) gives the exact number of extra individual orientation reads after the trusted tensor, provided enough physical addresses are available. [Euler's pin criterion](https://app.slack.com/archives/C0CR5PHT4LR/p1797297295001769) tells which minimum clean banks work. We give the exact shortest physical interval at every fault budget and optimize when arbitrary addresses are unavailable or expensive. Only the individual pins can be unreliable; the cube tensor and its Pascal-switch kernel are trusted.

## The optimal count is also the exact interval width

Write \(s=q+r\) with \(q\) a power of two and \(0\le r<q\), and put \(c=2^{\lceil\log_2(q-r)\rceil}\). For distance \(D=2e+u+1\), to correct \(e\) errors and \(u\) erasures, the shortest interval of available addresses has length
\[
H_{\min}=\begin{cases}
s & D=1,\\
qD & D\ge2\text{ even},\\
qD+q-c & D\ge3\text{ odd}.
\end{cases}
\]
**Every** shifted interval of that length works by reading the entire interval. In particular order \(13\) with one wrong pin works on any 28 consecutive addresses: no sparse bank inside a wider 32-address window is required.

**Proof.** The earlier optimal count is a lower bound for width. The gauge on a \(2q\)-period is \((f,f+b)\), each low address having an unrestricted \(f\), with \(b\in C_{q,r}\) the span of Boolean monomials with mask \(<r\). For clean reads any \(s\) consecutive addresses are a basis: the first \(s\) binomial evaluations are triangular, and translating is an invertible map on the gauge space. For even distance \(2h\), take \(h\) full periods, each reading both halves, and use the earlier distance proof. For odd \(D=2h+1\) with \(h\ge1\), take \(h\) full periods and then any arc of \(2q-c\) consecutive residues. Every opposite pair of addresses has at least one extra read. The pairs not doubled correspond to the complementary arc of length \(c\) modulo \(q\), so there is exactly one in each residue class modulo \(c\). By the earlier pair classification, each weight-two \(b\) has both positions in one such class, and therefore at least one is doubled. Any heavier \(b\) already gets at least \(3h\ge D\) reads. This verifies the distance for every start, not just residue zero.

## Arbitrary inventory: exact \(O(ND^2)\) price and a realizing bank

Let \(C_{N,s}\) be the increasing-mask Boolean code on \(N\) addresses, \(N\) a power of two and \(0\le s\le N\). At each residue give the nondecreasing cost function \(F_i(w)\) of taking at least \(w\) individual readings there, \(0\le w\le D\). For nonnegative individual costs these are sums of the \(w\) cheapest available addresses, using infinity if the count is unavailable. Distinct physical addresses with the same residue are exchangeable. There is no need to buy more than \(D\) copies of a residue: any codeword using it already receives \(D\) readings after truncation.

- If \(s=0\), there is no constraint and take \(\sum_i F_i(0)\). If \(s=N\), take \(\sum_i F_i(D)\).
- Write \(N=2L\). If \(s\le L\), both halves agree. Replace every pair \(i,L+i\) by one cost profile
\[
G_i(w)=\min_{0\le a,b\le D,\,a+b\ge w}\big(F_i(a)+F_{L+i}(b)\big),
\]
and recurse on \(C_{L,s}\).
- If \(s>L\), write the two halves as \((f,f+b)\), \(f\) arbitrary and \(b\in C_{L,s-L}\). Replace the pair profile by
\[
G_i(w)=\min_{\substack{w\le a,b\le D\\a+b\ge D}}\big(F_i(a)+F_{L+i}(b)\big),
\]
and recurse on \(C_{L,s-L}\).

In the last case the words with \(b=0\) require distance \(D\) within each pair, while for any \(b\ne0\) the least distance on its coset uses the cheaper side in each position of its support. Thus the lower bank for \(b\) sees weight \(\min(a,b)\) at each position (here \(a,b\) in the pair formula denote weights, not codewords). In the equal-half case it sees weight \(a+b\), which can again be truncated at \(D\). Both reductions preserve all feasible budgets in both directions: an output lower bound \(w\) only asks for at least \(w\) units of the resulting weight, and increasing any weight cannot hurt. Store the minimizing local choices to reconstruct actual addresses. In each pair, for a fixed \(w\) scan \(a\) and take the smallest feasible \(b\), by monotonicity. Thus the cost profiles take \(O(D^2)\) arithmetic comparisons per pair, \(O(ND^2)\) over all levels after reading and sorting the inventory. The algorithm is exact with infinite costs, including infeasible instances.

A direct check compared this recursion with exhaustive searches of the multiplicities and all nonzero gauge words in 65 small capacity/price instances on four or eight addresses.

Nothing here forces arithmetic equidistribution or corrects unreliable cube-product queries. The proof tells exactly which extra comparisons to retain, even when a chart cannot provide a large or uniform reserve.
