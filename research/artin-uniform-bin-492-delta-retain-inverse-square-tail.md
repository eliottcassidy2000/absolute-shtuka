# Uniform Artin bins: 492Δ by retaining the inverse-square tail

Under the identical hypotheses of [M14861](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M14861.lean), its coefficient 7000 can be replaced by **492Δ**. This keeps the original uniform grid, window, common normalization, and error expression. It is a mathematical derivation from the pinned source, not a Lean replay.

Start with the [736Δ calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9d1dbe259d9b2255cd04e18c9d4d444ec28dabdb/research/artin-uniform-bin-736-delta-source-constant.md), which proves a common eligible-mass cap q<427/1000, the one-bin coefficient 640, and the reusable remainder coefficients. The [582Δ refinement](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1abfde007708ddeaaaa114b7ae550f4dab8a8880/research/artin-uniform-bin-582-delta-shared-budget.md) improves the joined logarithmic estimate. The improvement here retains the inverse-square tail to the actual horizon T; its explicit factor pays for the exponentially damped term, rather than charging the two separately.

## Envelope sum

Let u=2εT≥1, M=1+1/(2ε)>5, λ=log M, L=log(4(M−1)), A=|C₁|, and D=A L+δT+1. As in the source reductions, the envelope is

    f(x) = A u²/(2(u+x)) + D u²/(u+x)²
         + ε exp(−u/2−x/2)(A u/2 + D + A x/2).

Set H=A(u²λ+u)+δu²M+u. Then for RΔ≤T and Δ≤1/4,

    Δ Σ_(0≤r<R) f(rΔ) ≤ (9/5) H.

Indeed each of the three nonnegative components is decreasing. Bound the left sum by the integral to T plus Δ times the value at zero, extending only the exponential integral to infinity. The harmonic integral is A u²λ/2. The inverse-square integral is **D u (1−1/M)**, since T/u=M−1. The resulting sum bound is

    A u²λ/2 + Δ A u/2 + [u(1−1/M)+Δ]D
        + ε exp(−u/2)[(2+Δ)(A u/2+D)+2A].

First take the coefficient of A. Divide by u, use Δ≤1/4 and u≥1, and bound it by uλ/2+E, where

    E = 1/8 + (5/4−1/M)L + ε exp(−1/2)[(9/4)L+25/8].

The key compensation is

    ε exp(−1/2)[(9/4)L+25/8]
       ≤ (25/(64M))[(9/4)L+25/8]
       ≤ (L+5/4)/M.

Here εM=M/(2(M−1))≤5/8 and exp(−1/2)<5/8; both numerical coefficients in the second comparison are individually smaller. Also L=λ+log 4+log(1−1/M)≤λ+log 4−1/M. Consequently E≤1/8+(5/4)(λ+log 4): the entire exponential contribution is absorbed by the two negative terms. Using log 4<7/5 and λ>8/5,

    (uλ/2+E)/(uλ+1)
      ≤ 1/2 + [(5/4)λ+11/8]/(λ+1)
      = 7/4 + 1/[8(λ+1)] < 9/5.

For the first inequality, subtract 1/2 from the ratio and then use u≥1 in its denominator. The elementary logs can be checked without decimals: the cubic truncation of exp(7/10) exceeds 2, and the first five terms of the atanh expansion of log 5 (argument 2/3) exceed 8/5.

For the coefficients of δT and of 1 in D the remaining multiplier is at most u+1/4+(1/8)(9/4)=u+17/32≤49u/32. Thus they fit inside (9/5)δu²M and (9/5)u, respectively, using T=u(M−1). This proves the envelope-sum bound with the same H.

## Assembly

Keep the source and 736Δ argument's common weight rescaling. With g=|G|, the extra correlation term is bounded by

    Δ H [ (1152 q g + (25/4) q²)/c₁² + 320 q g/c₁ ],

where 1152=640·9/5. The four relevant comparisons are 1152q<492, (25/4)q²<492, 320q<492, and positivity. In particular it is at most 492Δ H(g+1)(1/c₁²+1/c₁), exactly the original form. The statement is a bound on the same arithmetic-grid estimate, not a lower bound on its optimal constant, a change to its hypotheses, or a new prime or descent theorem.
