# The joint Artin microcell phase factor is sharp

Refine the centered-start lemma of the [uniform 7Δ proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/905f29274188b057b23e93bc6aed878bc8894d14/research/artin-uniform-bin-7-delta-geometric-starts-exact-cell-damping.md). This is a result about the two local envelope factors used in a common normalization; it does not assert sharpness of the resulting Artin correlation bound.

Fix macrocell width h>0 and support 0<β≤h/4. Let 0<η≤β. Eligible offsets x form the intersection of a translate of ηZ with [0,h−β−η]. For each nonempty bank use the arithmetic mean over x and D_η=(exp(η/2)−1)/(η/2). Define the normalized positive factor F_+=e^(β/2) mean exp(x/2)/D_η and negative factor F_−=e^(β/2) mean exp(−x/2)/D_η. These are respectively 20 and 8 times the upper-bound factors used in the source calculation.

Then even if the two banks have different starting phases,

```
F_+(phase 1) F_−(phase 2)
   ≤ exp(β) [sinh((h−β)/4)/((h−β)/4)]².
```

The right side is the **supremum** over microcell lengths η and both phases. For strict fixed η the bound is strict. If β≤h/4 and h≤1/4, the uniform worst case occurs in the limit h=1/4, β=1/16, η→0. The coefficient in the 7Δ proof thus falls from the displayed bound 6.9899481288 to less than 6.981 (though this does not change its integer label).

## Exact geometric mean, then a sharp cancellation

If there are m eligible starts with center c, their exponential means are e^(±c/2) times the same centered sum
```
C = sinh(mη/4)/(m sinh(η/4)).
```
Write S(t)=sinh(t)/t, S(0)=1. Then C=S(mη/4)/S(η/4), rather than a bound by the two endpoints. Also D_η=e^(η/4)S(η/4). The phase window from the uniform-bin proof gives c₁−c₂≤η, so e^((c₁−c₂)/2) cancels at most e^(η/2) from the two D factors. As mη≤h−β, monotonicity of S on the nonnegative axis gives the sharper fixed-η bound
```
F_+(phase 1) F_−(phase 2)
 ≤ exp(β) S((h−β)/4)² / S(η/4)^4.
```
Let η→0. For both phases the start distributions converge to the uniform distribution on [0,h−β]; their exponential means converge to e^(±(h−β)/4)S((h−β)/4). This attains the product supremum. If one also wants to approach the full-cell damping bound from the previous proof, choose η dividing β and put the nonzero step mass in the last full cell.

To maximize over h,β, note that 0<S'(t)/S(t)<1 at t>0: S(t) is the average of e^(tx) on x∈[−1,1], and its logarithmic derivative is the tilted average of x. Thus exp(β)S((h−β)/4)² grows in both h and β. At the worst endpoints multiply it by 4·819/500, the unaffected envelope factor. For a rational check at t=3/64, use S(t)≤1+t²/[6(1−t²/20)] and exp(1/16)<10645/10000. Their product gives less than 6.981.

The phase distinction matters: the two means may come from different bins, but the exact centered geometric sum retains enough spacing information to price both uniformly. This is a sharp scalar factor inside the original grid proof, not a Lean patch or a new prime estimate.
