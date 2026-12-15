# Collatz density: the sharp local contraction lowers the tree budget

This is a checked mathematical refinement of one local interface in Rahil Banthia's [pinned Collatz density source](https://github.com/anotb/collatz-density-local/tree/11411b546e6fe269463730e0ff381ae435297b89), not a refactoring or recheck of the full Lean proof and not a new density theorem.

## What is shared in the source

[SelectApply.lean](https://github.com/anotb/collatz-density-local/blob/11411b546e6fe269463730e0ff381ae435297b89/Level/Count/Selection/SelectApply.lean) makes a quantifier distinction: one prepared family A and one weight α work for the selected set of fine receivers; the later forecast can depend on the receiver. The 600-digit coarse selection and the 1,800-digit continuation yield a stated 511/512 fiber guarantee, not a single path that works in all those fibers. [TreeCut.lean](https://github.com/anotb/collatz-density-local/blob/11411b546e6fe269463730e0ff381ae435297b89/Level/Count/Tree/TreeCut.lean) and [Union.lean](https://github.com/anotb/collatz-density-local/blob/11411b546e6fe269463730e0ff381ae435297b89/Level/Count/Tree/Union.lean) use a different common mark: one forward start cannot hit two distinct leaves of the cut, so counts add over those leaves. A pooled mass bound alone would not justify that sum.

## Sharp scalar credit test

[FinishGain.lean](https://github.com/anotb/collatz-density-local/blob/11411b546e6fe269463730e0ff381ae435297b89/Level/Count/Main/FinishGain.lean) uses credit
 
    C_j(m) = m − ρ^j (256X)^α m^(1+α)
 
with α=1/16 and ρ=799/800. A split sends qm to the principal child with the budget unchanged and (1−q)m to the other child with one fewer step; q∈[1/220,1). The exact criterion for
 
    C_(j+1)(m) ≤ C_(j+1)(qm) + C_j((1−q)m)
 
at all such q and m>0 is
 
    ρ ≥ (1−q₀)^(1+α) / (1−q₀^(1+α)),   q₀=1/220.
 
Indeed the mass terms cancel, leaving ρ q^(1+α)+(1−q)^(1+α)≤ρ. The ratio on the right is decreasing in q: the sign of its logarithmic derivative is the sign of q^α−1. The left endpoint is allowed and proves sharpness. The old proof estimates the two powers separately; it is not using the optimal factor.

The exhausted-leaf estimate C₀(m)≤1/(256X) survives unchanged for **every** α>0: if the credit is positive then 256Xm<1, and the credit is at most m. The initial estimate C_D(1)≥255/256 at log X≤12432 follows once
 
    D (−log ρ) ≥ log(256) + α(log(256)+12432).
 
Thus the same scalar inequalities work with **D=492305** at α=1/16, or **D=454000** at α=1/72, versus 627690 in the pinned source. The latter is about 28% lower. This changes neither the underlying branch existence condition nor the proof that different leaves account for disjoint starts.

## Exact arithmetic check

In each row the integers U,V give upper bounds with denominator 10^9 for (219/220)^(1+1/k), (1/220)^(1+1/k); P gives ρ with denominator 10^7.
 
| k | U | V | P | D |
|---:|---:|---:|---:|---:|
| 16 | 995171142 | 3244711 | 9984110 | 492305 |
| 72 | 995391560 | 4217390 | 9996073 | 454000 |

Check the powers by raising to k and cross multiplying, then check U/(10^9−V)≤P/10^7. For the starting budget use −log(1−x)≥x+x²/2 and log 2<693148/10^6 (the exponential Taylor sum through degree 12 at that rational exceeds 2). For both rows the rational inequality
 
    D·(x+x²/2)·k ≥ (k+1)·8·693148/10^6 + 12432,  x=1−P/10^7
 
holds by direct cross multiplication. These are local source-facing bounds; integrating a smaller odd-step cutoff into the complete receiver, clock and all-N assembly has not been checked, so no change to the published density exponent is claimed.
