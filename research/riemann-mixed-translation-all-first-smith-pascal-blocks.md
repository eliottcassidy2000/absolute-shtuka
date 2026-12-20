# Every mixed first Smith layer repeats on a p² cutoff block

This gives an exact finite rank formula for any number of same-direction unit and p-divisible steps, extending the [one-divisible-step formula](https://github.com/eliottcassidy2000/math/blob/6b7be76f16122fe1698665c99adc55cf13a782bd/research/hadamard-project11-mixed-depth-first-smith-layer.md) and the [complete derivative block](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ded37854130b56aa34eecba023d4e9b18e43f9d5/research/riemann-translation-smith-complete-derivative-first-layer.md). As before S is the sum of the valuations of the divisible steps. For a unit-step count a and divisible-step count b, the number of factors exactly at S on degree <N is

    floor(N/p²) · R_(a,b)(p²) + R_(a,b)(N mod p²),

where the following independent Pascal-diagonal matrices compute R on cutoffs ≤p². It is zero if a≥p or b≥p.

Put z=x^p−x and W=z^p. The monic degree basis W^h z^j (x)_(r), 0≤j,r<p, splits the reduction into W blocks; W is preserved by unit translations and killed by differentiation. After extracting p^S the operator is, up to a commuting invertible factor, D^b Δ^a mod p. In a block of cutoff B, the image of Δ^a has basis z^j (x)_(r) with

    0≤j<p, 0≤r<p−a, pj+r+a<B.

The same span has basis z^j x^r with those indices, by triangularity for each j. No relations between the formal variables z and x enter the next computation: in these normalized blocks both exponents stay below p. On such monomials the ordinary derivative in x is the formal operator ∂_x−∂_z. Thus disjoint slices of equal t=j+r map into disjoint slices of total formal degree t−b. Use columns indexed by the displayed j,r with j+r=t, and rows indexed by u,v in [0,p−1] with u+v=t−b. The entry is zero unless i=j−u lies in [0,b] and v=r−b+i; when it does, the entry is

    (−1)^i binom(b,i) (j)_(i) (r)_(b−i) mod p.

Sum the ranks over t to get R_(a,b)(B). Equivalently, scaling both sides to divided factorial monomials turns the small matrices into slices of the signed Pascal convolution binom(b,i); each slice has at most p rows and columns. The finite cutoff enters only through the interval of allowed columns. This gives an exact first-layer computation at all degrees using one bank of small matrices per p, not a large Smith computation as N grows.

The decomposition also makes the distinction between [higher Smith factors](https://github.com/eliottcassidy2000/math/blob/b87a6f21c1a9da96f6efcfc29ddf8bfd4c1fbb15/research/shannon-project11-mixed-binary-translation-smith.md) and this first unit layer explicit. Nothing here removes higher Witt carries.
