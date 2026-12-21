# A dyadic visibility ladder for the Project03 torsion specimen

Continue the [two-rail Skolem spectral test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fb9ebe5af4f3484152b8a00cec31bdb6af40e310/research/heraclitus-project03-skolem-exact-spectral-cost-divisor-predicates.md). The [reading edition f437404](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f43740422600d2ee86e973ff98fc44bd437d142e/Guides/SkolemProblem.md) is unchanged. The original [M10217, w481071](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-03/src/P/M10217.lean#L48-L65) groups roots with the same L-th power and deletes identically vanishing coefficient polynomials. Here is a different check: how much of the input's minimal recurrence can *finite dyadic observations* recover before grouping? This is a base-ring calculation for an explicit specimen, not a claim that the field-valued Lean proof works over a residue ring.

Let N be odd squarefree, f(n) the parity indicator for divisibility by the primes of 2N, and β an odd nonzero integer. Over Z/2^k Z, the minimum degree of a **monic** constant-coefficient recurrence annihilating β^n f(n) is
```
2 + Σ_{q|N, 1≤ω(q)≤k} φ(q)    (k≥1).
```
Here ω(q) counts prime divisors. A compatible choice of minimal-degree polynomial is
```
(X²−β²) Π_{q|N, 1≤ω(q)≤k} β^φ(q) Φ_q(−X/β).
```
Each odd q>1 has even φ(q), so the displayed polynomial is monic integral. Example N=3·5·7: the orders at precisions two, four, and eight are **14, 58, 106**; the last is the full characteristic-zero order N+1. The ladder retains directions as precision increases rather than assuming that a mod-two rank is the final rank.

## Proof

Remove β by rescaling the shift variable, since β is a 2-adic unit. Set h(n)=Π_{p|N}(1−2·1_[p|n]); then f(n)=(1+(−1)^n h(n))/2. In a finite unramified 2-adic splitting ring for N-th roots of unity, the Fourier coefficient ĥ(χ) is the product of local values 1−2/p on trivial p-components and −2/p on nontrivial p-components. Therefore its valuation is exactly ω(q) when χ has exact order q. For nontrivial χ the corresponding component of f is ĥ(χ)(−χ)^n/2, which is integral and visible modulo 2^k exactly when ω(q)≤k. This expansion can also be obtained by averaging over even shifts with the binary-compatible odd-period Fourier idempotents: N is invertible, so such projections preserve divisibility by 2^k and do not mix the two parity values.

For the trivial odd-order component, put c=Π(1−2/p), a 2-adic unit. The component has period two, with values (1+c)/2 and (1−c)/2. Its two-by-two Hankel determinant is their difference of squares c, a unit. Thus no nonzero remainder of degree below two modulo 2^k can annihilate it: divide a candidate monic polynomial by X²−1 and evaluate the resulting two equations. This forces an X²−1 factor, not just the repeated eigenvalue label at characteristic two.

For each visible nontrivial χ an annihilator P must have P(−χ) divisible by 2^(k−ω(q)+1). In particular its reduction vanishes at the residue root ̄χ. Those residue roots are distinct because N is odd and its roots split in an unramified extension; none are the repeated parity root 1. The forced double parity root and the distinct visible roots give the degree lower bound. The displayed polynomial supplies the upper bound directly, since it vanishes exactly at the visible roots in this model and already annihilates the two-period component. Restoring β finishes the result.

At conductor 2N the source grouping still deletes the single group exactly on parity-zero classes. In the dyadic model its nonzero grouped values β^r f(r) are units, so the branch decision survives even modulo two while the ungrouped minimal order can be much lower. This is a concrete separation between seeing a zero-pattern witness and reconstructing the underlying root list; it is not an assertion about the nondegenerate Skolem bound or the unpublished absolute-shtuka definition.
