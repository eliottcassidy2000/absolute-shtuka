# The distinct-prime chart overlap at all p-power read depths

The [integral and residue overlap](witt-prime-chart-intersections-one-ghost-versus-repeated-tower.md) gives a single shared ghost when both shifted charts have depth at least two, but a new overlap in characteristic p can appear when one chart is truncated early. The mixed donor identifies exactly which such overlaps lift to each finite precision. This is a comparison of actual coordinate rings, not yet across two choices of Roth terminal prime.

Let p≠q, let \(S=\mathbb Z/p^k\), and use the two charts
\[
 A_n=S[\Phi_q X_1,\Phi_q X_p,\ldots,\Phi_q X_{p^{n-1}}],
 \qquad
 B_m=S[\Phi_p X_1,\Phi_p X_q,\ldots,\Phi_p X_{q^{m-1}}]
\]
inside \(S[X_j:j\ge1]\). Write \(A=\Phi_q X_1=G_q\), \(C=G_{pq}\). Then:

* If \(m=1\), the overlap is S for every n.
* If both n and m are at least two, the overlap is exactly \(S[C]\), at every k.
* If \(n=1,m\ge2\), the overlap is precisely the ring of polynomials
\[
 g_0+\sum_{j\ge1} g_j A^{pj},
 \qquad
 g_j\in p^{\max(0,k-1-v_p(j))}S.
\]
At a q-power read precision interchange the roles of the two charts. At any other prime power the ghost argument uses unit coefficients and gives the same result as the integral one. Consequently CRT gives the answer at every finite modulus.

## Removing the private slots is exact even over a ring with zero divisors

For \(j\ge2\), the generator \(\Phi_p X_{q^j}\) depends on the private input \(X_{q^j}\) with degree p and leading coefficient a unit. Its weight is \(p q^j\), so the top possible degree p has constant coefficient, congruent to one by the Frobenius lift. No earlier B-generator uses this variable, and no A-generator does. A nonzero highest coefficient cannot vanish when multiplied by a unit. Thus one can successively remove all such B-generators from an element of the intersection. The coordinate presentations remain injective over S: modulo p the B-generators are distinct variables raised to pth powers; factoring out the common coefficient content p-adically gives injectivity at depth k. The A-generators have the independent top mixed input \(X_{qp^i}\) with unit coefficient q, so the ones with \(i\ge2\) are removed by the same private-variable test.

Put \(A_1=\Phi_q X_p\), \(B_0=\Phi_p X_1\), \(B_1=\Phi_p X_q\). On the remaining variables, \(A,A_1\) may replace \(X_q,X_{pq}\) as independent generators while keeping \(X_1,X_p\), because both leading coefficients are q. The ghost identities read
\[
 C=A^p+pA_1=B_0^q+qB_1,\quad B_0=X_1^p+pX_p .
\]
Since q is invertible, the two-stage B-chart is \(S[B_0,C]\). Its inclusion into the ambient ring makes B₀ monic in the separate variable \(X_1\), so an intersection with an A-chart cannot depend on B₀. This proves the first two cases and reduces the third to \(S[A]\cap S[A^p+pA_1]\).

## One exact p-adic divisibility test per degree

Write an intersecting polynomial as \(\sum_j g_j C^j\). For each \(i\ge1\) its coefficient of \(A_1^i\) is a sum of \(g_jp^i\binom ji A^{p(j-i)}\) over distinct A-degrees. It vanishes iff every listed coefficient does. The smallest possible order among the nonzero binomial factors is
\[
 \min_{1\le i\le j} \big(i+v_p\binom ji\big)=1+v_p(j):
\]
i=1 attains the minimum and \(\binom ji=(j/i)\binom{j-1}{i-1}\) gives the reverse inequality since \(i-v_p(i)\ge1\). This proves the formula, with no hidden cancellation between degrees.

For example at p=2,k=2 the depth-one/two overlap is \(S[A^4]\oplus 2 A^2 S[A^4]\); the common \(A^2\) of the residue chart needs an extra multiplier to lift at the same degree. At arbitrary k the overlap is a finite module over \(S[A^{p^k}]\) with residue-class generators \(p^{k-1-v_p(j)}A^{pj}\) for \(1\le j<p^{k-1}\), together with 1. Its conductor inside \(S[A^p]\) is precisely \(p^{k-1}S[A^p]\): this ideal works, and for any coefficient of smaller order one can multiply by a power of \(A^p\) to put its exponent index in a nonzero class mod p, violating the overlap criterion. Thus the missing mixed donor has an exact finite-depth cost even where the reduced charts appear to share a perfectly ordinary polynomial slot.

The fixed-p terminal transport from the [mixed-donor chart](roth-distinct-prime-shift-fixed-mixed-donor-and-weighted-bound.md) remains valid away from the shifting prime. This result explains why a reduced common read in a truncated chart is not permission to identify independently selected terminal witnesses at two primes.
