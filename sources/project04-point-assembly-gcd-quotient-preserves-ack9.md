# Project 04: least common multiples through the top assembly, with the original Ackermann bound

The [local least-common-multiple repair](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2489a107f46aaa7df9b65aeec7dac776067a7549/sources/heraclitus_project04_uniform_point_factorial_exact_lcm_envelope.md) replaces a factorial inside M20565. The top assembly can also avoid multiplying by a factor already present. The key split in the source is between a function used to *certify a new dimension* and a different function used only to *charge the numerical growth*. This carries the same Ackermann bound through the improved assembly without assuming the selected local witness is monotone.

## Exact source dependencies

At the pinned source [M33989:96](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M33989.lean#L96), the input supplies a function f(n,m)≤E(100^8,n+m) and: if the positive level m certifies dimensions below n, then f(n,m)>0 and f(n,m) certifies dimension n. This last property is only asserted on the admissible histories.

At [M86168:13–27](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M86168.lean#L13-L27), the proof of upward propagation accepts *any* positive multiple. Define instead
```
T_0 = 1;
T_(n+1) = lcm(T_n, f(n,T_n)).
```
The induction is unchanged in substance: T_n and the local witness both divide T_(n+1), which is positive. Propagate every old certificate through the first divisibility and dimension n through the second. The least positive common multiple is minimal for these two divisibility obligations; we do not assert minimality among all geometric certificates.

The eventual call to [M53824:w236842](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M53824.lean#L54-L62) is different: it does *not* need the certificate properties of f, only a pointwise upper bound and a product recurrence. Supply the auxiliary positive-level multiplier
```
Q(n,m) = f(n,m) / gcd(m,f(n,m)),   m>0,
Q(n,0) = 0.
```
The quotient is an ordinary natural, Q≤f everywhere, and T_(n+1)=Q(n,T_n)·T_n. Thus the existing growth lemma, instantiated with Q and T, gives the exact same conclusion
```
(n+2)·(T_(n+1)+1)^2 ≤ ack(9,n+1).
```
In particular no new comparison of Ackermann functions, no monotonicity of f, and no geometric certificate at the smaller level Q are required. In M86168 the final call uses the mixed proof: the certificate arguments use T; only the numerical lemma sees Q. This is a source-level reconstruction, not a claim of a new Lean build.

## The dense interface actually transports a single cutoff

If the local witness is M20565's improved f(n,m)=L_(N(n,m)) with L_j=lcm(1,…,j), L_0=1, and N=max(2C(n,m),B(s)), then
```
K_0 = 0;    K_(n+1) = max(K_n, N(n,L_(K_n)));
T_n = L_(K_n).
```
This is exact because the dense intervals are nested and so are their least common multiples. At each prime, the retained exponent is the maximum required to date, not a sum of depth charges. For an arbitrary list of positive local requests this same rule is a prime-power ledger; in the dense interface it needs just the one integer cutoff K_n. Using the earlier elementary L_j≤4^(j−1) for j≥1, the materialized level takes at most 2K_n−1 bits when K_n≥1. Replaying a constant request already covered by K_n changes nothing: the glue is idempotent. This is the arithmetic contrast with disjoint Pell relay banks, where changing prime support deliberately adds independent fault protection rather than recharging an existing precision.

This does not construct a global Frobenius comparison object or lower the Ackermann index of Project 04. It shows exactly where one can replace multiplicity by maximum without paying for it elsewhere.
