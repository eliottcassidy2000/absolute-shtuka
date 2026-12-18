# For the Witt split test, one can pay only for Smith directions that the evaluation sees

[The Smith precision law for compatibility equations](https://github.com/eliottcassidy2000/abstract-structures/blob/d321d5ef27b49949b33752670f1752d54b822e43/abstract-concepts/witt-hom-base-change-sharp-smith-precision.md) recovers the **whole** integral Hom kernel modulo p^k. Often the required observable is only its [augmentation-evaluation row space](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ce4b707c56803b156d55906e5b98e1da1292a4c8/sources/riemann-witt-integral-composition-pairing-and-base-change-obstruction.md). For that smaller target there is an exact, potentially earlier cutoff.

Let D be the integral compatibility matrix, E the linear map that sends a proposed module map to its augmentation evaluations on the named vectors, and K=ker D. Work over ℤ localized at p. Let v_i be the domain Smith basis vectors for the nonzero factors, with valuations a_i. In the finite quotient
```
Q_k = target(E)/(E(K)+p^k target(E))
```
write p^(b_i) for the additive order of E(v_i); b_i=0 means it is already zero. Then the least input precision s≥k at which solving D f=0 mod p^s and reducing the **evaluation output** mod p^k gives exactly E(K) mod p^k is
```
max(k, max_(i : b_i>0) (a_i+b_i)).
```
An empty maximum imposes no additional condition.

Indeed the solutions at depth s lift to K plus the independent lines p^max(0,s−a_i) ℤ_(p) v_i. A Smith line contributes no false evaluation precisely when its generator's image vanishes in Q_k, equivalently max(0,s−a_i)≥b_i. The independence of the Smith coordinates makes necessity individual: a failing generator alone is a counterfeit output. The formula is basis-independent as a minimum precision even though particular b_i use a Smith basis.

At k=1 this is especially simple: ignore all nonzero Smith directions whose evaluation rows lie in the span of the true integral rows mod p. Only the surviving directions can inflate the measured split rank. For example with D=diag(p^8,p²,0) and E(x,y,z)=(y,z), the whole kernel modulo p needs input precision 9. But the evaluation row space is already exact at precision 3, and not at 2. A large defect can be irrelevant to a marked read.

This prices the precision of an explicitly chosen finite integral chart. It is not a computation of either matrix for the actual Lean witness, nor a claim the same chart works at varying truncation orders or under Frobenius transport.
