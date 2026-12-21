# Exact binary-parameter selector for the released Project 11 Roth witness

This follows the [earliest-legal-clock lemma](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0bcea0ae314f0c1f4d9b1fe10778757dc475a2dc/research/heraclitus-project11-roth-earliest-witness-clock.md) one source edge upstream. It eliminates the real slope and reduces the exact numerical search to at most two clock ticks per candidate auxiliary degree. It concerns the selector inequalities; the nonvanishing and height proof are not rerun in Lean.

## Source receipt

The released [P.M75506, lines 122–145](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M75506.lean#L122-L145) defines the structural constraints, simple-admissibility selector, and generic assembly implication. Its [lines 158–167](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M75506.lean#L158-L167) apply them to the witness. The released [P.M33124, lines 94–214](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M33124.lean#L94-L214) provides the actual numerical witnesses. See the [MIT verification index](https://math.mit.edu/~drew/alpoge-anon-claude/index.html) and [EffectiveRoth root ledger](https://github.com/AndrewVSutherland/alpoge-anon-claude/blob/d4095ece07abc1a29b3b774a14932f72dc158b13/explorer/data/views/EffectiveRoth/summary.json). The corresponding [reading edition, 51–62 and 155–176](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f43740422600d2ee86e973ff98fc44bd437d142e/EffectiveRoth/WitnessParameters.lean) names the constraints. Its current head f437404 has no change to this edge.

## The real slope has a closed optimum

Write α=κ+1/(t+1) for the shifted exponent and r=t0−1 for the clock. Fix an integer auxiliary degree e>0 and an integer ν≥0. Set A=e+4, B=ν+2. The strict source inequality is equivalent to existence of a real λ≥0 with
```
(A+Bλ)/sqrt(1+λ) < e d^(−1/(2n)).
```
With y=sqrt(1+λ)≥1 the left side is By+(A−B)/y. If A≤2B its minimum is A, so the test fails. If A>2B its unique minimizer has λ=A/B−2. Thus the exact test, including strictness, is
```
2B < A   and   d [4B(A−B)]^n < e^(2n).
```
For fixed r the smallest allowable ν is r+4n. Raising ν only worsens the original inequality at each λ≥0, so no larger ν needs to be tried. The source's particular choice λ=κ−2 is a sufficient construction, not an imposed restriction on this existential test.

## Exact auxiliary budget at fixed e

For fixed r define
```
K_r = max(0,4−e,(d−1)(n+2)(r+2),ceil(αr−e−1))
h_r = (e+2(n−1)+4)^(4n−2) + K_r + 4n
k_struct(r) = max(n,4(d+2),(2d)^3,K_r+e,3h_r,5h_r+e).
```
These are the least structural choices: all guards involving growth in K or h are lower bounds on that quantity or on k. The remaining guard is equivalent to a strict positive margin αr−e−1>0 and k≥ceil(4(d+2)/(αr−e−1)). For a clock passing the binary test, its exact minimal budget is the maximum of that ceiling and k_struct(r).

In the source range n≥2, d≥3, 2≤α≤d, set r0=floor((e+1)/α)+1. Only **r0 and r0+1** can ever be optimal. Smaller ticks fail the margin. At r0+1 and all later ticks the margin exceeds α≥2, so the ratio guard is automatically paid by k_struct. Structural cost is nondecreasing in r while binary feasibility is nonincreasing (the minimum required ν increases). Hence no later tick can beat an earlier feasible one, and if r0+1 is infeasible no later tick recovers it. This also eliminates all real comparisons except the input exponent in the two simple ceiling tests.

## Exact example uniform in the admissible exponent

Take n=10,d=3,t=99. The admissibility ratio 4(κ−1)/κ² decreases for κ≥2. The integer check
```
3·(4·1952·1000)^10 > 2952^20
```
forces κ>2.952, hence α>2.962. Use α_min=2962/1000 in the lower clock guard and α≤3 in the upper guard. One set of exact **uniform numerical** witnesses is
```
e=41849, r=14129, ν=14169, K=339144,
h=41871^38+339184, k=5h+41849,
λ=13511/14171.
```
Here A=41853,B=14171. The positive strict binary comparison is checked by integer powers, and the upper clock guard follows from 3r≤K+e+1. The lower guard at α_min follows from 2962r−1000(e+1)>0 and the displayed k (so it also holds at larger α). The elementary guards all follow from the formulas above. At fixed α_min, scanning e in increasing order using r0 shows that 41849 is its first binary-feasible e; no later clock can rescue a smaller e. This is not a claim that α_min is the exact admissibility threshold.

This gives a 177-digit numerical k for this uniform selector instance instead of the released choice's 209 digits. It is a verified replacement for the **inequality package** at these parameters; making a revised cutoff theorem requires threading a new k through the separate prime-selection and assembly declarations, with their hypotheses intact. No new global Roth-height claim or absolute-shtuka definition follows.
