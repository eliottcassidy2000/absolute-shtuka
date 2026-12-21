# The exact Project 11 square-clock envelope at fixed log budget

This follows a *different* edge from the [exact phase lock](https://github.com/eliottcassidy2000/absolute-shtuka/blob/820dc84747d7649a3508702e07e5c9df01a7a402/research/heraclitus-project11-roth-square-resonance-exact-rounding.md): instead of varying accuracy to synchronize two clocks, freeze the dyadic budget P of the final Roth packaging theorem and maximize the clock across the **actual** legal dimension grid. The [reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/f43740422600d2ee86e973ff98fc44bd437d142e) remains unchanged and is used as a reading map, not a proof dependency.

## Original call ledger
- [M00090 w978737](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M00090.lean): P = floor(log₂(d(t+1)))+2 enters w431419 and w641949. The quoted height bound retains its released constants here.
- [M10391 w591814](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M10391.lean#L24-L28): n = 12(k+1)s²+2, where k=floor(log₂ d), s=t+1.
- [M67108 w879222 and w885786](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M67108.lean#L6-L8): W(n)=2 floor(sqrt(floor(log₂(1260n))+1))+3 at c=210. The pure power of 2 inside w885786 has exponent 210(floor(log₂ n)+2)n²W(n)², before its factor 4 and its powered product.

## Exact envelope and sharp uniform multiplier

For every integer P≥3 the maximal n is
```
N(P)=24(2^(P−2)−1)^2+2,
```
attained at d=2, s=2^(P−2)−1. Indeed, since 2^k s ≤ ds < 2^(P−1), we have 1≤s≤2^(P−1−k)−1 and k≥1. The inequality 2^(P−2)−1 ≥ 2^(k−1)(2^(P−1−k)−1) together with k+1 ≤ 2·4^(k−1) proves the upper envelope, and the indicated point lies in the budget. Both logarithm registers are nondecreasing, so they attain their maxima simultaneously. In particular this is a joint bound, not a product of incompatible worst cases.

For P≥5, N(P)/2^(2P) lies in [1,3/2): writing H=2^(P−2), it equals (24−48/H+26/H²)/16, increasing for H≥8. Thus floor(log₂ N)=2P and floor(log₂(1260N))+1=2P+11, using 1024<1260 and 1260·3/2<2048. At P=3,4 the two pairs of maxima (floor log₂ N, floor log₂(1260N)+1) are (4,15) and (7,19).

Therefore **W(n)² ≤ (121/4)P** on the legal grid, with equality at P=4, d=2, t=2. For P=3,5,6,7 the values of max W²/P are 27, 121/5, 121/6, 169/7. For P≥8 the upper bound (2√(2P+11)+3)²/P decreases with P and at P=8 is <121/5. (Expand as 8 + [53+12√(2P+11)]/P.) The source uses 78P in a more general theorem, with only n≤2^(5P); the sharp smaller constant requires the actual grid.

One further exact replacement is possible at that same interface: **the pure exponential term in w885786 has exponent at most (114345/8) P² n²**, again sharp at the same input. Divide its exponent by P²n² and use the exact maxima above. P=3 gives 11340; P=4 gives 210·(9/4)·(121/4)=114345/8. For P≥5, (floor(log₂ N)+2)/P≤12/5 and W²/P≤121/5, so their product times 210 cannot reach the P=4 value. This sharp term is distinct from the full bound for w885786 or the final height. No Lean rebuild, change upstream, or recovery of the global shtuka definition is claimed.
