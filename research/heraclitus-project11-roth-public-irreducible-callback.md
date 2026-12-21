# Project 11 Roth: an irreducible-only route from the tested chart to the public threshold

The previous [squarefree threshold propagation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/44c9b5a12d144f84b866ffe91c0547312ba04f6f/research/heraclitus-project11-roth-linear-shear-through-public-threshold.md) could not narrow the released generic growth callback. This note locates the separate public route on which that narrowing is valid.

## Typed comparison

- [Original M10391:70–97](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M10391.lean#L70-L97) and [reading edition RothParameterStatements](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f43740422600d2ee86e973ff98fc44bd437d142e/Edition/P/Roth/R/RothParameterStatements.lean#L75-L100): the existing growth family is squarefree; the underlying local balanced estimate also remains squarefree. Define a parallel growth family, with the same parameters and output, restricted only in its input F to rationally irreducible homogeneous forms. Do not change the generic theorem.
- [Original M02176:37–46](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M02176.lean#L37-L46) and [reading edition BinaryGrowthAndRothBoundAssembly](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f43740422600d2ee86e973ff98fc44bd437d142e/Edition/P/ExplicitBounds/B/BinaryGrowthAndRothBoundAssembly.lean#L45-L57): the selector chooses K,h,e,t₀ before the point/form proof; local balanced input may remain squarefree. Only the full-range callback is replaced. The exponent shift w684443 is unchanged.
- [Original M16800:160–213](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M16800.lean#L160-L213) and [reading edition BinaryGrowthToRothApproximation](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f43740422600d2ee86e973ff98fc44bd437d142e/Edition/P/ExplicitBounds/B/BinaryGrowthToRothApproximation.lean#L167-L225): the only use of the growth family in w546622 is at lines 211–213, on the homogenization of its already-irreducible input f of exact degree d. No arbitrary squarefree input is constructed here. Over Q, a factorization of the homogenization can be taken homogeneous; at Y=1 one factor would have to become constant by irreducibility of f. A nonconstant homogeneous factor that becomes constant is a multiple of a positive power of Y. The leading coefficient and exact degree exclude that. Thus this single use is legal in the parallel interface.
- [Original M16800:318–326](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M16800.lean#L318-L326): w730895 calls that lemma only in its degree-at-least-three callback and passes hirr. Keep the degree-two branch, the approximation exponent, and the outer prefactor unchanged.

## Bound

At the original [sign/order normalization and shear](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M11173.lean#L34-L149), irreducibility persists under the rational unimodular substitution. It excludes G(−1,1)=0 (linear factor) and also excludes L=||G||₁=1 for d≥2 (a single monomial). The chart j=1 therefore always works: (u,v) goes to (v,u+v); the minimum is exactly v, the ratio is at most 2, and the new form G(B−A,A) has norm at most 2^d L. The required height factor is
```
1 + d log(2)/(1+log(2)).
```
The coefficient is <5/12: log(2)<5/7 follows from the first four terms of exp(5/7) already exceeding 2. With T=t+1, N=12(floor(log₂ d)+1)T²+2, k=w002529(N,d,12t+11), B=enlargeGrowth(explicitGrowth,3,2)(k), and U=(2B+1)(k+1)² as before, the public assembly can consequently use
```
(d+4) [ U + ceil(5d U/12) + 8(d+2)T ]
```
as the threshold multiplier of 1+log L, rather than the previous squarefree-path U+ceil(2dU/3) in the bracket. The asymptotic coefficient of the shear surcharge is reduced from 2/3 to at most 5/12 in this integer implementation. This distinction helps in an interface ledger: irreducibility is needed for the inexpensive chart at the public call site, not for the downstream local balanced vanishing estimate.

This is a source-level mathematical patch, not an independently rebuilt Lean theorem. The latest checked reading-edition head remains f43740422600d2ee86e973ff98fc44bd437d142e. It does not reconstruct a global absolute shtuka. The wider squarefree bound remains the one for generic users of w110591.
