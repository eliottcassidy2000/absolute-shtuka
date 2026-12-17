# How many unavailable times destroy every optimal binary three-root bank?

Start with m residue classes in each parity and L distinct available times in each class. Require distance d≥2 with at least one extra precision bit. The [binary time-class rule](https://github.com/eliottcassidy2000/absolute-shtuka/blob/20a12afd381963283f2f9c56271a9127f161a22b/sources/project03-binary-three-root-all-extra-precision-time-classes.md) and its [balanced-bank census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7bbb3df6aa4f33c294819e79bc2874775a14c2d9/sources/project03-binary-three-root-optimal-bank-extra-bit-count.md) characterize a chosen bank. Here an adversary removes some available times *before* the bank is chosen. The exact threshold below says when all 2d-read banks are destroyed, regardless of how the choice adapts to those unavailable times. These removals are separate from read errors after choosing a bank.

For caps C_i in either parity, let h be the smallest h≥1 with Σ_i min(h,C_i)≥d, or infinity if no such h exists. The two parities have an optimal bank precisely when h_even+h_odd≤d. Indeed balance forces selecting d per side, and h is exactly the lowest achievable maximum occupancy there; the choices on the two sides are independent.

## Uniform initial cap, exact adversarial budget

Assume mL≥d and, initially, 2 ceil(d/m)≤d. For 2≤a≤min(L,d), put A=a−1, X=max(0,mA−d+1) and divide X=Aq+r (0≤r<A). The minimum number of unavailable times needed to force the per-parity h to be at least a (possibly infinity) is
```
B(1)=0,
B(a)=Lq + (L−A+r if r>0, else 0).
```
The minimum removal that destroys all optimal banks is
```
min { mL−d+1,  B(a)+B(b) for a+b=d+1 and 1≤a,b≤min(L,d) }.
```
An empty second set imposes no additional cost. In particular if d≥2L, only running out of available times on one entire parity can destroy every optimum.

To prove B(a), the truncated capacity at A must lose at least X. Reducing a class by l units of truncated capacity costs exactly L−A+l if l>0, and zero otherwise. Concentrating the losses in full classes and then one partial class achieves X with exactly ceil(X/A) affected classes, the smallest possible. Any larger total loss or number of affected classes cannot improve the cost. A parity with fewer than d times costs at least mL−d+1. If neither parity is exhausted but the bank fails, choose a≤h_even,b≤h_odd with a+b=d+1. The independent removal bounds give the second candidate, and their attaining removals indeed cause failure even if one parity ends up exhausted. This proves the formula.

For m=8,L=4,d=5, the threshold is 28: taking out 28 from one parity wins before any two-sided crowding obstruction. In contrast with m=4,L=4,d=4, it takes only 12 removals, fewer than the 13 needed to exhaust a parity. Concentrating surviving times into one class on one side leaves h=4 there and h=1 on the other.
