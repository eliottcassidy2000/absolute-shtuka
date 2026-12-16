# Project 04 Serre WB: 193 is the least integer exponent for the real-inequality cutoff

**Source trace.** In the original Project 04 archive at e4d4ff2, [P.M18681 / w421437](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M18681.lean) calls [P.M72190 / w405827](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M72190.lean#L11-L17). The latter composes [P.M86394 / w615403](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M86394.lean) and [P.M17678 / w020403](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M17678.lean), using [P.M86158 / w030347](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M86158.lean). Compare [the reading-edition's #989 source walk](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/b32879737732fb2c8dbbb9ea1b7eb2bbf249028b/Guides/SerreUniformityQuestion.md). This note gives a new ordinary proof for the isolated real-valued implication. It is not an edited Lean declaration, a fresh Lean build, or an unconditional Serre result.

Let d≥1, A≥10^30 d^7, h≥0, ℓ=log p. In order, the source's five inequalities are
~~~
h+1 ≤ 3600 (1 + A(1+δ)) ℓ
δ ≤ d R + d² log d
R ≤ log(6p) + d P + 2d² ℓ + 10^33 d^6 (h+ℓ³)/p^(1/4)
P ≤ 2h/(p+1)+80
p ≤ 10^700 (d+h)^120 .
~~~
They are inconsistent for **p>A^193**, replacing 600 at this interface. The exact same five inequalities have a real solution with p>A^192. Neither assertion treats their formal inequalities as sufficient to produce a curve.

## Eliminate the three auxiliary variables without taking a power of A

Write
~~~
D0 = d log(6p) + 80d² + 2d³ℓ + d² log d + 10^33 d^7 ℓ³/p^(1/4),
a  = 3600 A ℓ [2d²/(p+1) + 10^33 d^7/p^(1/4)],
K  = 3600 ℓ [1 + A(1+D0)] − 1.
~~~
The first four inequalities imply (1−a)h≤K. Conversely for a given h this is sufficient for the first four: take P, then R, then δ at their displayed upper bounds. Thus if a<1 the entire interface is exactly the interval test max(0,(p/10^700)^(1/120)−d) ≤ K/(1−a).

Now suppose p>A^193. In particular ℓ>13,000. The bound log p ≤4000 p^(1/4000) gives 10^40 A²ℓ⁴ < p^(1/4): 10^40·4000⁴ <10^56, while 1/4−2/193−1/1000>1/5 and p>10^(30·193). This is the growth condition actually needed to absorb the feedback. Since p+1≥p^(1/4), d²≤d^7≤A/10^30, it gives a<10^−30. It also gives 10^33 d^7 ℓ³/p^(1/4)<1. Use log 6<2 and log d≤ℓ/(7·193). Then
~~~
D0 ≤ 3d³ℓ + 83d³ + d³ℓ/(7·193) < 3.01 d³ℓ.
~~~
It follows that h < 11000 A d³ ℓ² and d+h < 12000 A d³ℓ². Retain d³≤(A/10^30)^(3/7), rather than collapsing it into A.

Write x=log10 p and t=log10 A≥30. The image bound would give
~~~
x − 240 log10(x log 10) < 700 + 492 − 10800/7 + (1200/7)t.
~~~
Here log10(12000)<4.1. The left side increases in x≥193t, and (193−1200/7)t−240 log10(193t log 10) increases in t≥30 by direct differentiation. At t=30, log10(5790 log 10)<4.13, and (193−1200/7)·30 exceeds 700+492−10800/7+240·4.13 by exactly 6.8. This is the contradiction. To check the small log estimates without floating point: 2.30<log 10<2.31 follows from 24 terms of the positive atanh series with argument 9/11 and a geometric remainder bound; 10^0.1>1.23 and 10^0.13>1+0.299+0.299²/2 follow from the positive exponential series. The latter exceeds 5790·2.31/10000.

## Control at exponent 192

Take d=1, A=10^30, p=10^5761 and h=1.7·10^42. Let P=80, R=log(6p)+80+2ℓ, δ=R. The first inequality follows from 10800 Aℓ²>h+1 (ℓ>13,000); the next three hold by construction and positivity. The image upper bound exceeds p: (1.7)^5>10, so 10^700 h^120>10^(700+5040+24)>p. Thus any uniform integer exponent at most 192 would be false for these inequalities. The example uses a real p as permitted in the original interface. It is not an arithmetic counterexample; it only identifies the loss available to this readout.

## Why the asymptotic exponent is 1200/7 instead

Fix A and let d attain its allowed real maximum (A/10^30)^(1/7). Put γ=1200/7. As A→∞, the supremum p compatible with these five inequalities is asymptotic to
~~~
10^700 · (7200 · 10^(−90/7))^120 · γ^240 · A^γ (log A)^240.
~~~
For p of order A^γ(log A)^240, the feedback a tends to zero, and the exact interval upper endpoint is (7200+o(1)) A d³ℓ², since D0=(2+o(1))d³ℓ. Taking a slightly smaller constant gives feasibility by the interval test. For the upper bound, use the proved A^193 cutoff to get ℓ=O(log A); the lower construction lets us restrict attention to p at least a positive multiple of the displayed scale. Substitution of the exact endpoint first gives p=O(A^γ(log A)^240) and then ℓ=(γ+o(1))log A, producing the displayed exact leading constant. Allowing smaller d cannot increase the endpoint: D0, a and d increase in d wherever a<1, and in the indicated range a=o(1) uniformly. This is a statement about the interface, not an equivalence with the full arithmetic assumptions. In particular the earlier truncated-prime-sum bound, and the hypotheses used to obtain it, still need their own proof.
