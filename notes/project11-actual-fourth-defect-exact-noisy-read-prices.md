# Exact noisy read prices for the actual fourth Witt defect

Use [Hadamard's actual modulo-25 fourth-defect chart](https://github.com/eliottcassidy2000/absolute-shtuka/blob/501f2e27fc900f18feb3be54ecd210b6177cc7c7/notes/project11-actual-fourth-residual-second-digit.md), not a lifted shifted-quadratic surrogate. The 125 possible residuals E have five named coefficient addresses 0,…,4. One read here is one Z/25 symbol. The [replay](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3fbfce773c3233f48a6f62531d9164a7d375e071/replay/degree60-actual-fourth-residual-second-digit.cjs) reproduces all 625 input donors and the 125 distinct output words.

| Allowed observer | No faults | One erasure | One wrong symbol |
|---|---:|---:|---:|
| Fixed, distinct named coefficients | 2 | impossible | impossible |
| Fixed, named coefficients with repeats | 2 | 4 | 6 |
| Adaptive, named coefficients with repeats | 2 | 3 | 5 |
| Coded Z/25-linear combinations | 2 | 3 | 4 |

The coded row is optimal even against arbitrary adaptive Z/25-valued queries. These are reconstruction budgets in one supplied chart; none certifies whether a four-point line exists at later precision.

## Fixed named lower bound

Sorting all 7,750 unordered pairs from the verified image yields just two inclusion-minimal supports of nonzero differences, **{1} and {0,3}**. Indeed the already verified banks (0,1) and (1,3) imply that any pair not differing on coefficient 1 must differ both on 0 and on 3. The two lower-bound witnesses can even share the same reference:
```
A = (10,17,11,10,5)
B = (10, 8,11,10,5)
C = ( 5,17,11,15,5)
```
They occur at first two donor parameters (a,b)=(0,0),(0,23),(1,10). Equivalently the enumerator's deduplicating representatives have a increased by 20. The exact support {1} occurs in 60 pairs and {0,3} in 50. In particular, even the full five-coefficient bank has distance one. For distance D=2e+s+1, one needs at least D copies of coefficient 1 and D reads among 0 and 3. Repeating 1 and 3 D times attains the exact 2D.

## Adaptive named one-error price

On the three displayed alternatives, named reads reduce to two types: a query that distinguishes B from A and C, or one that distinguishes C from A and B. The other named reads are constant on these alternatives. On the four-query transcript giving A's answers, both types would have to appear twice, since with one query of a type the alternative differs by at most one corrupted answer. On its last query instead use the answer of the corresponding alternative. The transcript is consistent both with A (one lie at the last query) and with the alternative (one lie at the first query of its type). Thus four queries cannot suffice.

Five are enough: read each of two identifying coefficients twice, then, if one pair disagrees, read just that coefficient a third time. For one erasure read each once and repeat only the missing one. The lower bound three for erasures follows even for arbitrary queries: one remaining Z/25 symbol cannot distinguish 125 defects.

## Coded upper and lower

Let x=E_1 and z=E_3. Use (x,z,x+z) for one erasure, and (x,z,x+z,x+2z) for one wrong reply. Any two chosen linear forms have a unit determinant modulo 25, so the distance is at least two or three, respectively. The one-error lower bound of four applies to *any* adaptive observer with alphabet of size 25: two of 125 inputs agree on the first answer. On a three-query transcript use the second answer of one and then the third answer of the other, each computed along that same transcript. Each input requires at most one lie. More generally for positive D=2e+s+1≤5 the bank of D+1 distinct lines selected from x+tz (t=0,…,4) and z attains the exact coded price D+1; with at most D total queries, after two inputs agree on the first, erase up to s and split the remaining disagreement replies evenly within their two error budgets.

The [affine deletion-kernel atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/affine-deletion-kernel-and-compound-rank.md) makes the distinction between individual support and a coded mask explicit. The [hidden-lift comparison](https://github.com/eliottcassidy2000/translations/blob/main/absolute-shtuka/frobenius-core-projected-packet-to-affine-lift-compatibility.md) keeps the actual coefficient frame; translating to a nicer polynomial without a decoder would change the signal. The [shared-bank spread](https://github.com/eliottcassidy2000/each-problem/blob/main/absolute-shtuka/witt-shared-mark-blocking-spread.md) likewise separates covering by one named bank from optimizing each puncture independently. The triple witness resembles a small noisily read prime-cone certificate, but this reconstruction is of a finite Witt defect, not any assertion about prime parity runs.
