# Many available residue classes force every minimum attack onto one parity

The [availability cutoff](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c7b91d1dd9931b1c6c10959a064b9d1bb86dafcb/sources/hardy-project03-binary-optimal-bank-adversarial-time-availability.md) and [repair-cost frontier](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6fcf976bedd4eba19b258ab77a4aa36b2045fd18/sources/project03-binary-bank-availability-exact-repair-cost.md) allow attacks split across both parities. In the uniform supply model with m≥d+1 residue classes per parity, L times in each, and target distance d≥2, **all** smallest destructive sets are one-sided:

* If L≥d, remove exactly (m−1)L times. The only minimum attacks empty all but one full class on one parity. There are exactly 2m.
* If L<d, remove exactly mL−d+1 times. The only minimum attacks leave precisely d−1 arbitrary times on one parity. There are exactly 2 binom(mL,d−1). Here no repair is possible at any count.

The first case makes the distinction between availability and count especially sharp: it still leaves at least d times on either parity, yet there is no optimal 2d-read bank.

## Why split attacks cannot win

Use the exact occupancy-cap test. The untouched parity has minimum cap 1 since m≥d. If both parities retain at least d times but the optimum is lost, choose cap obstructions a,b≥1 with a+b=d+1. For a,b≥2, put A=a−1,B=b−1, so A+B=d−1. Then each side has at most d−1 surviving slots after capping its classes at A or B. A class with at most L slots contributes at least A/L times its survivor count to the A-capped sum when A≤L (and analogously for B). If either A or B exceeds L, that obstruction already entails fewer than d slots. Otherwise the combined survivor count is at most
```
L(d−1)(1/A+1/B) ≤ L(d−1)(1+1/(d−2)) ≤ (d+1)L ≤ mL.
```
The middle bound follows by maximizing the reciprocal sum at A=1 or B=1. So the split obstruction costs at least mL, worse than either one-sided threshold. For d=2 no split with a,b≥2 exists.

If L<d, the one-sided obstruction can only exhaust a parity, yielding the second count. If L≥d, keeping one class full gives cap d and costs (m−1)L, less than exhaustion. To force cap d and retain at least L slots, the capacity capped at d−1 must be ≤d−1. With no class reaching d it would equal the actual capacity, a contradiction. One class reaching d already consumes the entire truncated allowance, so every other class must be empty. At the minimum deletion size that class has to remain full. This proves the exact count. This is a pre-read availability result, not a tolerance to additional wrong replies.
