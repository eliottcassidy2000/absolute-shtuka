# One integral mark across many primes can be much shorter than a normalized CRT lift

[Project 11 Roth source map](../sources/project11-roth-three-carriers-and-prime-field-descent.md) shows that the terminal witness can be chosen over \(\mathbb F_p\), and its evaluation may be normalized to 1 *at that prime*. The original contradiction asks only for a nonzero evaluation. Imposing the normalization simultaneously across primes therefore adds an extra requirement. Here is an exact common-lift bound for a fixed rank-two lattice; the released proof does not assert that its witness spaces contain such a common lattice.

## Exact finite-direction cutoff

Let \(\Lambda=\mathbb Z b_1+\mathbb Z b_2\) be the same named integral lattice of admissible inputs at all primes in a finite set P. Suppose evaluation restricts to a nonzero linear row \(\ell_p\) on \(\Lambda/p\Lambda\) for each p. For a bound B in the named coordinates, assume every p in P exceeds \(2B^2\). The number of primitive directions up to sign with \(0<\max(|x|,|y|)\le B\) is
\[
N(B)=4\sum_{j=1}^B\varphi(j).
\]
At every such prime two distinct directions remain distinct: their determinant is nonzero and of magnitude at most \(2B^2<p\). A single nonzero row can therefore kill at most one of these directions. Thus a common admissible lift of coordinate height at most B exists for **every** family of marks iff \(|P|<N(B)\). For sharpness when \(|P|\ge N(B)\), assign one prime to each direction and let its kernel be precisely that direction modulo that prime. This also kills every nonprimitive multiple of that direction in the box. The direction count follows from counting primitive points on each square shell, including the four directions at B=1.

The proof works for any finite bank of primitive directions: replace \(2B^2\) by the largest absolute determinant between distinct candidates. It gives a deterministic construction: mark the one excluded candidate per prime, then take the first remaining direction in the fixed order. The physical coefficient height of the corresponding polynomial is bounded by \(B(\|b_1\|_\infty+\|b_2\|_\infty)\), so a small coordinate height is not a substitute for a cheap common lattice basis. The threshold is on the order of \(\sqrt{|P|}\): by Möbius inversion \(N(B)=12B^2/\pi^2+O(B\log(2B))\).

## Why normalizing first can be expensive

Even in the identical lattice \(\mathbb Z^2\), let all primes be odd and put \(\ell_p(x,y)=-2x\). The vector (1,0) is a common nonvanishing lift. Requiring \(\ell_p(x,y)=1\) at every prime gives \(2x\equiv-1\pmod M\), where \(M=\prod_{p\in P}p\). The smallest possible \(|x|\) is exactly \((M-1)/2\). Thus an unnecessary simultaneous normalization can convert height one to product-sized height with no change in the directions required by the proof.

The three actual inputs still needed in a source use are: a common integral rank-two family of admissible polynomials, a nonzero restriction of each terminal evaluation to that family, and a bound for its basis in the same original weight/height frame. No separate lattice at each prime, and no prime-dependent rescaling, gives them for free. The point of the finite result is to remove a spurious height cost once those inputs are supplied, not to claim that the selector supplies them or prove global height control.
