# A doubled code's odd distances recover the switch function's Walsh spectrum

In the [doubled 21-center, 19-mark template](littlewood-split-witt-doubling-contact-deletion-entropy.md), the 128 independent choices can be viewed as an arbitrary Boolean function on Q_7. The distance-three graph on those chosen words is *exactly its cut*. More generally the whole odd-distance histogram, after subtracting an explicit background, recovers the energy on each Walsh level of the function. Thus this classical packing family retains a harmonic register even after forgetting the named choices.

Use the base shores of the [21-center witness](https://github.com/eliottcassidy2000/math/blob/27034ee395303d7d3ea35781eb4c991c6c31f061/research/split-witt-eight-cube-complete-frontier-and-one-sided-extension.md). The unique contact is 255–127, in coordinate i=7 with zero-based bits. In the even-address lift, take every copy of the other 19 centers and keep exactly one endpoint copy at each u in the seven-dimensional additive group of even eight-bit words. Remove coordinate i from u to obtain z∈F_2^7, and let S be the set of z where we choose 127 rather than 255. Write t=|S|.

Given two addresses whose shortened difference is w, the omitted bit of their original difference is |w| mod 2. If the selected endpoints agree, their doubled distance is `2|w|+2(|w| mod 2)`. If their endpoints differ, the base difference is e_i and their doubled distance is `1+2|w|`. Thus each odd distance 2r+1 among the switch words counts exactly the crossings of S in the distance-r cube graph; in particular 3 reads the ordinary edge boundary.

The 19 unswitched fibers have a fixed distance histogram. The contribution from a switch word to those fibers depends on its endpoint but not its address: translating all even addresses is a bijection. Hence that contribution is a known function of t. The unordered shore sizes of the resulting code are 12·128−t and 8·128+t; these ranges are disjoint, so t is recovered even under a parity-swapping isometry. This makes background subtraction a genuinely unlabelled invariant for this family.

## Exact distance-three frontier

Among the 19 untouched base words there are 56 pairs at distance three; 255 has zero such neighbors there, and 127 has five. Direct eight-bit population counts verify these. Each distance-three base pair gives four matches at distance three per even address, since its address difference must be an even subset of the three changed coordinates. Thus the **total** number of unordered distance-three pairs in the doubled code is
```
28672 + 20t + |∂S|.
```
At fixed t, the minimum edge boundary is `7t−2Σ_(j=0)^(t−1) popcount(j)` by the [binary-cube edge-isoperimetric theorem](https://doi.org/10.1017/CBO9780511616679), attained by an initial binary segment. The maximum is `7 min(t,128−t)`, attained by keeping the smaller side inside one parity class, which has no internal edges. For balanced t=64 the exact extreme counts are 30,016 and 30,400. This separates codes with the very same size and shore counts.

## From radial crossings to Walsh energy

Let f be +1 off S and −1 on S, and let C(w)=Σ_z f(z)f(z+w). Subtract the background from the odd-distance histogram and call the crossing count at radius r its remainder D_r. Then
```
4D_r = 128 binom(7,r) − sum_(|w|=r) C(w).
```
The factor four is two from f's ±1 convention and two from ordered versus unordered pairs. With Walsh coefficients normalized by 1/128, radial summation gives
```
sum_(|w|=r) C(w)/128 = Σ_(j=0)^7 K_r(j) E_j,
E_j = sum_(|a|=j) |f_hat(a)|².
```
Here K_r(j)=Σ_(|w|=r)(−1)^(a·w) for |a|=j is the binary Krawtchouk transform. Its radial matrix is invertible by Walsh inversion. Thus every E_j is determined from the ordinary odd-distance histogram once the two shore sizes are included. This is a recovery of radial energy, not of the individual Walsh signs or the switch function itself. It does not imply a larger-cube packing optimum or arithmetic gluing.
