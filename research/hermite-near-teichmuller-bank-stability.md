# How many Teichmüller digits are needed to keep the jet cancellation?

Fix q=p^f and an unramified DVR with v(p)=1. Use a full length-two Hermite bank at marks d b, v(d)=k≥1. Suppose the normalized marks b are only known to agree with their named Teichmüller representatives modulo p^h, h≥1. Among all such banks the exact worst largest Smith slot is
```
2(q−1)k + max(0, k−min(f,h+v_p(2))).
```
Thus the exact cancellation of the ideal Teichmüller bank survives uniformly if and only if h+v_p(2)≥min(f,k). More precision than that cannot improve the ideal bank's own largest slot. Less precision gives an actual counterexample obtained by moving just one mark. No independence assumption about errors is needed.

**Proof.** In the [inverse Hermite formula](https://github.com/eliottcassidy2000/math/blob/cd706571cd7dfdcbf71dd147253a3901ada04474/research/hermite-full-teichmuller-cluster-sharp-largest-smith.md), every denominator D_i has valuation 2(q−1)k because the normalized residues are distinct. The remaining possible extra depth uses k−v(S_i), where S_i=2∑_{j≠i}1/(b_i−b_j); negative extra depth is discarded. For exact Teichmüller marks, S_i=F''(b_i)/F'(b_i) for F=X^q−X. At a nonzero mark it is q/b_i of valuation f. At zero it vanishes if q>2 and has valuation f if q=2. Moving the normalized marks by multiples of p^h changes each inverse difference by a multiple of p^h, since its denominator remains a unit. Thus all S_i maintain valuation at least min(f,h+v_p(2)). If the minimum is f, the ideal bank already gives equality in the worst loss. Otherwise choose a nonzero mark i, keep it fixed, and move a single different mark by exactly p^h times a unit. Its term changes by exactly that depth before multiplying by 2; hence S_i has valuation exactly h+v_p(2), proving attainment.

This is a stability test in a shared marked frame: the normalized packet need not be *exactly* Teichmüller to get the same worst precision, but residue agreement alone need not do it. For example at q=27 and k=3, agreement to one normalized digit can cost two additional digits; three normalized digits preserve the ideal worst slot. This does not identify any given Project 11 packet with the bank.
