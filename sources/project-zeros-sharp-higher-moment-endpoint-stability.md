# Sharp higher-moment stability without a right-hand cap

The [one-sided project-zeros comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/06378e4bcdb3a2105a576fb7621a34aa0fb7cc22/sources/heraclitus-project-zeros-one-sided-gap-moment-and-stability.md) bounds the squared comparison cost by a mean and a finite higher moment when the right cap is missing. Its two-point extremizer controls stability too, with an exact universal constant.

Take a nonnegative displacement variable U on a finite measure of mass M. Let p>2, A=∫U>0, H=∫U^p<∞ and B=(H/A)^(1/(p−1)). Write μ for the law of U, and ν for the measure of mass A/B at B and mass M−A/B at zero. This is a nonnegative measure since Jensen gives A/B≤M. With unnormalized squared transport cost, the exact inequality is
```
 W₂²(μ,ν) ≤ [(p+2)/(p−2)] · (A B − ∫U²).
```
The constant cannot be improved, even for probability measures with two atoms. For the Lean comparison model U=t−s+δ, the expression in parentheses is exactly the gap in the higher-moment upper bound; translating U back by −δ does not change the transport distance. This compares displacement laws, not the joint distribution with its two original marginals fixed.

## One-dimensional transport reduces to a pointwise test

Scale by B so that the variable x has ∫x=∫x^p=a, and the target has mass a at one and the remaining mass at zero. Optimal squared transport sends the highest a mass to one, splitting any threshold atom. This follows by exchanging a lower point sent to one with a higher point sent to zero. Since the mass of x>1 is at most a, a threshold h can be chosen in [0,1]. For such an optimal h the cost is
```
 ∫ [x²+(1−2h)x−2(x−h)_+] .
```
Indeed the upper-a integral is a h+∫(x−h)_+. Put C=(p+2)/(p−2). It is enough that for all x≥0 and 0≤h≤1,
```
 G(x,h) = (C+1)x²+(1−C−2h)x−2(x−h)_+
          − [(C+1−2h)/(p−1)] (x^p−x) ≤ 0.
```
The last term integrates to zero, leaving precisely the squared-cost bound.

For h≥x (thus x≤1), the derivative in h is −2x+2(x^p−x)/(p−1)≤0. For h≤x it is 2[x^p−px+(p−1)]/(p−1)≥0 by convexity. Consequently the maximum over h∈[0,1] occurs at h=min(x,1).

- For x≥1, G(x,1) and its first x derivative vanish at 1. Its second derivative is 2(C+1)−p(C−1)x^(p−2)≤0, so G(x,1)≤0.
- For 0≤x≤1, substitution in G(x,x) reduces the inequality to
```
 (1−x^(a₀+1))(1+a₀(1−x)/2) ≤ (a₀+1)(1−x),   a₀=p−2.
```
Set y=1−x and let f be right minus left. Then f(0)=f′(0)=0, and on 0<y<1 its second derivative is (a₀+1)a₀(1−y)^(a₀−1)·y(1+a₀/2)≥0. The endpoints follow by continuity.

Multiplying the normalized bound by B² proves the result with no finite support or right-hand cap assumption.

## Sharpness

Take a probability law on x=1−ε and x=1+ε. Choose its weights so that ∫(x^p−x)=0, which is possible because the two values have opposite signs. By Taylor expansion at one, writing v=x−1,
```
 E v = −(p/2) ε²+O_p(ε³),
 a−E x² = (p−2) ε²/2+O_p(ε³).
```
The optimal transport sends mass 1−a to zero, from the lower atom; that atom has probability tending to 1/2, so can supply this much. Transport to one would cost ε² for the entire law, and redirecting that mass to zero adds (1−a)(1−2ε). Thus the cost is (p+2)ε²/2+O_p(ε³); dividing by the gap gives C in the limit. This also contrasts with the sharp cap-based chord law, where a mean-preserving endpoint rounding paid only one copy of the gap.

The source edge remains the same: [w867610 and w192795](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M79233.lean#L115-L149) give one-sided order and an exact mean test; the present stability estimate assumes a supplied p-moment and does not construct that moment or a common chart across arithmetic primes.
