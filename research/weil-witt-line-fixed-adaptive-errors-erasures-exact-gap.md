# Two flagged erasures restore a feedback gain for a height line

For a one-dimensional named height kernel there are q≥2 admissible lines, and every useful individual query asks equality with one line. Allow up to e flagged erasures and, when the true candidate is i, at most t_i unflagged wrong reports. The allowances are fixed and known; the candidate is not. Repeated queries are permitted. Put T=sum_i t_i and a=floor(e/2). Then
```
adaptive budget:   T+q−1+e
fixed budget:      T+q−1+e + a(q−2).
```
In particular the feedback advantage is independent of the wrong-report allowances. One erasure gives no advantage; two save q−2 reads. This extends the [equal-allowance noisy line budget](https://github.com/eliottcassidy2000/absolute-shtuka/blob/96a1570c822a0b4091ffa96a785e87c4b335fff9/research/weil-witt-height-line-noisy-exact-reading-budget.md) and uses the [one-read adaptive erasure tax](https://github.com/eliottcassidy2000/absolute-shtuka/blob/737189a463e85d701a7884bd9e3b275aeb23c8ca/research/riemann-witt-binary-two-plane-adaptive-erasure-tax.md).

## Adaptive budget with unequal allowances

With no erasures, answer no until only y remains feasible. Each eliminated line i consumed at least t_i+1 reads. If y consumed s≤t_y, flip the final eliminating answer to yes whenever s<t_y. The just-eliminated line x then has used its entire allowance and y still has t_y−s−1 lies available. For that many further replies the adversary can answer as x so both candidates remain possible. Thus at least t_y−s further reads were required, giving T+q−1. If s=t_y the original branch already gives the bound. For an upper bound, read one candidate t_i times and every other candidate t_i+1 times; two truthful answer strings then have distance at least the sum of their allowances plus one. Flagged erasures add exactly e to the adaptive budget: retry them, or for a lower bound erase the first e answers.

## Fixed budget and all optimal banks

If a fixed bank uses w_i reads for candidate i, the truthful strings for i and j differ at exactly w_i+w_j positions. They remain distinguishable after e erasures and their respective error budgets iff this distance is at least t_i+t_j+e+1: erase as many of the differing reads as allowed, then the two error balls meet exactly when the remaining differences can be split between the two budgets. Write c_i=w_i−t_i. The constraints reduce to c_i+c_j≥e+1 for all i≠j.

If e=2a+1, every c_i=a+1 is optimal, by summing the pair inequalities. If e=2a, one c_i=a and all others a+1 is optimal: a minimum below a only increases the required total, and if the minimum is above a the uniform sum is already too large. For q>2 these are the only optimal multiplicity patterns, giving one bank of this form for odd e and q choices for even e. For q=2 every nonnegative split of w₁+w₂=T+e+1 is optimal. Parallel representatives of a given line give the same query and are not distinguished in these counts.

For example, with p=2,d=4 and no marked complement, q=15. One wrong report and two flagged erasures need 31 adaptive reads versus 44 fixed reads. The gap comes entirely from how a fixed bank must distribute the two erasures across pairs; pointwise height records and their ambient orbit interpretation are unchanged. This remains a finite local query problem.
