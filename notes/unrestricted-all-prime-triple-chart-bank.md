# Unrestricted triple charts: the sharp all-prime cost is n²/(3 log n)

On the \(n\) consecutive addresses \(0,\ldots,n-1\), let a bank be any fixed collection of physical three-site charts. It must infer every integral triple interpolation test at all primes, from the reports passing the tests in the bank. Then the optimum is
\[
 (1+o(1))\frac{n^2}{3\log n}.
\]
The bank is unrestricted: no chart is anchored at a Newton pivot and no lower-order tests are supplied free. This extends the [unrestricted pair-chart result](https://github.com/eliottcassidy2000/math/blob/7f577f68eb5c94da34b94b92a4e4bb87e1ec1abc/research/hardy-shtuka-unrestricted-pair-chart-bank-asymptotic.md), not the [one-pivot packing problem](https://github.com/eliottcassidy2000/math/blob/5aaa8232aecd80ce177ea2e22eaca7811ce07075/research/absolute-shtuka-common-puncture-bank-prime-packet-packing.md). Here is an exact formula for the large-prime part, giving the leading constant.

## The two duties at a large prime

Use \(p>\max(2,\sqrt{n-1})\), so all nonzero within-class distances have valuation exactly 1. Across residue classes interpolation splits by integral CRT.

A residue class of size \(m\ge3\) needs at least \(m-2\) charts lying *wholly inside* that class. To see the lower bound, give every report in the class the form \(p z_i\). All pair tests already pass. On three sites in the class, write the addresses as \(a+p y_i\), where the \(y_i\) are distinct mod \(p\). The remaining integrality constraint is that the three \(z_i\) values be affine in \(y_i\bmod p\). Each triple gives one linear condition; the fully affine subspace on \(m\) sites has codimension \(m-2\). Mixed charts impose no extra conditions on these particular reports. Conversely, two fixed anchors in the class and one chart with each other site suffice even for arbitrary reports. The tests enforce common values mod \(p\), then the normalized affine relation mod \(p\), and so all triples and pairs internal to the class pass.

A class of size 2 has a different duty: some selected chart must contain its two sites. Without such a chart, differing their reports mod \(p\) while leaving other classes at zero cannot be detected locally. With one such chart, no other restriction from that class is missing. Classes of size 1 have no duty.

Local witnesses for a missing condition are also valid for proving a lower bound on an all-prime bank of integer tests. One can choose integer reports with the prescribed \(p\)-adic values modulo a sufficiently high power (each divided difference uses finitely many denominators), and multiply by a \(p\)-unit divisible by sufficiently high powers of all other primes dividing any marked difference. All other local tests then pass without repairing the \(p\)-failure.

## Exact large-prime packing

No edge of the address graph has length divisible by two distinct primes above \(\sqrt{n-1}\). Therefore a chart wholly in a residue class of size at least 3 at one large prime cannot do either duty for another large prime. At its own prime it cannot include a size-2 class edge. The number of dedicated charts forced by these first duties is exactly
\[
 T_n=\sum_{\substack{\max(2,\sqrt{n-1})<p\le n/2\\ p\ \mathrm{prime}}}(n-2p).
\]
For each such prime all \(p\) classes have at least two sites, and the total of \((m-2)_+\) is \(n-2p\).

Build a graph \(G_n\) whose edges are the size-2 class duties over all large primes. Such a class can occur only for \(p>n/3\), and its two sites are exactly \(p\) apart. Every such distance is odd, so \(G_n\) is bipartite (even and odd addresses). A triple can cover at most two of these edges. Two edges in a triple share a vertex, so they come from the same connected component. Hence each nontrivial component with \(E\) edges needs at least \(\lceil E/2\rceil\) charts.

This lower bound is attained in every component. Assign each edge to one of its endpoints so that every vertex receives an even number, except for one odd vertex when \(E\) is odd. To construct the assignment, choose endpoint assignments on non-tree edges arbitrarily; then work leaf-to-root on a spanning tree, using each parent edge to correct the leaf parity. The root has the required remaining parity because the total count is \(E\). Pair the edges received at each vertex; a paired pair forms one physical triple, and a leftover edge can be padded by any third address (for \(n\ge3\)). Thus the exact large-prime optimum is
\[
 T_n+\sum_{C\in\mathrm{components}(G_n)}\left\lceil |E(C)|/2\right\rceil .
\]
The component rounding contributes \(O(n)\).

## Asymptotic and small primes

The number of size-2 duties is exactly
\[
 E(G_n)=\sum_{n/3<p\le n/2}(3p-n)+\sum_{n/2<p<n}(n-p)
\]
for all sufficiently large \(n\). The first range has only 2- and 3-site classes; the second has only 1- and 2-site classes. No edge is duplicated between primes. By the prime number theorem and partial summation, \(T_n\sim n^2/(4\log n)\) and \(E(G_n)\sim n^2/(6\log n)\). In particular the second duty contributes \(n^2/(12\log n)\) charts, not one third of its edge count: parity forbids a triple from filling all three edge positions.

For primes at most \(\max(2,\sqrt{n-1})\), add [one sparse local bank per prime](https://github.com/eliottcassidy2000/absolute-shtuka/blob/aec87281354075920aecd708e91e9459513bb474/notes/sparse-k-chart-bank-arbitrary-valuation-boards.md). At most \(n-2\) charts per prime cost \(O(n^{3/2}/\log n)\) altogether. Primes above \(n-1\) have unit distances and no requirements. This proves the constant \(1/4+1/12=1/3\) and approximates the finite optimum by the exact large-prime expression up to \(O(n^{3/2}/\log n)\).

The result is about recovering the full family of triple tests. It does not assert that passing those tests forces a single global integral lift, or anything about absolute shtuka descent.
