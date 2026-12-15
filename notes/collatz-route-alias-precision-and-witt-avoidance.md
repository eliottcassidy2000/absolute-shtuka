# What the Collatz route forgets, and what prime selection does not glue

This is an inverse-interface test, not a reconstruction of the absolute shtuka. Begin with the atlas's [bounded-integer-lift card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/bounded-integer-lift-of-residue-paths.md). It separates modular reachability from a marked integer path; here the distinction gives an exact readout precision.

## Collatz: exact separation for fixed-duration aliases

[Banthia's routing paper, “The inverse moves”](https://github.com/anotb/collatz-density/blob/e2506e612ad0d5487cf78c55e98f13b6e1a47a91/additive-routing/collatz-routing.tex) uses the inverse letters J_d(x)=(2^d x−1)/3 and also allows separate doublings. This diagnostic concerns pure words of positive letters only. Fix a positive odd seed x, the number r of letters, and the total H of the exponents. A backward word w gives y_w=(2^H x−C(w))/3^r with C(empty)=0 and C(wa)=2^a C(w)+3^{|w|}. Integrality of the final expression forces every prefix to be integral, by reduction modulo the successive powers of 3; every resulting integer is positive and odd. The accepted seed class remembers 2^{-H}C(w) mod 3^r, not C(w) as an integer.

**Claim.** If H≥7, the output modulo 2^(H−5) distinguishes all valid words at a fixed x,r,H. This is the least uniform power-of-two precision when ranging over x and r for that H. There is no alias for H≤6. All moduli here are for the output, not the seed.

Remove the longest common final string of backward letters, of total exponent S. Each common letter shifts the valuation of the output difference up by its exponent, because its denominator is odd. In the remaining words write the unequal last exponents a<b, the remaining total B=H−S, t=B−a, j=b−a, and let k≥1 be the number of letters preceding each final letter. (A single remaining letter on each side could not have unequal exponents at fixed total.) The two preceding words u,v have totals t,t−j. Every nonempty C is odd. The remaining output difference has 2-adic valuation a, and validity implies the necessary condition

    C(u) − 2^j C(v) = 0 mod 3^(k+1).

For t≤5 there are only 76 ordered comparisons: for t=2,3,4,5 their counts are 1,4,15,56. Enumerating positive compositions of t and t−j of length k gives no equality in any case; the short replay records the test. Thus t≥6 and v₂(y_w−y_w′)=S+a=H−t≤H−6.

The bound is tight without a common final string: (3,3,a) and (1,4,a+1), with a=H−6≥1. Their constants differ by 27·2^a since C(3,3)=11 and C(1,4)=19. They have the same seed class modulo 27 and their integer outputs differ by exactly 2^a. At H=7, seed 11 gives 51 and 49. So even keeping both H and the full accepted ternary class does not identify the ordered transition. This is a finite model for why a common residue certificate cannot stand in for a marked modification.

## Rational abc: exact exclusion strength, not a common prime

The [reading edition's PrimeSelection](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/ff8c60f8ecdc617f21a4988338937c4d66c74d57/RationalAbc/PrimeSelection.lean) isolates an avoidance input M. Fix J and all other admissible inputs. Its abstract terminal predicate V does not take M. Let G be the primes p>k passing V for these fixed inputs. Selection for every nonzero M with log|M|≤kJ is equivalent to

    sum_{p in G} log p > kJ,

where the sum is infinite if G is infinite. Indeed, if the sum is at most the budget, the product of all good primes is a permitted blocker (empty product 1). Conversely any M blocking G would be divisible by its squarefree product. In the presence of a previously specified blocker M₀, use the same test on the good primes not dividing M₀ with budget kJ−log|M₀|, when this budget is nonnegative. Replacing M₀ by its radical can only release budget.

The weighted test says nothing about how close the witnesses are, or whether two tests share a prime. Even arbitrarily strong versions of the separate avoidance bounds permit two disjoint infinite good sets, or no good prime below any prescribed finite cutoff. This is a countermodel to the *abstract interface implication*, not to the Witt evaluation theorem. The [rational abc assembly guide](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/ff8c60f8ecdc617f21a4988338937c4d66c74d57/RATIONAL_ABC.md) explains how the actual proof chooses one prime and applies its Witt-coordinate evaluation there. To promote separate local tests to a common-prime result, one must show a conjunction fits that construction, or prove a joint bound by other means. Even a common prime would still not give the base, bundle, or Frobenius modification of an absolute shtuka.

[Finite replay](../replay/collatz_route_alias_precision.py).
