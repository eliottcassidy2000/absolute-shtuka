# Supercritical Haar multiplier moments remember the marked prefix

This sharpens the [moment transition](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ccacf19244d2a90214b4491d26109f5e2bbda816/notes/joint-haar-multiplier-moment-transition.md) and the [critical size-biased law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/48020cd96f461add7d829b563cecb75e4bbbc8d6/research/joint-haar-multiplier-size-biased-envelope.md). These are Haar-slope benchmarks, not statements about fixed arithmetic slopes.

Let distinct p,q have depths t_p,t_q, joint index D=p^t_p q^t_q, normalized radius cutoff ε∈(0,1), and shortest-line multiplier M=p^d_p q^d_q on a jointly short draw. Fix marked slope prefixes c_i≡b_i mod i^a_i, i=p,q, and set J=p^a_p q^a_q. Sum over unoriented primitive integer lines w=(x,y) with gcd(y,pq)=1 and x+b_i y≡0 mod i^a_i at each prime. For fixed s>1, along **every** joint limit t_p,t_q→∞,
`
E[M^s | short, prefixes] /
 ( D^((s−1)/2) · min(t_p log p,t_q log q)/(log p log q) )
  → (π/3) · J · (1−1/p)(1−1/q) · ε^(s−1)/(s+1) · Σ_w ||w||^(−s−1).
`
In particular a second incommensurable prime removes the depth-phase oscillation but does not remove the arithmetic prefix from the leading coefficient.

## Proof

Write u=(log D)/2−log M and A_J(R) for the eligible primitive line count up to R. For a fixed deficit pair away from the depth-box faces, the unconditional-on-short, prefix-conditional weighted mass at that pair is exactly
`
D^((s−1)/2) J (1−1/p)(1−1/q) · e^(−(s+1)u) A_J(εe^u).
`
Indeed, a specified all-unit line first enters after the prescribed prime-power multiples iff its valuations are t_i−d_i. The exact conditional probability at i is i^(a_i−t_i+d_i)(1−1/i). The disk length test is independent of that probability. Disjointness of distinct lines holds by the determinant bound at the joint index. On a bounded u-window the omitted faces (including d_i=0, t_i−d_i≤a_i, and directions with i|y) affect only O(1) cells; for a nonunit direction at i its deficit is forced to be t_i. A uniform bound for the normalized mass at every cell, including faces, is O_J(e^(-(s−1)u)) for u≥0, from the disk count O((εe^u)^2) and the upper bound J M/D on the exact probability per line. Negative u cannot contribute.

For any fixed interval [A,B) of u, count deficit pairs in the box with u in this interval. Project to d_q: the admissible span has length min(t_p log p,t_q log q)/log q+O_(A,B,p,q)(1), since the line x+y=(log D)/2 crosses the center of the rectangle with side lengths t_p log p,t_q log q. For this span the number of d_p per d_q has mean (B−A)/log p; floor discrepancies average to zero uniformly in the starting phase by irrational rotation of log q/log p ([Weyl](https://doi.org/10.1007/BF01475864)). This gives the limiting normalized counting density du on bounded windows. Counting each unit u-strip by slicing in the shorter logarithmic direction gives a uniform O(1+min(t_p log p,t_q log q)) bound; the exponential majorant handles the large-u tail. The line-count integrand has only finitely many discontinuities on each compact interval. Hence integrate, and interchange the nonnegative line sum and the integral: the contribution of line w is ε^(s+1)||w||^(−s−1)/(s+1). Finally divide by the prefix-conditional shortness probability tending to 3ε²/π, the ordinary disk-count law. This argument allows arbitrarily uneven depths.

## Single-prime phase and a concrete prefix separation

With one prime, t=2k+δ (δ=0 or 1) and prefix c≡b mod p^a, the same summation gives
`
lim p^(−(s−1)t/2) E[M^s | short, prefix]
 = π p^a(1−1/p)/(3ε²) · Σ_(j≥0) p^(−(s+1)(j+δ/2)) A_(p^a)(εp^(j+δ/2)).
`
Here d=k−j, and A counts the marked primitive lines as above; deficit zero vanishes after normalization. Dominated convergence follows from the disk count. This series retains the parity of depth and the prefix rather than using a continuous radius approximation.

Example: p=3, ε=1/2, even depth, s=4. Compare b=0 and b=2 mod 9. At j=1 the first disk of radius 3/2 contributes one line for b=0 and none for b=2. At j=0 both are empty. For b=2 the entire remaining series is at most (9/4)·3^(-6)/(1−3^(-3)), using at most 9R² lattice points for R≥1, strictly less than 3^-5, the single j=1 term for b=0. Thus even at the same fixed prime and depth parity the exact coefficient depends on the marked digits.

## Archive draws

- [Tournament link and Betti-number attempt](https://github.com/eliottcassidy2000/math/blob/3ab225f2b051f55b41ed389088c20fb6ae5b6cd7/01-canon/theorems/THM-290-beta1-beta3-seesaw-proof.md): use its link-as-observer question, not its unproved vanishing. Passing a scalar chain-count test may omit the relative marked line.
- [Fibonacci Berggren transplant](https://github.com/eliottcassidy2000/math/blob/819ffd9f3021d09d11d8ba4b5d434245aed12494/01-canon/theorems/THM-3339-fibonacci-three-ray-berggren-transplant-and-moving-owner-obstruction.md): the same quotient order can have several distinct owner lifts. The leading disk-area density similarly does not select the owner of high moments.
- [Goldbach machine translations](https://github.com/eliottcassidy2000/math/blob/dd854a0940c7bb556cf4619eb09dd0397c43aa22/01-canon/theorems/THM-4858-exact-translations-of-the-goldbach-machines-a-53-symbol-radius-one-cellular-automaton-and-a-568-fraction-fractran-program-from-lengs-25-state-turing-machine.md): the halting predicate is transported, but instruction counts depend on the chosen clock. Here the shortness event alone does not transport high-moment constants.
