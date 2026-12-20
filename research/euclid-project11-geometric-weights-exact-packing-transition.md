# Geometric lane weights have one exact packing transition

[Kaczynski's contiguous-block theorem](https://github.com/eliottcassidy2000/math/blob/e989de2bbcbefe4735fce27b1959181a757ec1f6/research/project11-weighted-prime-field-witt-contiguous-blocks.md) gives a dynamic program for the optimal additive full-register retraction from F_(p^e) lanes to F_p lanes at any common Witt depth. For geometric weights w_i=w₁ρ^(i−1) with ρ≥1, the dynamic program collapses:
* If ρ<p, pack as many full e-lane blocks as possible at the heavy end, with at most one leftover block at the light end.
* If ρ=p, every contiguous block partition has exactly the same cost.
* If ρ>p, keep every lane separate.

In particular no intermediate packing length is needed away from the single leftover block. The cutoff at Witt depth d is 1+(1+p+…+p^(d−1)) times the resulting block cost, in the sense of the cited theorem (the factor multiplies the cost before adding 1). The statements for geometric prices are about that additive, prime-field model; they do not assume nonlinear or Frobenius-constrained optimality.

Divide block costs by p^e, so a block of size r costs c_r=1−p^(−r) times its largest weight. The transition at ρ≥p is immediate: the same r lanes separately cost c₁Σ_(j<r)ρ^(−j) in units of the heaviest lane, whereas c_r=c₁Σ_(j<r)p^(−j).

For 1<ρ<p, adjacent blocks of sizes r,s ending at a fixed heavy weight cost c_s+ρ^(−s)c_r in heavy units. Swapping them cannot hurt if it puts the larger block to the right: c_r/(1−ρ^(−r)) decreases with r, as follows by writing the ratio as a constant times a weighted average of the decreasing sequence (ρ/p)^j, j=0,…,r−1. At ρ=1 order is immaterial.

Now take two adjacent sorted blocks 1≤r≤s<e. Transfer one lane from the lighter block to the heavier (delete the lighter block if r=1). In heavy units multiplied by ρ^s the change is
```
(1−1/p)(ρ/p)^s − (1−1/ρ) − (p/ρ−1)p^(−r).
```
Since s≥r and ρ/p<1, replace s by r for an upper bound. By chord convexity of x^r between 1/p and 1,
```
(1−1/p)(ρ/p)^r ≤ (ρ−1)/p + (p−ρ)p^(−r)/p
                  < (ρ−1)/ρ + (p−ρ)p^(−r)/ρ.
```
This gives a strict improvement, including ρ=1. Sort an optimum first. If it had two nonfull blocks they would be adjacent before all full blocks, and this transfer would improve it. Thus the leftover block and heavy-first full blocks give the exact optimizer. Rational weights may be scaled to integral weights for the strict cutoff; the comparison of block costs itself holds for all real positive geometric weights.
