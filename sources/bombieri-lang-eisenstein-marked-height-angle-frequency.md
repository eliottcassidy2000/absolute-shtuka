# Angular frequency of the nonminimal norm shell

The [exact two-shell test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4aa9e28428345b0f33bf736247b19905d629fe25/sources/bombieri-lang-eisenstein-marked-rational-height-exact-two-shells.md) asks for the *least* rational height over the marked roots at 7 and 349. Its rotated generator is x+yω at angle θ in [−π/6,π/6] and chooses the norm-three shell strictly iff 0<y<x/4. In angle coordinates this is
`0<θ<arctan(√3/7)`,
since tan θ=√3·y/(2x−y).

For the powers of either marked prime on its own, and for any rectangular box of joint 7/349 depths where at least one side length tends to infinity, the fraction of depths where the norm-three factor strictly saves height tends to
`(3/π) arctan(√3/7) = 0.23163144…`.
The limit over growing consecutive intervals in the long direction is uniform over the other depth and the starting points of the intervals.

Indeed each of 3+ω and 17−3ω has irrational argument divided by π. Otherwise its quotient by its complex conjugate would be a root of unity, contradicting that it and its conjugate generate different primes of norm 7 or 349. For each nonzero Fourier mode on the circle of length π/3, the mean of the phases along either depth progression is a normalized geometric sum, going to zero uniformly in the starting phase. Averaging that estimate over the other coordinate proves the rectangular statement. The boundary angles have measure zero, so equidistribution gives the interval frequency.

Also the normalized least rational height H/√Q has sharp liminf **1/√7** and limsup **1** along either prime ray. The algebraic inequalities in the two-shell test give these bounds at every depth. At y=−x/2 the unit height is x/2, the norm is 7x²/4, and the norm-three shell cannot improve it. At y=0 the height is x and the norm is x². Angular density approaches both configurations. These are distribution/scale statements about the marked rational read; they do not replace an estimate for the pinned integer or literal source size.

Archive interfaces: [signed and homogeneous marked heights](https://github.com/eliottcassidy2000/abstract-structures/blob/1850b18f18c5f22a023d99d59512fd38980b10b1/concepts/shared-height/seven-clock-integral-rational-and-literal-source-height-scales.md), [mixed-radix tilts and correlated probe failure](https://github.com/eliottcassidy2000/abstract-structures/blob/main/staircase-moments/mixed-radix-tilt-subgroups-and-correlated-probe-failure.md), and [Berggren phase directions](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/berggren-shell-clocks-distinct-galois-characters.md) each keep the angular degree of freedom explicit.
