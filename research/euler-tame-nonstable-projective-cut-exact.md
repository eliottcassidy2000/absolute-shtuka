# A tame nonstable lattice: orbit sum plus one constant determinant cost

The [tame circular-cut model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/851d9489a1ce7ba6edbbfea2220c96c8549967b1/research/euler-tame-stable-lattice-projective-cut-optimization.md) extends to an arbitrary, not necessarily Galois-stable lattice for the determinant objective. Work in its same totally tamely ramified cyclic setting, with ramification index $e$, generator $\sigma(\pi)=\zeta\pi$, and a common generic base frame. Let $M$ be the given lattice and $N=\sum_g gM$ its orbit sum. Put $D_0=\operatorname{length}_{O_L}(N/M)$. In a base basis, write $N=\bigoplus_i\pi^{s_i}O_L e_i$ with $0\le s_i<e$, as in the stable model.

Then the exact minimum primitive projective determinant depth of $M$ is
$$
D_0+\min_{c\in\{s_1,\ldots,s_r\}}\sum_i(s_i-c\bmod e),
$$
with each residue taken in $[0,e-1]$. In particular stability failure contributes an additive constant, not a new choice of cut.

For scalar phase $t$, $N_t=\pi^tN$ is the orbit sum of $M_t=\pi^tM$, since $g(\pi^t)/\pi^t$ is a unit. Write $H_t$ for the least descended hull; $M_t$ and $N_t$ have the same $H_t$ because every descended lattice is stable. Moreover $M_t\subseteq\pi H_t$ iff $N_t\subseteq\pi H_t$, since $\pi H_t$ is stable. A phase is therefore primitive exactly when at least one residue $(t+s_i)\bmod e$ is zero. No larger descended hull can make a nonprimitive phase primitive. In each allowed phase, the least determinant depth is $\operatorname{length}(H_t/M_t)$. The exact sequence with intermediate lattice $N_t$ splits that length into $D_0$ plus the circular sum of residues. This proves the formula.

The maximum Smith exponent cannot in general be computed by adding the two maxima: for extensions, those maxima give an upper bound but depend on whether the two obstructions occupy the same directions. For a fixed phase, the full vector of $M$ can still be read from the trace-hull Smith matrix. All statements concern a chosen ordinary local frame, not global descent.
