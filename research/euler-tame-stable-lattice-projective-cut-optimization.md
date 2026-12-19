# A tame stable lattice has an exact cyclic cut problem

The [ramified trace hull](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b3788cc1a1de79cafb3981667a49608cdc043fe7/research/hadamard-ramified-orbit-sum-trace-hull.md) minimizes the defect for one integral representative, then tests scalar shifts modulo the ramification degree. In the totally tamely ramified cyclic case, for a stable lattice, those shifts have a closed description and may require different choices for spread and determinant.

Take a local base $K$ containing the $e$-th roots of unity, and a tame cyclic extension $L=K(\pi)$ with $\pi^e$ a base uniformizer and generator $\sigma(\pi)=\zeta\pi$, $\zeta$ primitive. Work in a common base frame of $L^r$. For a stable full $O_L$-lattice $M$, the integral character projectors
$$
x\longmapsto \frac1e\sum_{j=0}^{e-1}\zeta^{-ij}\sigma^j x
$$
split it as $\bigoplus_{i=0}^{e-1}\pi^i B_i$ over $O_K$, where $B_i$ are lattices in $K^r$. Multiplication by $\pi$ gives
$$
\pi^e B_{e-1}\subseteq B_0\subseteq B_1\subseteq\cdots\subseteq B_{e-1}.
$$
Thus these are precisely the preimages of a flag in $B_{e-1}/\pi^e B_{e-1}$. Lift a basis adapted to the flag. In this one base basis $M$ is diagonal, with entries $\pi^{s_j}O_L$, $0\le s_j<e$, where $s_j$ is the first level containing that basis direction. The trace hull is the extension of $B_{e-1}$, and the defect exponents are exactly the $s_j$.

Upon multiplying $M$ by $\pi^t$ for any $t$, the base hull in direction $j$ becomes the extension of the largest base power allowed by $t+s_j$, with exponent $e\lfloor(t+s_j)/e\rfloor$ measured over $L$. The defect vector is therefore the sorted residues $(t+s_j)\bmod e$. This computes every scalar-shift candidate, not just whether one descends. In particular it descends projectively iff all $s_j$ agree.

For the primitive projective Smith vector subtract the smallest residue, and for determinant depth sum that normalized vector. Every cut can be shifted further until its first observed residue is zero, without changing the normalized vector. Thus one need only cut the circle at an occupied residue. The least largest primitive exponent is $e-G$, where $G$ is the greatest cyclic gap between occupied residues (use $G=e$ for a single residue). The least primitive determinant depth is the minimum, over the same cuts, of the sum of forward distances, with multiplicity. These two objectives need not use the same cut. For example for $e=8$ and residues $(0,0,1,5)$, the spreads for cuts at $0,1,5$ are respectively $5,7,4$, and their determinant depths are $6,18,10$. The spread-minimizer and determinant-minimizer differ.

This is explicitly a stable lattice in a chosen base frame; the character projectors are integral because the ramification is tame. It does not replace the trace hull in the wild case or provide cross-prime gluing.
