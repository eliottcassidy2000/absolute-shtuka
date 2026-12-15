# Exact joint weight and precision for two reads on a binomial box

This extends the [Jacobian trace versus top-coefficient read](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6640aecab1eb723b9e11025ac1b1eea500c03128/sources/project11-bezoutian-dual-jacobian-and-discriminant.md) to a **joint** budget. The trace-defect Smith multiset alone does not tell which losses can be repaired by contexts of low weight. The calculation is for a finite binomial specialization, not evidence that the released Lean permits both reads or that its box has the displayed equations.

Let R be a DVR and use the marked basis y^β in A=R[y_i]/(y_i^(a_i)−u_i π^(s_i)), 0≤β_i<a_i, with each u_i a unit and s_i≥0. Let y_i have weight w_i>0 and Ω_i=a_i−1. One may ask either the ordinary multiplication trace of a context times an unknown input, or the coefficient λ of y^Ω of that product. Contexts are arbitrary integral polynomials of weight ≤L, and outputs are read modulo π^n. Put
```
c(β)_i = 0 if β_i=0, else a_i−β_i
d_β = ∑_i v_π(a_i) + ∑_(i:β_i>0) s_i
t_β = ∑ w_i c(β)_i
l_β = ∑ w_i(Ω_i−β_i).
```
Over mixed characteristic, the exact visible precision of coefficient y^β is
```
h_β(L,n)=max( n · 1_(l_β≤L),  max(n−d_β,0) · 1_(t_β≤L) ).
```
Two inputs have identical permitted reads iff their β coefficients agree modulo π^h_β for every β. In equal characteristic p, use the same formula with d_β=infinity if any a_i is zero in R.

Proof: the context monomial y^(Ω−β) picks out β with unit coefficient under λ, and no other reduced context monomial reads that β. Indeed each summed exponent is at most 2a_i−2, so there is no wrapped way to reach a_i−1. A trace monomial pairs with β only if each summed exponent is zero or a_i. The unique choice is c(β). Multiplication shifts the marked box basis with no fixed address unless this condition holds. When it holds, its trace is (∏a_i) times the wrapped unit factors π^s_i, giving d_β. Reducing any polynomial context cannot increase weight. Therefore every permitted polynomial read is an integral combination of the marked monomial reads with these costs. Directly taking those monomial reads achieves the product of the indicated precisions; adapting does not distinguish a pair in this common kernel.

One can package the three quantities in a single polynomial:
```
Z^(sum v(a_i)) * product_i [
 Y^((a_i−1)w_i)
 + Z^(s_i) sum_(j=1…a_i−1) X^((a_i−j)w_i) Y^((a_i−1−j)w_i)
].
```
Each monomial X^t Y^l Z^d is a named basis lane's trace-context weight, complementary-context weight, and trace precision loss. Setting X=Y=1 recovers the old Smith distribution. Setting Z=1 but dropping X or Y discards the join needed to price a repair.

## A marked budget one already sees in the 3-adic box

For x³=9, y²=27 and unit weights, at precision 3^6 the total visible ternary digits at context weight caps L=0,1,2,3 are **11, 25, 35, 36**. At L=1 the coefficient of x is entirely invisible, the constant has 5 digits and y has 2, while x²,xy,x²y have all 6. At L=2 **only the last digit of the constant** is missing. Either the top context x²y at weight 3 or one extra output digit on the weight-zero trace repairs it. The multiset of Jacobian Smith exponents alone cannot name that last mark. Checked the table by multiplying all 36 ordered basis pairs.

If the whole ordinary trace bank is already given modulo π^n, then asking arbitrary additional complementary reads at the same precision takes exactly one per damaged lane to recover the full input, provided their weight caps allow those contexts. For necessity, restrict to the last-digit differences in those lanes, a residue-field space of dimension equal to the damaged-lane count. Every new integral context returns at most one residue symbol on it. For sufficiency read the named complementary basis. If even one damaged lane's complementary context is outside the cap, exact recovery is impossible with these two sorts of reads at that precision.

## Archive routes

The outgoing theme follows the [marked-read atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/2026-12-12-shannon-marked-reads-and-common-witnesses.md), [weighted elimination staircase](https://github.com/eliottcassidy2000/translations/blob/main/absolute-shtuka/weighted-elimination-marked-staircase.md), [norm-gluing problem](https://github.com/eliottcassidy2000/each-problem/blob/main/absolute-shtuka/mixed-precision-unipotent-norm-gluing.md), and [cap-four independent entry](https://github.com/eliottcassidy2000/numerology/blob/main/4/1797257298-reversal-window-and-cap-four-clock.md). The fixed-layout theme follows [shared coefficient pools](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/common-row-pool-height-mixed-small-large-prime-bank.md), [state-admissible A203069 frontiers](https://github.com/eliottcassidy2000/translations/blob/main/additive-seam/a203069-odd-sum-frontier-and-empty-direction-closure.md), [the reconstruction frontier](https://github.com/eliottcassidy2000/each-problem/blob/main/problems/gauss-frontier.ndjson), and [the independent Rule 90 read budget](https://github.com/eliottcassidy2000/numerology/blob/main/153/rule90-frame-pairs-and-three-scc-tilings.md). The specific Lean question is whether a weighted witness can pay for a named extra complementary context on the same selected box, or whether it has only the ordinary norm and its existing row tests. A fixed layout alone does not add that observer.
