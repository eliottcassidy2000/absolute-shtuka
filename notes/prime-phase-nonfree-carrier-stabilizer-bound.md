# Minimum nonfree carriers for odd-prime phase obstructions

[Shannon's regular-address construction](https://github.com/eliottcassidy2000/math/blob/7d04f4ae832ec25bb7e447d543cacbd98ffcde96/research/tournament_prime_phase_regular_transport_cohomology_20261215.md) gives every power and commutator obstruction on a free carrier. This calculates exactly what survives when the address set has stabilizers. It is for finite antisymmetric edge **phases**, not a claim that a released arithmetic map has these symmetries.

Let \(H=\mathbb F_p^d\), \(p\) odd, and let \(X=\coprod_i H/H_i\). A board assigns \(a(x,y)=-a(y,x)\in\mathbb F_p\). Its switching class permits addition of a gradient \(u(y)-u(x)\). If the class is \(H\)-invariant and \(X\) is nonempty, the translation lifts form a central extension by the constant switches \(\mathbb F_p\). Write \(\lambda(h)\) for the \(p\)-power of a lift, and \(B(h,k)\) for its commutator, in the central copy of \(\mathbb F_p\). These are linear and alternating bilinear respectively; the \(p\)-power linearity uses that \(\binom p2\) is divisible by \(p\). Let \(W=\sum_i H_i\).

**Theorem.** The pair \((\lambda,B)\) is realizable on the given board iff
\[
W\subseteq \ker\lambda\cap\operatorname{rad}B.
\]
Consequently the smallest number of vertices on any such \(H\)-carrier realizing the pair is
\[
p^{\,d-\dim(\ker\lambda\cap\operatorname{rad}B)}.
\]
A nonzero pure power mark needs only \(p\) vertices, a nondegenerate commutator needs all \(p^d\), and independent power and commutator directions can add to the exponent. The entire allowable scalar-obstruction space is the usual power/alternating space on \(H/W\), of dimension \(d-\dim W+\binom{d-\dim W}{2}\).

**Necessity.** If \(h\) fixes a vertex \(x\), the lift changes its phase by some additive value \(f_h(x)\); \(p\) repetitions contribute zero. Thus \(\lambda(h)=0\). If \(h\) fixes any two vertices \(x,y\), the board comparison of those vertices is unchanged, forcing \(f_h(x)=f_h(y)\). Now commute \(h\) past an arbitrary lift of \(k\) on the phase over \(x\): \(h\) also fixes \(k+x\), and the commutator is the difference of the two values of \(f_h\) there. It is zero. Thus \(H_i\) lies in the radical and in the power kernel, even if there is only one vertex in an orbit. Merely knowing the extension splits on a point stabilizer is insufficient: a commutator may still obstruct it against translations outside the stabilizer.

**Sufficiency.** Take a central extension \(E\) with the desired power/commutator data (for example the product of the carry and alternating cocycle formulas on a basis). Over the allowed \(W\) its preimage is central, abelian and of exponent \(p\). Choose a linear section \(s:W\to E\). On each orbit use the \(E\)-set \(E/s(H_i)\), projecting to \(H/H_i\). Its fibers are free phase torsors. Every element fixing a point acts on its phase by the same central shift at all points it fixes: over \(h\in W\) write it as \(z+s(h)\), and \(s(h)\) fixes the fibers over exactly those orbits whose stabilizer contains \(h\). Choose an origin in each phase torsor and propagate an initial value of an ordered-edge array along each ordered-pair orbit, adding the difference of the two phase translations. This is well defined since ordered-pair stabilizers have equal shifts at both ends. Subtract the transpose and divide by two; the added difference was already antisymmetric, so this yields a phase board with the same lifts. The central kernel and every lift are recovered from the board up to the common constant, since its host contains all pairs. Each orbit necessarily has at least the stated minimum size, and one orbit with stabilizer \(\ker\lambda\cap\operatorname{rad}B\) attains it. This construction need not be a faithful permutation action on the base addresses; the stated cost allows stabilizers. A faithful action is a separate additional requirement.

## Faithful address actions

Let \(w=\dim(\ker\lambda\cap\operatorname{rad}B)\). If one also insists that the permutation action on the addresses be faithful, the exact minimum is \(p^d\) for \(w=0\), and
\[
w\,p^{d-w+1}\qquad(w\ge1).
\]
For \(w>0\), discard orbits with full allowed stabilizer since they do not shrink the common kernel. For any other stabilizers put \(r_i=w-\dim H_i\ge1\). Zero intersection forces \(\sum_i r_i\ge w\), and the vertex cost is \(p^{d-w}\sum_i p^{r_i}\ge p^{d-w+1}w\), using \(p^r\ge pr\). Choose \(w\) coordinate hyperplanes in the allowed subspace to attain it. Thus retaining one faithful carrier is measurably different from allowing the scalar obstruction to factor through a quotient.

## Zero scalar obstruction still need not give a common comparison

When \(\lambda=B=0\), choose honest lifts and extract the characters \(\chi_i:H_i\to\mathbb F_p\) from the fixed-point phase shifts. They agree on pairwise intersections. A genuinely invariant board representative exists iff a single character of \(H\) extends all of them: remove that character from the lifts and transport a chosen phase origin around each orbit, which is well defined iff its stabilizer acts trivially. Conversely any invariant representative has constant-shift translation lifts, giving the extending character. Every pairwise-compatible system is realizable by the same ordered-pair propagation, using honest induced torsors with the specified stabilizer shifts. In particular the line circuit \(e_1,\dots,e_d,\sum e_i\), with signs zero on the basis lines and one on the last line, still hides an obstruction until all orbits are compared. Thus the scalar regular-return test and the common representative test are separate once the carrier stops being free.
