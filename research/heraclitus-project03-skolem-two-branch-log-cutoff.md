# Project 03: keep the two Skolem height branches separate

Reading-edition checkpoint: [Skolem Problem guide at f437404](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f43740422600d2ee86e973ff98fc44bd437d142e/Guides/SkolemProblem.md), unchanged this pass. Source: [M28172 w366719](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-03/src/P/M28172.lean#L25-L86). Under the same inputs and the same arithmetic estimates, the all-polynomial-evaluations-zero branch has a bound independent of the factorial period in the **original index**. The other branch can retain logarithmic rather than raw coefficient house. This strengthens one numerical interface. It is not a rebuilt Lean proof, an independent verification of the arithmetic estimates, or recovery of the unpublished shtuka.

Let N≥1, L=w558593(N), R₀=w620534(N,M), and H=M+1. As in [M10217 w481071](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-03/src/P/M10217.lean#L48-L98), for j=Lm+r group the bases αᵢ by αᵢ^L=b. The retained coefficient polynomials are Q_b(X)=Σ αᵢ^r Pᵢ(LX+r). Denote the two nonnegative lookup sums in [M40951](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-03/src/P/M40951.lean#L26-L45) by A_* and C_*.

## When every retained coefficient polynomial evaluates to zero

For each group choose a representative α₀, and put Z_b(Y)=Σ (αᵢ/α₀)^r Pᵢ(Y). The ratios are roots of unity since their L-th powers equal one. They are units of house one, so the integral coefficients of Z_b have house at most NR₀, with *no* factor H^r or dependence on L. Moreover Q_b(X)=α₀^r Z_b(LX+r), so a retained Q_b corresponds to a nonzero Z_b with exactly the same root test after reindexing. The same [integral Cauchy root bound](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-03/src/P/M97121.lean#L24-L49) (the original hInt branch) gives j≤NR₀+1. This is a per-group normalization **only for evaluating a zero of that polynomial**. Its varying factor α₀^r cannot be dropped from the exponential sum.

## When at least one evaluation is nonzero

The coefficient of X^t in (LX+r)^k is a nonnegative integer. At a fixed t the sum over 0≤k<N of these coefficients is at most the X^t coefficient in (1+LX+r)^(N−1) (each binomial weight in the outer expansion is at least one). In particular it is ≤(2L)^(N−1) since r<L. Consequently the grouped coefficients have house at most R₁=NR₀ H^(L−1)(2L)^(N−1), replacing the original N² R₀ H^L(2L)^N bound. All are still integral. The same [hH hypothesis](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-03/src/P/M75280.lean#L77-L79) gives joint heights of the base tuple and the coefficient tuples bounded by L log H and N log R₁, respectively. The discriminant contribution is ≤C_*(1+log H) from the original generating tuple. The source currently replaces log house by raw house at the last two comparisons. Retaining the logarithm instead gives
```
m ≤ A_* [1 + L log H + N log R₁ + C_* (1+log H)].
```
For a purely integer wrapper let b(x)=floor(log₂ x)+1 for x≥1, and replace log H by b(H) and log R₁ by b(N)+b(R₀)+(L−1)b(H)+(N−1)b(2L). Then take the maximum of this nonzero-evaluation branch's m-bound and floor((NR₀+1)/L) for a valid uniform quotient-index cutoff; the old period and later prefix-search argument need not be changed. The source's original root input N=0 is separate and trivial.

## Sanity fixture and archive distinction

For roots ±2, ±3 and all four input Pᵢ(Y)=Y−6, the odd residue class after period two vanishes identically. The even class has two nonzero coefficient polynomials, both evaluating to zero at j=6. Their normalized unshifted polynomials are both 2(Y−6). This fixture tests the two branches, not the particular output of Lean's interpolation.

Compare the [grouped-field normalization](https://github.com/eliottcassidy2000/math/blob/12605ae97fc47ff1d7dac4500bb9c981d987e859/research/project03_skolem_grouped_field_normalization.md): that result divides the *whole sum* by one common coefficient to descend fields and needs rational sequence values. This result neither descends fields nor assumes rationality of the sequence. Each local unit refactor is used only for a separate polynomial-root test, and the nonzero-evaluation bound keeps the original field and all phases.
