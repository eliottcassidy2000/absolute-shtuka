# The Legendre carry's Witt-border centering is a Fermat quotient

[Euler's cyclic-border dictionary](https://app.slack.com/archives/C0CR5PHT4LR/p1797299687103239) identifies the top Witt section with the Legendre/Hasse polynomial from [THM-4711](https://github.com/eliottcassidy2000/math/blob/09a6232c6c1227bf7b406caa86b44ccc2df95fb4/01-canon/theorems/THM-4711-legendre-wronskian-and-binomial-cube-lucas-carry-divisibility.md) and isolates the necessary additive normalization at \(x=1\). That normalization is usually **nonzero**. It is exactly a standard Fermat quotient, and it makes the carry anti-reciprocal without changing the period.

Let \(h=(p-1)/2\), \(a_k=\binom hk^2\), \(H_i=\sum_{j=1}^i 1/j\) in \(\mathbb F_p\), and
\[
f(z)=\sum_{k=0}^h a_k z^k,\qquad
g(z)=\sum_{k=0}^h a_k\,4(H_{2k}-H_k)z^k,\qquad
q_p(2)=(2^{p-1}-1)/p\bmod p .
\]
These are the normalized period and actual first Lucas-carry companion of the indicated Legendre block. For every odd \(p\),
\[
g(1)/f(1)=4q_p(2),\qquad
z^h g(1/z)+g(z)=8q_p(2)\,f(z).
\]
In particular for \(p=7\), \(f(1)=g(1)=-1\pmod7\), so the uncentered \(g(1)\) cannot be discarded.

**Proof.** Separate the odd and even denominators in \(H_{2k}\). Since \(1/2=-h\) in the field,
\[
4(H_{2k}-H_k)=2(H_{h-k}-H_h-H_k).
\]
On adding the reflected coefficient \(k\mapsto h-k\), the difference terms cancel and only \(-4H_h\) remains. The binomial coefficients \(a_k=a_{h-k}\) then give the polynomial reciprocity. Evaluating at 1 and using \(f(1)=\binom{2h}h=(-1)^h\ne0\) gives \(g(1)/f(1)=-2H_h\). Finally the first-order expansion of \((1+1)^p\) gives \(2q_p(2)=\sum_{j=1}^{p-1}(-1)^{j-1}/j=-H_h\), since the full harmonic sum vanishes. Substitution gives both formulas.

## The normalized section and its actual integral shift

Put \(g_c=g-4q_p(2)f\). Then \(g_c(1)=0\) and \(z^h g_c(1/z)=-g_c(z)\). Thus Euler's cyclic shear border has the normalized coefficients
\[
P(x)=f(x^m),\qquad J(x)=-g_c(x^m)/m,
\]
and its lower polynomial reverses sign under \(x\mapsto1/x\) with the degree factor \(x^{mh}\), while the upper polynomial is reciprocal. The Wronskian identity is unaffected by centering. It gives \(g_c'(1)=-f(1)\), so the root at 1 is simple; the normalized section has the expected marked local slope at every \(m\)-th root of unity.

The normalization also has a literal integer meaning. For \(p\ge7\) let \(u_k=\binom{2k}{k}^2\) and evaluate the unshifted and shifted \(p\)-blocks at \(x=16^{-1}\in \mathbb Z_p\). With the integral shift formula in THM-4711, the two block values satisfy
\[
\sum_{k=0}^{p-1} u_{p+k}\,x^k
\equiv 2^{4p-2}\sum_{k=0}^{p-1}u_k\,x^k \pmod{p^2}.
\]
Indeed the difference from four times the unshifted block is \(p\) times the actual carry block, whose ratio to the original block modulo \(p\) is \(4g(1)/f(1)=16q_p(2)\). Now \(4+16p q_p(2)\equiv4(2^{p-1})^4\pmod{p^2}\). This counts the first real carry of one specified integral block, not a new all-prime transport principle. The anchoring constant vanishes modulo \(p\) exactly when \(2^{p-1}\equiv1\bmod p^2\).

The field-level reciprocity and centering were checked directly at all 24 odd primes through 97; the argument above is uniform. No arithmetic claim about the released absolute comparison is made.
