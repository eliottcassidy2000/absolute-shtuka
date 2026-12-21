# The direct Roth cutoff has a dimension-only asymptotic floor

Follow [Heraclitus's smaller selector through the actual direct prime branch](https://github.com/eliottcassidy2000/absolute-shtuka/blob/92aadbc93fbf94ffc0416eb67e9f3c1da4291727/research/heraclitus-project11-roth-public-prime-branch-log-degree-cutoff.md), not the generic B(k) envelope. Two separate facts now follow from the exact source expression: its smaller-selector logarithm is asymptotic to its value at the **formal** minimum k=1, and the same direct branch with the old selector already had degree-log exponent four, rather than the published upper-envelope exponent five.

This is asymptotic arithmetic of public, explicit bounds. It is not a new prime-selection theorem, a lower bound on the best possible Roth threshold, a reconstruction of absolute-shtuka geometry, or a Lean rebuild of the replacement.

## Exact coefficient ledger

Use base-2 logarithms, write ℓ=log₂ n and σ=log₂ k, and let C_dir be the exact outer expression after the direct prime selector. Then, uniformly over valid outer parameters and k≥1, as n→∞,

    log₂ C_dir(n,d,t;k)
      = A n³ ℓ² + 182 A n² σ + O(n³ ℓ^(3/2) + n σ),
    A = 90820800000.

Here “valid outer parameters” means n=12(floor(log₂ d)+1)(t+1)²+2, d≥3, t≥0. Including k=1 simply evaluates the positive integer expression; it does not assert that 1 is an admissible witness level.

To check the coefficients, take the pinned definitions of [R and the squaring wrapper](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M09223.lean#L20-L22), [S,D and their assembly](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M67108.lean#L6-L13) and [L_*](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M12451.lean#L6). In that notation X=2000k^8+2, R=X^(4620n+40), E=X^20 and M=(R+1)D². The formerly only bounded exponent is actually exact:

    v533259(n) = 84n + 94 + max(n,2000),
    z(n) = 530 v533259(n) = 45050n+49820 for n≥2000.

These come from [M54950](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M54950.lean) and [M69332](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M69332.lean). The squared floor term S obeys S=4ℓ+O(√ℓ). The pure dimension term in log₂ M is 420(n²)(floor(ℓ)+2)S, hence 1680n²ℓ²+O(n²ℓ^(3/2)). Its selector term is

    [(4620+2·210·4·20)n+40] log₂ X
      = 305760 n σ + O(n+σ).

The remaining power factors in D contribute O(nℓ). In log₂ C_dir, the multiplier on log₂ M is 2·600·z(n). The balance of L_* contributes O(n³), the outer R and polynomial wrappers contribute O(nσ+n), and the additive 1s in positive terms contribute O(1) before the stated power multipliers. This yields the displayed expansion and 305760/1680=182.

## Apples-to-apples comparison

The released [w002529 and w909624 definitions](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M74725.lean) give the old selector from e_old=384 n d²(t+1), with dominant term (e_old+2n+2)^(4n−2). At fixed t,

    log₂ k_old = 8n log₂ d + O_t(n log n).

The [replacement e_new=34nT](https://github.com/eliottcassidy2000/absolute-shtuka/blob/217da296b0bb07b427ad3c80c38e6a8548700078/research/heraclitus-project11-roth-uniform-outer-selector-no-degree-square.md), T=12(t+1), gives log₂ k_new=O(n log n) even as t varies. Thus, for fixed t and growing d,

    log₂ C_dir(k_old) ∼ 132235084800000 n³ log₂ d,
    log₂ C_dir(k_new) ∼ 90820800000 n³ (log₂ n)²,
    log₂ C_dir(k_old) / log₂ C_dir(k_new)
       ∼ 1456 log₂ d / (log₂ n)².

In particular the exact old expression is Θ_t((log d)^4) in its logarithm. The published [closed form](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M00090.lean#L98-L125) is an upper envelope; comparing two envelopes is not the same as comparing the exact expression with itself under new data.

Finally k↦C_dir(k) is nondecreasing, and log₂ C_dir(1)∼A n³ℓ². The ratio log₂ C_dir(k_new)/log₂ C_dir(1) tends to 1. After the k improvement, shrinking only the numerical selector cannot change the leading asymptotic of this exact formula. The bottleneck is the factor 2^[210(floor(log₂ n)+2)n²S] in D; to lower the leading order one must change the dimension choice, the local prime-stage bound, or the wrapper chain. The comparable selector crossover occurs at log₂ k on the scale n(log₂ n)²/182. This is a load-bearing-budget test in the spirit of the [marked path and jets atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-path-jet-comparison/README.md): an improvement in one marked input need not change the term that controls the final observable.
