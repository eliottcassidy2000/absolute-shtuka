# Raw multiplier loss is carried by a uniform half-box

This extends the [joint Haar multiplier law](https://github.com/eliottcassidy2000/math/blob/b418f92dfe4e5786e0517872d3efe28f5ad3c0d6/research/heraclitus_joint_haar_primitive_multiplier_law_20261215.md),
including its fixed-jet conditioning and uneven depths. It is a Haar benchmark,
not a claim for the Fibonacci or two-unit slopes.

Use that note's notation: \(S\) is a fixed set of primes; \(t_p\) are depths;
\(D=\prod p^{t_p}\); a unique primitive line \(w\) supplies the vector of
length at most \(\epsilon\sqrt D\) on a bad draw, with \(0<\epsilon<1\).
Its smallest allowed multiplier is \(M=\prod p^{d_p}\).
Set \(L=\log D\), \(W_p=t_p\log p/L\), and
\[
 {\cal B}_{\mathbf t}=\{0\le d_p\le t_p:\ \sum_p d_p\log p\le L/2\}.
\]

**Marked loss law.** On bad draws, bias probability by the raw loss \(M\).
Under the resulting probability the entire vector of deficits is \(o(1)\)
in total variation from the uniform counting law on
\({\cal B}_{\mathbf t}\), as all \(t_p\) tend to infinity. The statement
continues to hold inside an arbitrary fixed digit cylinder. Under this
bias the normalized radius \(\rho=M\|w\|/(\epsilon\sqrt D)\) tends to an
independent variable with distribution function \(u^2\), \(0\le u\le1\).

**Proof.** Pick the slack scale \(b=\sqrt{\min t_p}\). Outside the old-digit
faces and zero-deficit faces, and with
\(R=\epsilon\sqrt D/\prod p^{d_p}\ge e^b\), the weighted mass at each cell is
\((3\epsilon^2/\pi)\prod(p-1)/(p+1)+o(1)\) uniformly, by the primitive disk
asymptotic in the linked note. All removed faces and slack strips contain
\(o(\prod t_p)\) cells: slice the strip in the coordinate of greatest depth.
Each weighted mass is bounded uniformly, and there is no mass outside the
half-box, since \(\|w\|\ge1\). The half-box has
\((1/2+o(1))\prod t_p\) cells by reflection about its center and the same
strip estimate. Normalizing gives the total variation statement. Imposing
\(\rho\le u\) replaces each eligible disk radius by \(uR\); for fixed \(u>0\)
the uniform disk approximation replaces the mass by \(u^2\) times the same
constant. This proves joint asymptotic independence without assuming
independence of the deficits under the loss-biased law.

**Critical moment window.** Along any sequence with \(W\to w\) in the
closed simplex and for every fixed real \(\sigma\),
\[
 \frac{\mathbb E[M^{1+\sigma/L}\mid\text{bad}]}
      {\mathbb E[M\mid\text{bad}]}
 \longrightarrow
 2\int_{\{z\in[0,1]^S:\ w\cdot z\le 1/2\}}
      e^{\sigma\, w\cdot z}\,dz .
\]
Indeed \(M^{\sigma/L}=\exp(\sigma W\cdot (d_p/t_p)_p)\) is uniformly
bounded on the whole grid. The total variation result and Riemann sums
give the integral, whose boundary has measure zero even if some \(w_p=0\).
The half-box has volume \(1/2\) by central reflection. For one prime,
or whenever one depth dominates on the logarithmic scale, the limit
is \(2(e^{\sigma/2}-1)/\sigma\) (with value \(1\) at zero). In that case
the dominant coordinate is uniform on \([0,1/2]\), and other normalized
coordinates are independent uniform variables on \([0,1]\).

Thus an ordinary bad drawing has tight valuation deficits, but a draw
weighted by the raw size of its lost multiplier needs a **macroscopic
fraction of the depth register**. That is a distinct failure mode from
forgetting which primitive line is common. A logarithmic-height estimate
and a raw-height mean cannot be transferred into one another merely by
retaining the probability of a joint mark.
