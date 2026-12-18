# Four deterministic increments improve the frequency-radius guarantee

The [three-increment cubic clock](https://github.com/eliottcassidy2000/math/blob/7a3bfc0442bbde2bfab16fcc4186a99269c6a3b9/research/integer-valued-triangle-artin-deterministic-cubic-binomial-clock.md) excludes all exact aliases with one algebraic guard, with exponent exp(−c N min(Δ²,(1+R)^(-4))). Four increments give stronger radius dependence **and retain quadratic exact read count**, because the two guards are placed in separate ports.

Take α=√2, u=1/[2(1+α)], and four independent binomial counts X,Z,Y,W with parameters N,1/2. Put x=u(X+αZ), y=u(Y+αW). Average G(x+y+s) conjugate(G(x)) conjugate(G(y)) with product binomial weights. All times stay below N+|s| and both x,y tend to infinity in probability. Its multiplier on a triple with frequency differences ξ=γ−η and ζ=γ−κ is exactly
```
b_N(uξ) b_N(uαξ) b_N(uζ) b_N(uαζ),
b_N(v)=((1+exp(iv))/2)^N.
```
No nonzero difference aliases in both of its pair of arguments. Therefore the limiting signed-cube response is unchanged, first for finite spectra and then by absolute summability. A vanishing input error gives o(1) as before.

## Improved radius and its sharpness for this bank

If a nonzero difference x with |x|<=2R is separated from zero by Δ, let d be the maximum of the two distances to integers of ux/(2π), uαx/(2π). Round them to k,l. If k=0 then d>=uΔ/(2π). Otherwise |αk−l|<=(1+α)d. Since k,l=O(1+R) and l²−2k² is a nonzero integer, rationalizing gives d≳(1+R)^(-1). Hence on every fixed finite radius-R spectrum of separation Δ the nondiagonal multiplier is
```
O(exp[−c N min(Δ²,(1+R)^(-2))]).
```
The R exponent is sharp in order for this specific bank: use a convergent k,l of √2 with |αk−l|=O(1/k), take ξ=2πk/u and ζ=0, and the first three integral factors have magnitude one while the remaining one is at least exp(−C N/k²).

## Physical bank size does not grow past quadratic

The three ports read only (X,Z), (Y,W), and (X+Y,Z+W). Thus the exact number of addresses is at most 2(N+1)²+(2N+1)², quadratic despite the nominal four-index sum. The two-dimensional weighted input arrays can be convolved by a padded 2D FFT and contracted with the final port in O(N² log(2N)) arithmetic operations. A binomial-tail truncation gives the same O(N log(1/epsilon)) physical read scale for extra O(B³ epsilon) error as in the three-increment bank, because each counted port is still two-dimensional.

The four directions play two separate exact alias guards rather than one joint cubic norm: this is why the Diophantine cost improves without creating a third physical address dimension. Unknown full-spectrum tails and Artin positivity are separate.
