# One quadratic norm for every place in a prescribed finite jet

The [one-height atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/shared-height/README.md)
asks for the same integral mark at all places. This theorem extends the
[one-prime reduced-basis continuation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5e1ecb69beb88517eb0b21290f85409cde881fd7/notes/same-jet-opposite-height-tails.md).
It gives one algebraic slope and one norm, rather than a separate good
continuation for each place. It also gives one common primitive direction
with very bad excursions in a second continuation.

**Setup.** Let \(S\) be a nonempty finite set of rational primes, \(P=\prod_{p\in S}p\).
Prescribe arbitrary prefixes \(c_p\equiv a_p\pmod{p^{n_p}}\), with
\(D_0=\prod p^{n_p}\). Choose the common CRT integer \(a\bmod D_0\), and put
\(L_0=\{(x,y):x+ay\equiv0\bmod D_0\}\), \(\lambda_0=\lambda_1(L_0)\).
At deeper depths \(t_p\ge n_p\), write \(D=\prod p^{t_p}\).

**Uniform continuation.** In the one quadratic field
\(K=\mathbb Q[\theta]\), \(\theta^2-\theta+P=0\), there is a global
irrational \(c\) whose image under one designated embedding into each
\(\mathbb Q_p\) extends the prescribed prefix there. For the simultaneous
lattice
\[
 L_{\mathbf t}=\{(x,y)\in\mathbb Z^2:x+c_p y\equiv0\bmod p^{t_p}
          \text{ for all }p\in S\},
\]
one has
\[
 \lambda_1(L_{\mathbf t})\ \ge\
 \frac{\lambda_0}{2(2P+\sqrt P)}\,\sqrt{D/D_0}.
\]
In particular the worst length of a shortest integer representative of
a residue class modulo \(L_{\mathbf t}\) is \(O(\sqrt D)\), uniformly over
the entire depth grid (constant depending on the original jet and \(S\)).

**Proof.** Each \(p\in S\) selects the simple local root \(\theta\equiv0\bmod p\).
Let \(B_1,B_2\) be a Gauss-reduced basis of \(L_0\). As in the one-prime proof,
\(z=sB_1+rB_2\) gives \(\max(|s|,|r|)\le2\|z\|/\lambda_0\). In this basis the
coordinates of \(e=(D_0,0)\) are primitive since \((e,f)\), \(f=(-a,1)\),
is an integral basis of \(L_0\). At each \(p\), choose coefficients mod \(p\)
equal to \((1,0)\) or \((0,1)\) to read a unit coordinate of \(e\). CRT gives
integers \(0\le A<P,\ 1\le B\le P\) with these choices at every place.
Use the single field-linear form on the integral coordinate pair
\(\psi(z)=(A+\theta)s+Br\). It reads a unit on \(e\) at all marked places.
Set \(c=a+D_0\psi(f)/\psi(e)\); it is nonrational since the columns \(e,f\)
are rationally independent and \(A+\theta,B\) are rationally independent.
The identity \((x+cy)/D_0=\psi(z)/\psi(e)\) holds on \(L_0\).

For \(z\ne0\) in the simultaneous deeper lattice, \(p^{t_p-n_p}\)
divides \(\psi(z)\) at the designated embedding. Its conjugate is also
integral there. Thus \(D/D_0\) divides the *same nonzero integer*
\(N_{K/\mathbb Q}(\psi(z))\). Both complex embeddings of \(\theta\)
have absolute value \(\sqrt P\). The norm is bounded above by
\((2P+\sqrt P)^2 \max(|s|,|r|)^2\). This proves the bound. The
simultaneous congruence map is onto by choosing \(y=0\); the index is
exactly \(D\). Planar basis reduction gives the asserted covering radius.
No independence of places is used.

**Opposite continuation, with a common mark.** Choose positive integers
\(m_j\) with \(m_{j+1}/m_j\to\infty\). At every \(p\in S\) use the same
digit series \(c'_p=a+D_0\sum_jP^{m_j}\). The series is irrational at every
\(p\): a rational expression would make the nonzero integer difference
to its rationally cleared truncation divisible by \(p^{m_{j+1}}\) while
its real size is only \(O(P^{m_j})\). At the synchronized depth
\(t_p=n_p+m_{j+1}\), all places have the **same** short primitive line,
represented by \((-a-D_0\sum_{i\le j}P^{m_i},1)\). Hence the worst lift
height has limsup exponent \(1\) along these synchronized depths. For a
fixed small normalized threshold the common line actually certifies
long simultaneous bad windows. For example, fix \(0<\eta<1\) and take
all common increments \(k\in[\eta m_{j+1},m_{j+1}]\); that vector has
relative length tending uniformly to zero there. At each individual
prime, the vector's length is negligible against \(p^{(n_p+k)/2}\)
as well. This is an explicit contrast to the
[independent-Haar different-line benchmark](https://github.com/eliottcassidy2000/math/blob/49cb9017e88b6b27c89fc28a9b1ecbcb34fd31f9/research/heraclitus_simultaneous_haar_height_runs_different_lines_20261215.md).
For sufficiently late depths in those windows it is the unique short
primitive direction at each prime: a second non-collinear short vector
would have determinant smaller than the local index.

**Tournament dictionary.** The Hermite-basis matrices of the marked
congruence lattices can be encoded by
[marked cut matrices and integral relation gadgets](marked-tournament-integral-pullback-defects.md);
both continuations coincide in every such marked chart through the
specified prefix. Success in the balanced lane comes from one
archimedean norm applied to one marked lattice vector after all local
constraints, not from the finite comparison graph itself. Neither
continuation is claimed equal to the actual Fibonacci or S-unit shear.
