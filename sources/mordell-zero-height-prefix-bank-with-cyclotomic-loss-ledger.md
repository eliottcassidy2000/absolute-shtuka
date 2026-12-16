# Project 11: a deterministic zero-height prefix bank, with an exact cyclotomic collision ledger

The [source comparison for polynomial shifts](https://github.com/eliottcassidy2000/absolute-shtuka/blob/aa6cf6ea874c4bfe94fe843db79e5b0bc39660f9/sources/mordell-littlewood-offord-zero-height-polynomial-shift.md) uses independent binary coefficients and degree quadratic in the number of forbidden residues. The [torsion split](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d99da2c5575688f444e186a60a761d56eb36140f/sources/mordell-torsion-split-monomial-and-binary-shifts.md) isolates the locus where a monomial scan is not injective. The following single nested bank can recover injectivity on torsion as well. If full injectivity is too costly, the same bank prices each exact collision against the *actual* denominator loss budget.

## A deterministic bank and its exact comparison relation

Fix a constant c for the zero fiber, a stride h>=1 and a number J>=1 of candidates. For 0<=j<J take
```
P_j(t) = c + t^h + t^(2h) + ... + t^(jh).
```
All nonconstant coefficients have absolute logarithmic height zero. The jth candidate changes just one coefficient from the previous candidate. Work in characteristic zero. For b nonzero set q=b^h. Then P_j(b) is injective in j if q has infinite order **or q=1**. In the latter case P_j(b)=c+j, not a constant. Otherwise P_j(b)=P_k(b) iff j=k modulo ord(q). Proof: the difference for j>k is q^(k+1)(1+...+q^(j-k-1)); if q=1 this is j-k, and if q!=1 the geometric sum vanishes precisely at q^(j-k)=1.

For each b write F_b for the distinct forbidden residues -res_Q(ds/dt) on its unramified sheets. If q has finite order d>=2, define A_b as the set of 0<=k<d with P_k(b) in F_b. The **exact** number E_b of candidates hit at this branch is
```
sum_{k in A_b, k<J} (1 + floor((J-1-k)/d)).
```
In the injective cases E_b<=|F_b|. Only occupied residues are counted: forbidden values that never lie on the prefix clock consume nothing. Taking h divisible by all torsion orders is sufficient, not necessary. All orders exceeding J after powering also give injectivity on the candidate range.

In particular, if U counts the nonzero forbidden pairs and L is the lcm of the torsion orders present (empty lcm 1), J=U+1 and h=L give a full-denominator-safe shift of degree <=LU, assuming the zero fiber is safe. Hence rational nonzero branch locations cost degree at most 2U, including arbitrary torsion tests at ±1. The universal degree-U lower bound for binary coefficients with fixed c at b=1 is sharp: forbid c,c+1,...,c+U-1. Any binary polynomial of degree <U then fails. This is sharpness in the residue-test model, not a realization of arbitrary forbidden values on a curve. With mixed orders a much smaller h may suffice; h=1 already absorbs b=1 and preserves every order >U for a bank of U+1 candidates.

## A single bank that uses the allowed cancellation

Use the [branch valuation tariff](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d9a925972a93f646447ca820f0b1b550252ce9d3/sources/heraclitus_mordell_norm_exact_ramification_shift_tariff_20261216.md). A polynomial shift is regular at every finite place, so it preserves every ramified polar order. Write R_b for the sum of the pole orders above b. The denominator loses at most R_b at a candidate hit at b, and nothing at an unhit branch. For the zero fiber set C_0=0 if c avoids its forbidden residues, and C_0=R_0 otherwise. This bound does not assume the order of a zero on that fiber is unchanged when higher coefficients move. Thus one candidate has total loss at most
```
C_0 + floor((sum_{b!=0} R_b E_b)/J).
```
For g>=2 the source only needs denominator degree >2N, not the full degree 2g-2+2N. Consequently the exact spacing test sufficient for this step is
```
sum_{b!=0} R_b E_b < J (2g-2-C_0).
```
This counts all charged sheets in the same candidate chart, not different locally optimal shifts. It can be strictly cheaper than insisting on zero hits: for example, let J=5, h=1 and a branch at -1 of pole charge 1 forbid c only. Its hit count is then 3. An additional branch of charge 2 at b=2 with unique hit at j=1 spends 2. The ledger gives one candidate of total loss <=1, without imposing stride 2. These are test data for the ledger, not a curve example.

There is a second option when no small stride helps. Use m independent binary coefficients and let beta_m=binom(m,floor(m/2))/2^m as in the antichain argument. For W=sum_{b!=0} R_b |F_b|, the same loss calculation gives expected nonzero-fiber loss <= W beta_m. Thus m=floor((W/(2g-2-C_0))^2) suffices when 2g-2>C_0 (take m=0 for W=0). This spends no more degree than using the quadratic bank on all forbidden residues when both tests are available and one takes the minimum. For C_0=0, W<=(N-2)(2g-2+2N), since a branch fiber contains at most N-2 unramified sheets. In particular g>=N+1 gives m<=4(N-2)^2, independently of the number of branch values. The two sections are complementary: compare deterministic cyclotomic spacing, weighted binary sampling and the rational constant bank.

## Source boundary and structural transfer

Homogenize P_j to the existing degree a-1 only if h(J-1)<=a-1. The [arithmetic interface](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/27f503132a1e1376bd250e5b37119efe12c8e033/Edition/P/Arithmetic/N/NumberFieldCurveHeightStatementsPart2.lean#L18-L56) prices the sum of the heights of its shift coefficients; the only cost here is h(c), with h in that expression denoting logarithmic height rather than the stride. The [original comparison](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M62953.lean#L120-L224) is written for a constant. The polynomial comparison above is algebraic; it has not been ported or checked in Lean and is not a global height theorem.

The transport distinction matches the [carry-lock atlas](https://github.com/eliottcassidy2000/math/blob/a0d56c5607ce0fe302f6ffdbf00736310b995c67/01-canon/theorems/THM-2196-bounded-relation-cone-circuit-atlas-and-carry-lock-rank-ladder.md): measuring only the periodic multiplier misses a return in the additive coordinate. At b^h=1 the state advances by +1 on each nested step although the multiplicative state is fixed. A tournament-style comparison between two candidate indices can therefore forget their spacing except exactly on finite order d>=2, where it must retain the residue j-k mod d. This does not give a mixed-characteristic shtuka or integral height transfer by itself.
