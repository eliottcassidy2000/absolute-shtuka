# An explicit aperiodic digit tower attains the universal spike threshold

The [exact renormalization of the centered-digit spike threshold](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0eb1dbcf309b85d6c8a069af2a1d7f6e581072ab/sources/two-anchor-centered-spike-exact-aperiodic-threshold.md) defines an infimum. It is actually **attained by a single explicit irrational coherent tower** for each odd base. The same symbolic word works in every base.

Let \(\sigma(0)=1,\ \sigma(1)=001\), and let \(w\) be the one-sided fixed word of \(\sigma^2\) beginning in 1. It exists because \(\sigma^2(1)=11001\) starts in 1 and both symbols expand under \(\sigma^2\). Then \(w\) and \(\sigma(w)\) are each the desubstitution of the other. Each symbol denotes one of the two decreasing maps at an induced stage.

The word is aperiodic. Every image block under \(\sigma\) ends in 1 and has either zero or two zeros before that 1, so the decoding is unambiguous apart from an immaterial initial fragment. An eventually periodic image containing both symbols would have a period consisting of \(\ell\) symbols and strictly fewer than \(\ell\) ones; its decoded tail would then have a period of that smaller length. Both symbols occur infinitely in both words. Applying this shortening twice to a supposed period of \(w=\sigma^2(w)\) is impossible for a minimum period.

At each return stage the low block is just \(g\) and the high block is \(ffg\), precisely the substitution \(\sigma\). Thus \(w\) supplies the permitted return decomposition at *every* level, alternating with \(\sigma(w)\) after each decoding. A post-return limsup is the affine image of the next one, and intermediate low steps cannot increase it, by the theorem linked above. After \(n\) levels the whole possible interval for the remaining state has shrunk by the product of \(n\) aperture factors. Therefore the limsup of \(w\) is exactly \(F(a,b)\), not just bounded above by the finite-stage brackets. For the original \(p\)-adic clock, apply \(\sigma\) one extra time for the two initial maps, then decode its symbols as the presence or absence of a zero between alternating nonzero signed digits. The digits form an irrational coherent tower, with limsup exactly the previously computed \(\Theta_p\). This makes no claim that the exponent of the specified rational mark 6 has this word.

\`\`\`text
First 40 symbols of w: 1100111001001001110011100111001001001110
\`\`\`

The substitution is a witness for a symbolic minimax threshold. It does not assert that its \(p\)-adic mark is rational, algebraic, or realized by a prescribed restricted rational frame.
