# Heterogeneous local jets and a shallow final read: one congruence pivot

This extends [the residue-separated late-anchor precision rule](https://github.com/eliottcassidy2000/absolute-shtuka/blob/836c9dcca3a11d2a70412125252bf44c9bd76af8/research/heraclitus-project11-witt-late-anchor-exact-residue-isolated-precision.md). The depth of the final read may now be **smaller or bigger than each base read**, and each base Hasse coefficient may have its own depth. This is an exact integral polynomial observation model. It does not identify a released Lean object or give global shtuka descent.

Let \(\mathcal O\) be a DVR, uniformizer \(\pi\), and take base anchors \(a_i\) in distinct residue classes, multiplicities \(m_i\), \(s=\sum m_i\), and \(\deg P\le s\). Read the \(j\)th base Hasse coefficient to depth \(k_{ij}\), \(0\le j<m_i\), and \(P(c)\) to depth \(\ell\) at a distinct integral \(c\). Seek the exact target precision at any integral \(y\). As usual work with a difference \(P\) whose observed readings vanish.

Divide by the last linear factor:
\[
P= z+(X-c)U,\qquad z=\pi^\ell w,\qquad \deg U<s.
\]
Write \(u_{ij}\) for the base Hasse coefficients of \(U\), and \(d_i=a_i-c\). The congruences are
\[
d_i u_{ij}+u_{i,j-1}+{\bf1}_{j=0}z\equiv0\pmod{\pi^{k_{ij}}},\quad u_{i,-1}=0.
\]
At a unit \(d_i\), give every right side its own free slack \(\pi^{k_{ij}}e_{ij}\) and solve forward. At most **one chart** has nonunit \(d_i\). In that chart begin at its top with \(u_{i,m_i-1}=T\) free. Give rows \(j\ge1\) their own scaled slacks and solve backward using \(u_{i,j-1}=\pi^{k_{ij}}e_{ij}-d_i u_{ij}\). There is no division by a nonunit. Only its \(j=0\) row remains.

Let \(x\) collect all free parameters (including the final-read parameter \(w\)). The monic CRT for residue-separated anchors is integral, so the assigned local jets determine an integral \(U\) uniquely. Write \(P(y)=b\cdot x\) by Hermite evaluation. In the special chart the remaining constraint is \(a\cdot x\in\pi^k\mathcal O\) with \(k=k_{i0}\) and \(a\cdot x=z+d_i u_{i0}\). If there is no constraint, the answer is just \(\min_j v(b_j)\). Otherwise choose \(h\) with \(v(a_h)=\alpha=\min_jv(a_j)\). The **exact number of guaranteed digits** is
\[
\min\left\{
v(b_h)+\max(0,k-\alpha),\quad
\min_{j\ne h}v\!\left(b_j-\frac{a_j}{a_h}b_h\right)
\right\}.
\]
Zero has infinite valuation. The all-zero row \(a\) is unconstrained. For proof, write
\(x_h=\pi^{\max(0,k-\alpha)}t-\sum_{j\ne h}(a_j/a_h)x_j\);
all remaining parameters are independent and integral. Substitution gives the displayed generators of the target ideal. The minimum is attained by a generator, and is not just a lower bound. In the common-depth deeper-final regime the same elimination specializes to the preceding result. The min-of-adjusted-targets form retains cancellation across the final-read slack and the near-residue chart.

**A shallow-final example.** Over \(\mathbb Z_3\), give the base \(0\) its value and first derivative at respective depths 3 and 1, and the base \(1\) its value at depth 2. Give \(P(3)\) at depth \(\ell=1\) and ask for \(P(6)\). Here \(d_0=-3\), \(u_{00}=3(e_{01}+T)\), and the final parameter satisfies \(3w-9(e_{01}+T)\equiv0\bmod27\). Thus with \(S=e_{01}+T\), \(w=3S+9t\), and direct Hermite evaluation gives \(P(6)=180S-90T+1485t-1458e_{10}\). The target precision is **2**, deeper than the final read, despite unequal chart-jet depths. An independent coefficient census modulo 27 gives 729 compatible cubic coefficient vectors and target residues exactly \(0,9,18\); for example \(X^2+8X^3\) attains residue 9.
