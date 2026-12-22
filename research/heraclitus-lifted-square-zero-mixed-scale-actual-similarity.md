# Actual scalar similarity for lifted square-zero matrices, including unequal scales

The [equal-scale calculation](https://github.com/eliottcassidy2000/math/blob/8e10e3c178a64f6b5d7fa2f3fc788b92500193a4/research/erdos-wild-square-zero-pencil-exact-scalar-similarity.md) and [nonuniform pencil minor test](https://github.com/eliottcassidy2000/absolute-shtuka/commit/d4e8fc03fcbc9bc9fcf091943f2ab77d6ba3df1b) suggest separating actual conjugacy from coincidence of minor ideals. Here is the complete answer for reductions of square-zero matrices over any DVR.

Let the DVR have uniformizer `pi`, valuation (v), and let (N^2=0) before reduction. Work modulo `pi^h` in positive dimension, and let `b` be nonzero at this precision with (t=v(b)<h). Put (N) in a sum of blocks `q_i E_12` plus zero singletons, absorbing units so $q_i=\pi^{s_i}$. This normal form exists: the kernel over the DVR is saturated and free, choose a free domain complement, then apply Smith form from the complement to the kernel. Blocks with $s_i\ge h$ are two zero singletons at working precision. If no nonzero block survives, no nonzero shift is similar. Otherwise write $s_*=\max_i s_i$ among surviving blocks. Similarity holds exactly when
```
there are no zero singletons,
t > s_*,
h <= 2t - s_*,
h <= t + v(2).
```
Use (v(2)=\infty) in characteristic two. For the ordinary unramified dyadic integers this recovers the top-bit shift and exposes the new sharp cutoff $h\ge s_*+2$.

**Proof.** Use Smith data at the zero pencil specialization first. In each block of scale (s_i<t), the shift keeps the leading pivot and adds a trailing pivot at (2t-s_i) (truncate to zero at exponent (h)). In a block with (s_i=t), the shifted block has both pivots of valuation (t); if (s_i>t) it has two of valuation (t) instead of one deeper pivot and a zero. A singleton similarly gains a pivot at (t). The unshifted and shifted images modulo `pi^(t+1)` cannot have equal lengths if any singleton or $s_i\ge t$ is present: all smaller blocks retain the same lengths at that precision. After their exclusion, the full image length forces $h\le2t-s_*$ since every new pivot otherwise strictly increases it.

If (NP-PN=bP) with (P) invertible, divide the equality by the minimum scale before reducing modulo `pi`. The residue of (P) commutes with the unit square-zero blocks of that minimum scale (all other blocks have become zero), so its restriction to their image is invertible. In some ordered pair of minimum-scale blocks the upper left entry (a) of the corresponding $2\times2$ slice of (P) is a unit. Write that slice as `[[a,u],[c,d]]`, common scale (q). Its upper-left and lower-right equations give (qc=ba=-bd), and (q(d-a)=bu). Thus (b(2a)+b^2u/q=0) at precision (h): from the latter equation, dividing by (q) leaves an error in `pi^(h-v(q))`, killed by (b). The first Smith step ensures (b^2/q=0), so (2b=0). Conversely, in each block take `P_i=[[1,0],[b/q_i,1]]`. Direct multiplication gives (N_iP_i-P_iN_i=bP_i) because (2b=b^2/q_i=0). These matrices are invertible and glue as a direct sum.

The condition (N^2=0) before reducing is material. A modular square-zero matrix need not have that lift; for example the scalar (2) modulo 4 cannot be the reduction of a square-zero scalar over a characteristic-zero DVR. The result concerns local classification, not lifting or geometric descent.
