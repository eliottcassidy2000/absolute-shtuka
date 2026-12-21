# Source-specific Roth height: two logarithms, not five, at fixed degree

The preceding [selector-index optimum](https://github.com/eliottcassidy2000/absolute-shtuka/blob/22b40ef2277425984abcbba6dfa1e5c24bad3b26/research/heraclitus-project11-roth-optimal-step-logarithmic-asymptotic.md) intentionally did not assert optimality for the final height constant. In the **concrete public threshold proof** the selection growth depends on both the dimension n and the selected polynomial index k, not on k alone. Here is the leading asymptotic of the actual pre-rounding height constant for that source route, at fixed degree d≥3 and fixed approximation exponent 2+11/(12T).

Let C₀(d,T;n,m) be the exact source height multiplier, after replacing the released dimension and step by an admissible pair on the same exponent frontier. Then
     
    min_(n,m admissible) log₂ C₀
       ∼ 363283200000 · [4(12/11)² ln d]³ T⁶ (log₂ T)².

This is a source-level optimization of the leading term in one public proof route, not an optimal effective Roth theorem. In particular it does not assert that the index-minimizing (n,m) exactly minimizes C₀. The source's rounded printed multiplier has fifth-power logarithmic factor; this analysis uses the explicit unrounded coefficient, which behaves differently for fixed d.

## Exact source fork

The final threshold argument [M00090:98–109](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M00090.lean#L98-L109), named [roth_bound_with_explicit_threshold](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f43740422600d2ee86e973ff98fc44bd437d142e/Edition/P/ExplicitBounds/E/ExplicitRationalApproximationBounds.lean#L110-L121), uses J₀=Q=enlargeGrowth explicitGrowth 3 2, a function **of n and k**. It does not instantiate selectionBound(k)=2^((k+2)^80), used in the separate [computable/uniform route](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f43740422600d2ee86e973ff98fc44bd437d142e/Edition/P/ExplicitBounds/E/ExplicitRothBoundConclusion.lean#L31-L53). The corresponding main reading files and the historical declarations were checked. The latter uniform route is monotone in k indeed, but that does not identify its threshold with w978737.

Write k=w002529(n,d,m−1). With the [exact growth layers](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f43740422600d2ee86e973ff98fc44bd437d142e/Edition/P/PrimeSelection/L/LiftBoundReductionStatements.lean#L12-L19) and [explicitGrowth](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f43740422600d2ee86e973ff98fc44bd437d142e/Edition/P/PrimeSelection/T/TowerBoundAssembly.lean#L10-L13), abbreviate
     
    X=2000k⁸+2,  E=X²⁰,  R=X^(4620n+40),
    ρ=2 floor(sqrt(floor(log₂(1260n))+1))+3,
    D=4·2^[210(floor(log₂ n)+2)n²ρ²]·[128 n³ρ²(210n)^4 E^4]^(210n),
    G(n,x)=[(100x³)^200·3^(100n²)]^[(84n+94+max(n,2000))·530],
    B=[10⁴k⁸·((G(n,(R+1)D²)+1)R+1)]²,
    C₀=(d+4){[(2B+1)(k+1)²+1](d+2)²+8(d+2)T}.

This is the nested expression bounded in [the surrounding source calculation](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M00090.lean#L25-L73), rather than an approximation to the reported 2^(2^64 T⁶ P⁵) public round-up.

## Leading-term test

Put c=4(12/11)² ln d. From [the fixed-exponent frontier](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b37d9accc0116e8843edacbfc1af9e50854a7b41/research/heraclitus-project11-roth-exact-dimension-step-frontier.md), every admissible n is at least c T²(1+O_d(1/T)); there are admissible choices such as m=ceil(T ln T) for sufficiently large T with n∼c T² and log₂ k=O_d(n log T). Hence log₂ n∼2 log₂ T.

At such a choice, ρ²=4 log₂ n+O(sqrt(log₂ n)), and the explicit power of 2 in D contributes
     
    840 n²(log₂ n)² + o(n²(log₂ n)²)

to log₂ D. Its remaining product is O(n log k + n log n)=O_d(n² log T), subleading. Also log₂ R=O_d(n² log T). Thus x=(R+1)D² gives log₂ x∼1680 n²(log₂ n)². In G the (100x³)^200 factor supplies 600 log₂ x and the outer exponent is asymptotic to 45050n. The final square in B supplies a factor of 2. The logs of the other factors in B and of the outer height assembly are subleading. Consequently
     
    log₂ C₀ ∼ (2·45050·600·1680) n³(log₂ n)²
             ∼ 363283200000 · c³ T⁶(log₂ T)².

For the matching lower bound uniformly over **all** admissible choices, retain just the explicit power of 2 in D, twice that contribution in x, its factor 600 in G, and the outer square in B. Every dropped multiplicative factor or additive correction is nonnegative in the needed comparison. All retained terms are nondecreasing in n, which is at least the frontier minimum. This gives the same leading term without a guess about the minimizing step.

As a check, at the original step 12T with its *exact* dimension (not the release's additional dyadic rounding), n∼(11/10)² cT². The ratio of the optimally attained log multiplier to that fixed-step exact log multiplier tends to (10/11)^6. This is different from the selector-index ratio (10/11)^2 because the auxiliary height makes the leading height exponent cubic in dimension. No altered Lean build, other degree regime, or global absolute-shtuka construction is asserted.
