# Exact odd-prime reconstruction order for the Skolem torsion specimen

Continue the [dyadic visibility ladder](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cce609394dde2ebb7c366a5c0987d3ba2113a062/research/heraclitus-project03-skolem-dyadic-visibility-order-ladder.md) for the parity indicator f of divisibility by the primes of 2N (N odd and squarefree). The [reading edition f437404](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f43740422600d2ee86e973ff98fc44bd437d142e/Guides/SkolemProblem.md) is unchanged. This is a test of the input root recovery behind [M10217 grouping](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-03/src/P/M10217.lean#L48-L65), distinct from the coefficient-evaluation split in [M28172](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-03/src/P/M28172.lean#L49-L59). No Lean rebuild or nondegenerate bound is claimed.

Take an odd prime ℓ and a nonzero integer β prime to ℓ. Write e=1 if ℓ|N, else e=0, and M=N/ℓ^e. For q|M put
```
v(q)=Σ_{p|M, p∤q} ord_ℓ(p−2),
```
where ord_ℓ here is the ordinary additive valuation. Then the exact minimum monic recurrence order of β^n f(n) over Z/ℓ^k is
```
1 + ℓ^e Σ_{q|M, v(q)<k} φ(q).
```
In particular, at primes dividing the conductor the visible roots carry full length-ℓ blocks already modulo ℓ. At primes not dividing the conductor only the ordinary visible simple roots remain. The valuation selects **missing** support primes p with p≡2 mod ℓ, in contrast to dyadic loss where the count ran over **included** prime factors.

## Derivation

Rescale the shift to remove β. For each p|M the local clock 1−2·1_[p|n] has Fourier coefficients 1−2/p at the trivial character and −2/p otherwise. In an unramified extension splitting the 2M-th roots, each odd-order character χ of exact order q gives a coefficient of valuation v(q), multiplying the rail (−χ)^n. The separate constant in f has coefficient 1/2 and survives at every precision. Use the ordinary 2M-character projectors for E^(ℓ^e): on every rail the ℓ-periodic factor is fixed by that shift, and the eigenvalues (−χ)^(ℓ^e), together with the constant eigenvalue 1, remain distinct because ℓ is coprime to 2M. The projector denominator 2M is an ℓ-adic unit, so these projections preserve divisibility by ℓ^k.

If e=0 the surviving summand is a simple geometric sequence, so its annihilator must vanish on the associated residue eigenvalue. If e=1 there is an additional factor h_ℓ(n)=1−2·1_[ℓ|n] on each χ rail. Its minimal shift polynomial mod ℓ is exactly (X−1)^ℓ: (E−1)^(ℓ−1) is the sum of all ℓ cyclic shifts in characteristic ℓ, and this sum applied to h_ℓ is the nonzero constant −2. As (E−1)^ℓ vanishes, this shows the full block and no smaller polynomial. The nonzero scalar coefficient may first be divided by its valuation uniform across that rail and the test made modulo ℓ. Therefore every surviving rail forces its corresponding residue factor to exponent ℓ^e, with pairwise coprime factors over the splitting residue field. The constant eigenvalue remains separate (−χ cannot be 1 since M is odd). For the upper bound annihilate the constant and use `X^ℓ−(−χ)^ℓ` on a visible ℓ-rail, or `X+χ` for a simple rail. Multiply over each primitive character of a visible conductor, so the product is Galois-invariant with integral coefficients, and restore β. This attains the lower degree.

Example N=3·5·7: mod 3 one sees precisely the q|35 with 5|q (order 85), and mod 5 precisely q|21 with 7|q (order 91). The next power at either prime sees the full order 106. The single group at conductor 2N is still zero exactly when the parity value is zero, even modulo either prime. Thus the same exact zero-phase verdict coexists with different reconstructed recurrence orders, now with inseparable root multiplicities as well as lost simple roots.
