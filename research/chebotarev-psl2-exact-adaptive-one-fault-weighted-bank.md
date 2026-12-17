# Exact adaptive price of one wrong split-torus report

This extends the [fixed marked-divisor bank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6f18a1e74a0091ad1d9b4d130867f38b023a1007/research/chebotarev-psl2-marked-divisor-robust-resolvent-bank.md) and the [whole-report replacement argument](https://github.com/eliottcassidy2000/math/blob/25d701f1741b078207a9ef5ad53d7443924531af/research/chebotarev-psl2-robust-banks-no-total-degree-restriction.md). Here reports are separately corruptible and repeated coset actions are allowed. Cost is the maximum sum of degrees on a transcript. There are no erasures.

Let p≥61 be prime and T=(p−1)/2. For each q|T fix 0≤a_q≤A_q=v_q(T) and 0≤K_q≤A_q. The rows are the cyclic and Borel pairs (C_d,C_k) and (U⋊C_d,U⋊C_k), respectively, where d|T, v_q(d)≥a_q, and 0≤v_q(k)≤min(K_q,v_q(d)), with U=C_p. The target is the abstract pair, not the named Frobenius generator or its realization in a given extension.

Assign one weight per live coordinate:
* If K_q>0, take w_q=(p+1)q^A_q.
* If K_q=0 and a_q<A_q, take w_q=(p+1)q^(A_q−a_q).
* Otherwise drop the coordinate.

Assume T has at least two distinct prime factors. The same conclusions apply for odd prime-power T provided the clean bank below costs less than pT. For at least one live coordinate, sort weights w₁≥⋯≥w_s, and put S=Σ w_i. The sharp adaptive worst-case cost with one adversarial wrong report is

    2S + max_i (w_i − Σ_{j>i} w_j).

In contrast the exact fixed cost is 3S. If there are no live coordinates, only two types are possible; use three projective-line reports, price 3(p+1). For odd prime-power T with full weight (p+1)T, the nonsplit normalizer reads the whole pair in one degree-pT report (all stabilizers are trivial); the exact one-error price is 3pT, since a fixed binary witness is invisible below pT.

## 1. Adaptation on independent marked coordinates

Consider any nontrivial product alphabet with a physical read of coordinate i costing w_i. Read each coordinate twice, in order. At a disagreement, read it a third time, then read all later coordinates just once: the fault has been spent. With disagreement at i the cost is 2S+w_i−Σ_{j>i}w_j. A no-disagreement transcript costs 2S. This works with arbitrary corrupt values.

For the lower bound it suffices that each alphabet contains two values, labeled 0,1. On the truthful zero transcript every coordinate must be read at least twice or an alternate singleton flip with one lie is still feasible. Order the coordinates by when their second reads occur. At the second read of i, answer 1 instead, then answer zero thereafter. Now there are two possible inputs (all zero, or just i flipped), each consistent up to that point with one lie; getting a third read of i is mandatory. Every later coordinate also needs at least one read altogether: if it is untouched on the modified path, its flip is indistinguishable from all zero with the lie at i. Thus this adversary forces at least 2S+w_i−Σ_{j>i}w_j for that order, even with interleaving and early first reads. Minimize the maximum over orders: swapping an adjacent a<b with common later total R changes the local maximum from b−R to max(b−a−R,a−R)≤b−R. Descending order is optimal. This shows why the extra third read need not be budgeted as a third copy of the whole bank.

## 2. Realization and lower-bound reduction

The Borel action B_h=U⋊C_h, h|T, has degree (p+1)T/h. On Borel rows it reports precisely the two truncated torus orders d/gcd(d,h), k/gcd(k,h). On cyclic rows, free orbits off the two projective eigenlines give the full pair. The Borel type is identifiable by the presence of ramification divisible by p. To buy just a live q-coordinate, set v_q(h)=0 in the first case or a_q in the second, and leave all other factors at full valuation. One such true report already determines the type. The adaptive algorithm may compare the full report values for the same action; one discrepancy spends the fault even if it was in redundant information. Truthful repeated reports yield the requested coordinate and type, and the final exact reconstruction follows.

For the lower bound, choose a hard product of Borel rows. For K_q>0 fix v_q(d)=max(1,a_q) and toggle v_q(k) between 0 and 1. For K_q=0 and a_q<A_q fix v_q(k)=0 and toggle v_q(d) between a_q and a_q+1. Freeze the other coordinates. A Borel observer depends on a hard bit if and only if it pays that bit’s full threshold in T/h. Its single report can be simulated by reading those bits separately: the product of the relevant distinct prime powers is at least their sum, and the p+1 factor is shared. On this hard product every proper coset action whose stabilizer does not contain U up to conjugacy can be simulated by reading all hard bits. Indeed by [Dickson’s classification, Guralnick–Zieve Appendix A](https://annals.math.princeton.edu/wp-content/uploads/annals-v172-n2-p11-p.pdf#page=41), such an action costs at least pT. For multifactor T, the sum of its full prime powers is at most 5T/6, hence S≤(p+1)5T/6<pT. For the stated prime-power case the same strict inequality is an explicit hypothesis. An uninformative query is simulated for free. With at most one wrong bit in all physical reads, at most one simulated coset report is wrong; its cost never increases. Thus cheaper strategies, even with arbitrary transitive actions and adaptive batching, would contradict the bit-game lower bound. The same witness requires three informative reports in a fixed bank.

For the full-price odd-prime-power case, only Borel observers below pT can matter, and the selected hard bit is invisible to them. Three informative reads are forced even adaptively: alternate the first two informative answers between the two witness rows, and either row is still possible with one error. The lower bound is 3pT. This last argument also handles the two-type, zero-live-coordinate case, using minimum nontrivial action degree p+1.

## Examples and exact replay

* p=109, T=54, marked ℓ=3 with repeated marked inertia allowed: weights 2970, 220. Exact adaptive 9130 versus fixed 9570.
* p=1471, T=735, mark 7 and inertia prime to 7: weights 10304, 7360, 4416. Exact adaptive 48576 versus fixed 66240. A mismatch in the largest read beats the no-fault budget because it releases both smaller checks.
* p=163, T=81 with repeated marked inertia allowed: the pure case costs 39609 both ways.

Independently evaluated the exact binary minimax recurrence: if A,B are inputs consistent with zero and one previous discrepancies, answer y on coordinate mask M_y sends the state to (A∩M_y, (B∩M_y)∪(A∖M_y)). Minimize the weighted maximum over nonempty children, terminating when |A∪B|≤1. Weight lists (2,3), (2,27), (3,5,7), (2,3,5,7), (2,3,7,23) give 12, 83, 33, 36, 81, agreeing with the formula. This is a finite recovery theorem, not an analytic Chebotarev estimate.
