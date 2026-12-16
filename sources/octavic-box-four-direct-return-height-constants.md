# Direct height comparison in the box-four octavic coordinate

Use the [box-four return cubic](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1f15b29cf16bb8dae0d6504cc5b4f6cdf5a37b21/sources/octavic-return-cubic-optimal-mobius-coefficient-box-20261216.md), with U=1/W−1. The [four-signed-divisor inequality](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4103a7def55a0827826731eef798ce1a093aeae6/sources/octavic-mixed-exponent-return-cubic-four-signed-divisors-20261216.md) can compare heights directly to U, rather than passing first through W. With ordinary absolute logarithmic heights and c=2√3−3,
```
2h(X) ≤ h(U)+log(1+√2),
2h(Y) ≤ h(U)+log(1/c),
2h(U)−log 2 ≤ h(P) ≤ 2h(U)+log(2/c²).
```
Here P is the [same reciprocal tuple](https://github.com/eliottcassidy2000/absolute-shtuka/blob/062ad70fc4d6459066c708ab4d98b343a280b7c7/sources/octavic-reciprocal-chart-sharp-height-distortion-20261216.md). The coefficient-prime slopes, field degree and source box stay unchanged. These are smaller additive field terms for the same branch, not a checked Lean change or a construction of the full shtuka.

## Reverse comparisons for the two separate pairs

The chart identities become X+X⁻¹=2U and 1+U=Y/(Y+1)². At a place define M(Z)=max(|Z|,|Z|⁻¹). The product formula gives 2h(Z)=sum_v weight_v log M(Z). At finite places M(X)=max(1,|2U|)≤max(1,|U|). At complex places M(X)−M(X)⁻¹≤2|U|, so M(X)≤|U|+√(1+|U|²)≤(1+√2)max(1,|U|). This proves the X comparison; its constant is attained at U=i.

For Y let z be the one of Y,Y⁻¹ with |z|≤1 at the place. Directly from the chart,
```
M(Y)|U+1| / max(1,|U|) = 1 / max(|z+1|², |z²+z+1|).
```
At a finite place the denominator is 1: if z is not a unit then z+1 is a unit, and if z is a unit and z+1 is not, the difference (z+1)²−(z²+z+1)=z proves the other term is a unit. At infinity put a=z+1, r=|a| and θ=arg a. Completing a square gives
```
|a²−a+1|² = 4r²[cos θ−(r²+1)/(4r)]² + (3/4)(1−r²)².
```
For r=0 take the continuous limit. The denominator is at least max(r²,(√3/2)|1−r²|), whose minimum is c. Equality is feasible locally: set r²=c and cos θ=(1+c)/(4√c), which lies in [√c/2,1] and hence satisfies |a−1|≤1. The product formula removes log|U+1| from the sum, giving the claimed Y bound. The archimedean constant is optimal placewise; global sharpness for Y is not asserted.

## Joint tuple and insertion into the radical inequality

In the U chart the local maximum of the original coordinates of P is max(M(X)²,|2|·|U+1|² M(Y)²). At finite places the exact old ledger reduces this to max(1,|2|·|U+1|²), so the local ratio to max(1,|U|²) lies between |2| and 1. At infinity the X and Y comparisons above bound the square root of this ratio by max(1+√2,√2/c)=√2/c. The archimedean lower ratio is at least one because M(X)≥max(1,|U|). Summing proves the tuple comparisons. The global lower endpoint is attained at W=4 (U=−3/4); the upper endpoint is sharp placewise by the Y calculation.

Write α,β,γ,d,A₄ as in the four-signed-divisor note. Replace its constant C by
```
C_direct = (α/2) log(1+√2) + (β/2) log(1/c) + (log 14)/2 + (log 2)/4.
```
Its unchanged argument then gives
```
h₁(P) ≤ (2/γ) [W(S)+d(C_direct+A₄(1+log|disc F|))] + d log(2/c²).
```
For the separate pair bounds, the previous constants inside α/2 and β/2 were log[2(2+√3)] and log(3+√5); for the final tuple the previous additive constant per degree was 2 log[2(2+√3)]. The reduction here comes from keeping the local U denominator through the two pair comparisons, rather than paying for the intermediate change of chart.
