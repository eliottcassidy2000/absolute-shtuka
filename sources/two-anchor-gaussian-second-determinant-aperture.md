# The second Gaussian determinant aperture comes from norm eight

For the same mark U²=−4 at anchors 0,5, extend the [first determinant aperture](https://github.com/eliottcassidy2000/absolute-shtuka/blob/12e75726b20d39ded0d39be2e8b8fa91325c88a3/sources/two-anchor-gaussian-first-determinant-improvement-aperture.md) from cap (√5/2)·5^(m/2) up to every cap C·5^(m/2) with **√5/2≤C<√(13/5)**. The density of a strict improvement over the determinant of the shortest frame is
```
[ α_+ + α_- + 4(β−arccos(min(1,C/√2)))_+ ] / π,
β=(1/2)atan(1/8), α_+=(1/2)atan(2/11), α_-=(1/2)atan(1/7).
```
In particular the first mechanism stays at its 5.120819…% plateau until the **second aperture C₈=√2 cos β=1.411480739…**. Norm-eight frames then add a disjoint mechanism, taking the total to **13.03750395…%** at C=√2, another plateau up to √(13/5) (exclusive). These densities hold on every fixed infinite arithmetic progression of rungs.

## Finite cofactor classification

Normalize height by R=5^(m/2). In the [Gaussian reconstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1e6f1c589ac8b84677a5f1e3567479e5bf3b8cd2/sources/two-anchor-fixed-algebraic-mark-gaussian-height-vs-single-reserve.md) the vector z=a+2di is divisible by (2−i)^m. A height cap C bounds the norm of the Gaussian cofactor by 5C². Below 13 the possible nonzero Gaussian norms are 1,2,4,5,8,9,10 (enumerate sums of two squares). Norms 2 and 10 make both raw coordinates odd, prohibiting an even imaginary coordinate. Norm 9 is a scalar 3 times a unit, violating primitivity. Norms 1,4,5 are as in the first-aperture proof: only the surviving norm-five candidate can improve. Even at the larger cap its improving angles are still just the two old intervals: any such angle s has |sin(2s)|<1/5, and |cos s|≤C/√5<√13/5 excludes the neighborhoods of 0 and π. The remaining interval is about π/2 and already fits at C=√5/2.

The new candidate is the shortest Gaussian vector (1+2i)^m multiplied by 2(1+i), up to units. Its two nontrivial unit orientations have the same determinant. They are primitive as frames: before doubling both coordinates are odd; their gcd can only involve 2 or 5 by the Gaussian norm, and neither divides both before doubling. After doubling, the frame coordinate d is still odd and the real coordinate a is twice an odd unit at 5. Taking the unit orientation with smaller absolute raw coordinate on the real axis minimizes height, as the imaginary coordinate is divided by two.

## Angle windows

Let t=m atan(2) mod π. The shortest-frame normalized determinant is |sin(2t)|/4. The norm-eight determinant is 8|cos(2t)|/4, so it improves exactly at t=π/4 or 3π/4 within angular distance β (strict). At distance δ<β from either center, the better orientation has normalized height √8 max(sin δ,cos δ/2)=√2 cos δ. It satisfies the cap if δ≥arccos(min(1,C/√2)). The two centers each contribute both sides of the interval. They are disjoint from the old improving intervals, which lie within α_+ or α_- of π/2−atan(2)=atan(1/2). Irrational rotation then gives the displayed density; endpoint equality cannot affect it. No claim is made that this cofactor list remains complete once norm 13 becomes available.

This compares fixed two-anchor frames for a single marked target, not general absolute-shtuka gluing.
