# Sharp growth and a floor oscillation in the Project 11 Roth cutoff

The [reduced selector and actual prime branch](https://github.com/eliottcassidy2000/absolute-shtuka/blob/92aadbc93fbf94ffc0416eb67e9f3c1da4291727/research/heraclitus-project11-roth-public-prime-branch-log-degree-cutoff.md) give an exact arithmetic expression and a simpler proved paper-level envelope. Here is the asymptotic of that *exact expression*, not the asymptotic of the loose envelope and not a lower bound on admissible Roth cutoffs.

Put n=12(floor(log₂ d)+1)(t+1)^2+2, T=12(t+1), ℓ=log₂ n, U=floor(log₂(1260n))+1, and θ={√U}. Use the reduced 34nT selector and call the exact composed cutoff C_reduced, before taking a minimum with any other bound. Uniformly on the outer family as n grows, the exact formula has

    log₂ C_reduced
    = 90,820,800,000 n^3 [ℓ² + (3−2θ) ℓ^(3/2) + O(ℓ)].

For every fixed t, the term log₂ C_reduced/(90,820,800,000 n^3), after removing ℓ² and dividing by ℓ^(3/2), has the entire interval **[1,3]** as its set of subsequential limits as d grows. Thus the squared log factor is intrinsic to this exact *prime wrapper* at any smaller selector staying in the same O(n log n) witness regime. The sawtooth term is not a prime fluctuation.

## Source check and asymptotic

The exact major factors X,R,E,D,m,L_*,B_* and the outer wrapper are in the linked reduced-selector article. The one unknown linear multiplier there resolves in the released Lean: [M54950, line 15](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M54950.lean#L15) defines v(n)=84n+94+w847092(2000,n), and [M69332, line 6](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M69332.lean#L6) defines the last term as max(n,10,2000). Hence v(n)=85n+94 for n>=2000. The dimension pad n and the exact outer additions are in [M10391](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M10391.lean#L19-L28).

Since log₂ k=O(nℓ) for the reduced witness, log₂ X, log₂ E are O(nℓ) and log₂ R is O(n²ℓ). The second multiplicative factor in D contributes O(n²ℓ) to log₂ D. The first gives
```
S=(2 floor(√U)+3)^2
 =4ℓ+(12−8θ)√ℓ+O(1),
log₂ D=840 n² [ℓ²+(3−2θ)ℓ^(3/2)+O(ℓ)].
```
The error is uniform because U−ℓ is bounded and 0≤θ<1. In m=(R+1)D² this leading term doubles. The logarithm of the base of L_* multiplies it by 600, its exponent is 530(85n+94), and the final square of B_* doubles it again. Remaining R and witness factors and the outer additions contribute at most O(n²ℓ) at the last wrapper, while the 94 offset contributes O(n²ℓ²). Thus 2·530·85·600·2·840=90,820,800,000. No step uses any lower bound on actual selected primes.

For fixed t, increasing floor(log₂ d) sweeps an arithmetic progression in n with fixed spacing. The interval in n producing each large integer U has exponentially increasing length, so each U occurs. For U near (j+η)^2 with η in (0,1), the square-root fractional part converges to η. Perfect squares give zero, and U=j²−1 gives a limit one. This proves the full limit interval.

## Separate the gain from tightening the original envelope

With the **original** source witness e=32nd²T at fixed t, the exact integer k is dominated by the elimination contribution from (e+2n+2)^(4n−2) in [M74725's native selector](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M74725.lean#L8-L12), with e from [M10391](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M10391.lean#L7-L10); the additive and cubic guards have logarithm only O(log d+ℓ). Therefore
```
log₂ k = 8n log₂ d + O(nℓ),  log₂ X = 64n log₂ d + O(nℓ),
log₂ D = 1,075,200 n² log₂ d + O(n²ℓ²).
```
Here the E^4 contribution, not the explicit floor term, dominates D. Transporting as above gives
```
log₂ C_original_native
 = 116,250,624,000,000 n³ log₂ d + O(n³ ℓ²)
```
at fixed t. So merely unpacking the **original** native arithmetic branch already gives growth Θ((log d)^4) in the exponent, relative to the public Θ((log d)^5) outer simplification. Changing the selector then gives a genuinely smaller Θ((log d)^3(log log d)^2) native exponent. The two differences should not be conflated.

## Structure and limits

* In the [Frobenius rank Ferrers read](https://github.com/eliottcassidy2000/math/blob/7e80c66e77503dd3c764a4b09545a88ca9d5c947/research/project-zeros-affine-orbit-sum-exact-frobenius-degree.md), the exact weighted degree comes from named layers rather than a single maximum. Likewise the dominant layer here switches from the E^4 factor to the explicit n²(log n)S factor when k changes.
* In the [prime chord fibre](https://github.com/eliottcassidy2000/math/blob/cb39126bca1bf0be1dcb9aeedceac253ba51eecc/research/weil-gilbreath-depth25-full-chord-fibre-and-optimal-prefixes.md), a known coarse result leaves a full fibre. Here the order estimate leaves a real interval of second-order coefficients. The two statements have different carriers: prime residues there, natural-number rounding here.
* The [three-pin guard tradeoff](https://github.com/eliottcassidy2000/abstract-structures/blob/9b424f4ada4713b93e93b3910ef4d2d71ddf8944/concepts/marked-path-jet-comparison/gilbreath-three-pin-shores-seven-guards.md) also distinguishes the count of selection resources from the largest guard. It does not let this Roth numerical rearrangement supply a Cramér-scale gap or consecutive-prime constraint.

The [MIT verification index](https://math.mit.edu/~drew/alpoge-anon-claude/index.html) applies to the released theorem. This is a paper-level asymptotic calculation of its arithmetic branch and the proposed substituted branch; no new Lean build, prime estimate, or geometric absolute shtuka is asserted.
