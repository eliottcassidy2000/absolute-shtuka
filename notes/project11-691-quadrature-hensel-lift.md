# Three marked shifts at the next tail digit

Start from [the three-square quadrature at 691](https://github.com/eliottcassidy2000/math/blob/46b1ba2e0efcedce5386a57049b37a02a5a54e1c/research/project11-691-three-shift-exact-marked-quadrature.md). Let p=691 and let A(T),B(T) be the two centered, product-normalized even series, each with constant 1, truncated above T^12. Their coefficients agree mod p. Denote D=A−B and M=(A+B)/2. Then

    log A−log B = D/M  (mod p³).

Indeed write A=M+D/2 and B=M−D/2. The difference of the two logarithmic expansions in D/(2M) has only odd terms; cubic and above are divisible by p³. All relevant denominators are units because the calculation is truncated at degree 12 and p=691. This is why the third-digit functional needs the *mean* chart, not either chart taken alone modulo p².

**Extra input.** Supply M mod p² through degree 10, along with the same actual product and sum marks as before. Let f(x) be the paired centered profile difference divided by p, read modulo p², with x=s². The normalized highest shift terms cancel, so f has degree at most five. The desired log difference divided by p, modulo p², is the linear form with moments

    m_k = (2k)! [T^(2k)] M⁻¹ mod p²,  0≤k≤5.

Its moments mod p are exactly the previously computed moments, whose 3×3 Hankel determinant is 379. The same 3×3 linear system over Z/p² determines a monic cubic with the stated moment annihilations. Its reduced roots 223,379,553 are three distinct nonzero squares in F_p. Each root lifts uniquely with that residue modulo p² (solve one linear equation using the unit cubic derivative); each lifted node itself has a square root with the prescribed reduced shift, since twice the reduced shift is a unit. Lift the three quadrature weights by the unit Vandermonde system. The cubic recurrence then verifies the remaining moments as before.

Thus three paired tail reads **at precision p³**, using the lifted centered shifts, recover the marked twelfth log difference mod p³ with the stated extra input. The corresponding literal Witt fixture keeps the head and reads the next three slots jointly, using [the pointwise tail correction](https://github.com/eliottcassidy2000/math/blob/3b1f2d101e53b775384952b95ee5701f3e866035/research/project11-irregular-witt-marked-tail-carry-correction.md). The field-level three-shift recipe cannot simply be reused as-is: both the moment weights and the square nodes may move when the mean profile changes. This is not a three-query bound without the extra mean marks, nor a result on the intact equalizer. At precision p⁴ a cubic correction can survive, so this linear continuation does not automatically repeat indefinitely.
