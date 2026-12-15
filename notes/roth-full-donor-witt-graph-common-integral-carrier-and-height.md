# An integral common carrier for the full Roth graph, including its donors

The [common carry frame](roth-carry-squarefree-ghost-frame-with-normalized-height.md) and its [all-index extension](https://github.com/eliottcassidy2000/math/blob/e639b2dae9e555dd9a822beac512e9a3f372b0bd/research/roth-carry-all-indices-ghost-height.md) start with Teichmüller input slots. The released first graph coordinate also has two independent higher donor slots. They fit in the same integral comparison, provided we keep the actual labelled donor coordinates rather than identify different prime-typical charts after splitting. The common graph formalism below is ordinary big Witt geometry ([Borger](https://maths-people.anu.edu.au/~borger/classes/copenhagen-2016/references/BGWV1.pdf)); the bounded-input estimate specifies an explicit arithmetic/archimedean frame for the released form graph.

## Integral simultaneous graph

Take \(R=\mathbb Z[X_j,Y_j:j\ge1]\) with the two named universal big Witt inputs, and write
\[
 G_n^X=\sum_{j\mid n}jX_j^{n/j},\quad
 G_n^Y=\sum_{j\mid n}jY_j^{n/j},\quad
 H_n=F(G_n^X,G_n^Y).
\]
There are integral graph coordinates \(Z_j\in R\), uniquely determined by \(\sum_{j\mid n}jZ_j^{n/j}=H_n\). To see this directly, write \(\psi_p\) for substitution of the pth power of every named input coordinate (fixing integer coefficients). One has \(\psi_p G_n^X\equiv G_{pn}^X\pmod{p^{1+v_p(n)}}\) and similarly for Y: the extra divisors of pn have exactly the needed p-power. The congruence carries through the integral polynomial F. Inverting the ghost equations inductively is integral: for \(p^r\Vert n\), compare the ghost for \(n/p\) after \(\psi_p\) with the equation at n. A term labelled d dividing \(n/p\) has \(Z_d^p\equiv\psi_p(Z_d)\pmod p\); powering to \(n/(pd)\) and then multiplying by d makes the difference divisible by \(p^r\). The other terms already have a coefficient divisible by \(p^r\). This carries every repeated-prime depth as well as the squarefree faces.

The commuting Frobenius lifts on the universal coordinate ring can be recovered in the same frame: apply the same existence test to the shifted sequences \(G_{pn}^X,G_{pn}^Y\). Their integral coordinates define the endomorphism \(\Phi_p\). It shifts ghosts exactly. The \(\Phi_p\) commute by ghost injectivity, and \(\Phi_p(X_j)\equiv X_j^p\pmod p\) (and similarly for Y) by the same triangular comparison against \(\psi_p G_j^X\) modulo \(p^{1+v_p(j)}\). The graph coordinates respect this shift because F has integral coefficients. On each p-typical projection the coordinates \(Z_{p^j}\) are exactly the value of F on the named p-typical Witt inputs: ghost equality over the integer universal ring proves the polynomial identity before reduction. This now includes both actual first-tail donors of [the released graph calculation](../sources/project11-roth-first-witt-carry-exact-inseparable-lane.md), not just the Teichmüller form carry. The mixed input coordinates are real common data: e.g. \(X_{pq}\) is not determined merely by declaring separate p and q coefficients.

## A usable height frame with named donor bounds

For a numerical evaluation or a weighted coefficient 1-norm on the polynomial ring, suppose
\[
 \|X_j\|\le M_X^j/(2j),\quad \|Y_j\|\le M_Y^j/(2j)
\]
for \(j\le n\); this condition is an explicit normalization of the input family, not an assertion about the released witness. For a degree-h homogeneous F put \(M=\max(1,M_X,M_Y)\), \(L=\max(2,\|F\|_1)\) and \(B=L M^h\). The weighted coefficient norm may be realized by assigning the specified radii separately to the named variables; it is submultiplicative and obeys the triangle inequality.

Then \(\|G_n^X\|\le M_X^n\), and likewise for Y, because with \(q=n/j\) each term normalized by \(M_X^n\) is at most \(j^{1-q}2^{-q}\); the distinct quotients sum to less than 1. Hence \(\|H_n\|\le L M^{hn}\). The first output satisfies \(\|Z_1\|\le B\,2^{-h}\), for positive h, since the two input heads are bounded by half their radii. Setting \(c_n=\|Z_n\|/B^n\) gives
\[
 n c_n\le L^{1-n}+2^{-hn}+\sum_{1<j<n,\ j\mid n}j c_j^{n/j}.
\]
Here \(L^{1-n}+2^{-hn}\le1\) for n≥2, so at prime indices \(c_p\le1/p\) without needing any coefficient cancellation. The composite inequality is bounded by the already verified [all-index scalar majorant](https://github.com/eliottcassidy2000/math/blob/e639b2dae9e555dd9a822beac512e9a3f372b0bd/research/roth-carry-all-indices-ghost-height.md) (same divisor terms, smaller constant). Thus
\[
 \|Z_n\|\le 3B^n/n,\qquad n>1.
\]
In particular the log-height per index is bounded by \(h\log M+\log L+O(1/n)\) in the same full-donor frame. A finite donor packet can always be put in the frame by taking \(M_X=\max_j(2j\|X_j\|)^{1/j}\) and similarly for Y. That explicit input cost cannot be discarded.

The construction proves a common lift of the **graph relation**, including its higher donor marks and ordinary shape/height in a specified frame. It does not identify the selected witness coefficients or the actual auxiliary table across primes; those are not functorial consequences of Witt evaluation of one fixed F. The next comparison is to locate actual source subspaces stable under these ghost shifts, rather than infer their compatibility from the graph alone.
