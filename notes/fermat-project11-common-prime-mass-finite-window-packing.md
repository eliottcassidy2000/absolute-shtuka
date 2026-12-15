# Project 11: the exact finite-window synchronization obstruction

[The pinned source audit](https://github.com/eliottcassidy2000/absolute-shtuka/commit/ff94d4843d598f83019132a4fe605f38d7ee8b4d) extracts an avoidance interface from the original Project 11 selector: input i has a pool P_i of terminal primes with log mass strictly greater than H_i. Avoiding forbidden integers charges just the log mass of their squarefree union. This note tests what that interface alone could synchronize *if* a separate argument supplied a common finite prime window W containing all the pools. Such a window is an additional hypothesis, not a consequence of the audited Lean code.

First remove forbidden primes F from W, where F can include all primes at or below a proposed cutoff as well as the forbidden divisors. Write N=W minus F, put w(p)=log p, and w(A)=sum of w(p) over A. For each input let c_i=w(W)−H_i. The complement B_i=W minus P_i then has w(B_i)<c_i. A common permitted prime exists precisely when the B_i fail to cover N.

## Exact sharp test from the interface alone

The hypotheses force a common permitted prime for all abstract admissible pools if and only if **there is no partition of N into boxes B_i with w(B_i)<c_i**. If counterexamples cover N, assign each covered prime to one covering box, discard everything outside N, and the strict budgets survive. Conversely a partition gives P_i=W minus B_i, which meets the original strict mass inequalities and has no common permitted prime. More generally the minimum possible common mass equals w(N) minus the maximum total weight of any subset of N that fits in these boxes. This is a discrete packing issue, not a claim that these model sets are realized by concrete arithmetic inputs.

In particular if sum c_i<=w(N), a common permitted prime is forced; indeed the common mass is strictly greater than w(N)−sum c_i. The converse can fail even with strict total slack: with two boxes and W=N={2,3,5}, choose c_1=c_2=1.75: total capacity 3.5 exceeds log 30, but no box can hold two primes since log 6>1.75. Both inputs can independently satisfy the interface while a common candidate is now forced purely by indivisibility. Thus summing heights can miss synchronization even after a common cutoff has been proved.

Without a common cutoff, for two or more distinct inputs the audited interface alone cannot guarantee any overlap: take one sufficiently large prime per input, all different. For the same marked base and varying stage thresholds, the source audit already proves synchronization by taking their pointwise maximum; that uses genuine monotonicity and does *not* depend on the hypothetical window.

The lesson for the deobfuscation is to look for actual cross-input transport, a common bound on terminal primes, or a finite candidate census. A shared selector proof or separate mass lower bounds do not supply them. No new Lean build or arithmetic upper bound is asserted.
