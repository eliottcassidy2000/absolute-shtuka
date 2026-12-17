# Exact coefficient cost of the Project 13 Taylor shift

## Verified source dependency

The pinned original project-13 [M97681:21–29](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M97681.lean#L21-L29) defines `w576920` by substitution (X_i\mapsto s_i+X_i), `w521189` as a bound on weighted coefficients of degree strictly less than m, and `w465618` as an individual degree cap and a coefficientwise weighted bound. In [M29457:15–16](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M29457.lean#L15-L16), `w556623` sums weighted houses. Its [w724847 and w053793](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M29457.lean#L156-L211) bound the Taylor norm and then an individual jet coefficient. [The assembly](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M29457.lean#L324-L329) exports w423952, directly [used to supply w297015](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M96868.lean#L392-L401). This is the field named shrink2 in the [reading edition guide](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/b6040c98eccabf26088d5d03974e504d9521325a/Guides/AbcInequalityFields.md#L833-L850). The recovered original M29457 SHA256 matched the pinned reading edition source inventory: c180cf3e0f514b54c760d73d3f245c08e5e2e31b87d703f326822794280ac39c. This is an exact source trace, not a new Lean build.

## Replace a total coefficient sum by the particular output row

Put ρ=exp(ℓ), t_i=house(s_i)/ρ≤1. Suppose each coordinate degree is at most k_i and |P_a|ρ^{|a|}≤B. For the coefficient at multi-index b, the direct binomial identity and the multiplicative house bound give
```
ρ^{|b|} house([X^b] P(X+s))
 ≤ B ∏_i Σ_{j=b_i}^{k_i} binom(j,b_i) t_i^{j−b_i}
 ≤ B ∏_i binom(k_i+1,b_i+1).
```
When b_i>k_i the row is zero. The second line is the hockey-stick sum. In the unit-weight unit-shift case over Q, all coefficients of the integer polynomial (B\prod_i(1+X_i+\cdots+X_i^{k_i})), for positive integer B, have the same sign and attain every row bound simultaneously. Thus this is the smallest uniform constant under the original hypotheses, not just a smaller estimate on one example. For real weighted coefficient boxes and specified real shift, choose every input coefficient sign for the chosen output row to match the binomial kernel; then the first row bound is the exact induced weighted ℓ∞ row norm. We do not claim equality for every number field or prescribed integral radius.

For common cap k≥0 and r≥1, when reading only total orders ≤m, set
```
D = min(m, r max(0, floor((k−1)/2))),
q = floor(D/r), c = D mod r.
C = binom(k+1,q+1)^(r−c) binom(k+1,q+2)^c,
```
with the unused factor omitted when c=0. The ratio between consecutive entries for b and b+1 is (k−b)/(b+2), decreasing strictly: distribute available reads to smallest current b until the first mode, with flat ties harmless. This proves that balancing gives the exact maximum. The display uses an inclusive order budget m; for the Lean predicate w521189 with strict depth N use m=N−1 when N≥1 (at N=0 no coefficient is requested). Independent integer dynamic programming checked 775 triples (r,k,m). At order zero the constant is (k+1)^r. If |b|≤m is unrestricted the constant is the central binomial coefficient of row k+1 to the rth power. At k=1 the exact uniform constant is 2^r for every m; the original proof's e^(2r) is not intrinsic.

## Registered shifts and cancellation

The coefficient transform is the tensor of one-variable Pascal matrices with entries binom(a,b)s^{a−b}. Named middle coefficient indices give exact composition T_s T_t=T_{s+t}; summing over the named middle index uses binom(a,c)binom(c,b)=binom(a,b)binom(a−b,c−b). For shifts +1 and −1 at unit weight the composite is identity even though multiplying the separate worst-case norms returns a large overestimate. This is an exact counterpart to keeping the marked middle register before contraction in the [tournament seam note](https://github.com/eliottcassidy2000/math/blob/b570ad462e44b429843c3d08e54b26c2cff9e87b/research/heraclitus-petersen-stretch-rigid-collars-and-matrix-seam-amplification.md). The individual bounds are Archimedean coefficient inequalities; they are not a global Frobenius descent map, nor a proof that downstream exponential hypotheses can be replaced without rechecking all dependent inequalities.
