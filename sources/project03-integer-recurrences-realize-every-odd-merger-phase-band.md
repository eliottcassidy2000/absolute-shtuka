# Every odd-lag quartic phase band occurs for infinitely many integer recurrences

The [integer recurrence construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a7172bb3dbfeacffef2843cabb21ff9687ec4094/sources/project03-integer-recurrences-hit-lag-angle-merger.md) reaches the bounded merger window. Its small continued-fraction examples need not switch phases. Multiplying the approximation by a carefully chosen even integer gives actual access to **every** odd-N minimizing phase, including the first nonreal phase on the far side of Euler's [seventh-order crossing](https://github.com/eliottcassidy2000/absolute-shtuka/blob/83845881f6cdd96f95c1763126344e63ff7a5a79/sources/project03-lag-merger-seventh-order-crossing.md).

Keep α=log₂(1+√2). Take infinitely many lower convergents q/n<α. Put A_n=√2 log(2)·n(nα−q); by the convergent inequality 0<A_n<1. For an even positive multiplier k, set N=kn−1 and q'=kq. The integer characteristic polynomial remains
```
X^(N+2) − 2^(2N−q'−2)(X²+8X−16).
```
Whenever k² A_n stays in a fixed bounded interval, its merger parameter satisfies
```
−λ = k² A_n + o(1)
```
uniformly as n→∞. Indeed q'−(N+1)α=−k(nα−q), and multiplying that by N²√2 log(2)/(N+d_c) differs from k² A_n by a relative O(1/N). In particular k need not remain bounded when the convergent is especially close. The odd-N phases are t∈2πZ.

For a prescribed j≥1, the |t|=2πj band in s=−λ is
```
B_- = π²((j−1)²+j²) < s < B_+ = π²(j²+(j+1)²).
```
Its width in sqrt(s) is at least π. In fact the difference of the two radicals before the factor π has numerator 4j and denominator ≤(2j+1)+(2j−1)=4j. The candidates sqrt(k² A_n) for positive even k form a mesh of step 2√A_n<2. After deleting a margin 1/2 at each end, the interval still has width at least π−1>2. It therefore contains a mesh point for every convergent. Choosing such a k makes the two neighboring competing phase costs strictly larger by an amount bounded away from zero (for this fixed j), and the o(1) perturbation cannot remove the margin. On all sufficiently large members the actual least-radius roots are the conjugate pair at |t|≈2πj, by the uniform merger expansion. The j=0 band is attained using k=2, since 4A_n<4<π², and the negative real root then wins.

These are actual integer-polynomial examples on every odd-lag phase band. The argument picks interior points. It does not prescribe an exact crossing or infer a Skolem cutoff.
