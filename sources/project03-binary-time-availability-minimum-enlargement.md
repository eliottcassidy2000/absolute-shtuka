# After adversarial time loss, the smallest repair is a concave capacity problem

[Hardy's availability threshold](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c7b91d1dd9931b1c6c10959a064b9d1bb86dafcb/sources/hardy-project03-binary-optimal-bank-adversarial-time-availability.md) determines when all optimal 2d-read banks are destroyed. We keep the same binary three-root model with at least one extra bit, but determine the exact number of reads needed **after** 2d ceases to suffice. Let C_i and D_i be arbitrary nonnegative capacities in the two parities, and set
```
F(h)=Σ_i min(C_i,h),    G(h)=Σ_i min(D_i,h).
```
The exact minimum, with empty minimum meaning impossible, is
```
min_{h,k} max(2d,d+h+k)
 subject to F(h)≥d, G(k)≥d, F(h)+G(k)≥max(2d,d+h+k).
```
Here 1≤h≤max_i C_i and likewise for k. The same proof works if the number of residue classes on the two sides differs. A certificate is constructive: select d times on each side within the quoted caps, then allocate any remaining required times into unused capped slots.

Indeed a selected bank of size n needs at least d reads per parity, and needs n−(maximum occupancy on the first side plus that on the second)≥d by the [exact time-class distance](https://github.com/eliottcassidy2000/absolute-shtuka/blob/20a12afd381963283f2f9c56271a9127f161a22b/sources/project03-binary-three-root-all-extra-precision-time-classes.md). Fixing the cap pair is therefore sufficient and any true bank is certified by its actual maxima. This is a repair in read count, not a request for an additional precision digit.

**One-dimensional greedy repair.** Begin with the minimum h_0,k_0 that separately give d capped times. If h_0+k_0≤d the optimum is 2d. Otherwise define the surpluses U(h)=F(h)−h and V(k)=G(k)−k. On the stated ranges each is nondecreasing and discretely concave: its next increment is the number of classes still admitting one more time, minus one. Increase the cap with the larger next surplus increment until U(h)+V(k)≥d, or declare impossibility if both caps exhaust. After any fixed number of increases, this merge of two nonincreasing increment lists maximizes the achieved surplus, so its stopping time is optimal. The needed read count is d+h+k at stopping. This avoids searching subsets of available times and retains a literal bank.

**Two boundaries.** With m≥2 classes per parity and initially L times per class, the minimum adversarial removal that destroys **every** repair is exactly mL−d+1 (assuming the initial full bank works). Indeed keeping the full availability is best for distance, and a failing subset of the full readings is certified either by fewer than d times on one parity, or by fewer than d times outside a particular pair of opposite residue classes. The costs starting from uniform availability are mL−d+1 and 2(m−1)L−d+1, respectively; the latter is no smaller. Thus Hardy's phase-crowding threshold can destroy optimally small banks strictly before the recovery problem becomes impossible.

If one parity retains exactly d times all in one class while the other still has m classes of ample capacity, the smallest repair needs exactly
```
2d + ceil(d/(m−1)).
```
The other side must supply x times with cap at least ceil(x/m), hence x−ceil(x/m)≥d, with equality attainable by balanced allocation. In Hardy's m=L=d=4 witness a dozen lost times take the budget from 8 to 10, but a thirteenth loss can make recovery impossible.
