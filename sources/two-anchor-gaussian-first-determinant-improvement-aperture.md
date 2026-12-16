# A sharp height aperture for improving the Gaussian frame's determinant

Use the [fixed mark U²=−4 at anchors 0,5](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1e6f1c589ac8b84677a5f1e3567479e5bf3b8cd2/sources/two-anchor-fixed-algebraic-mark-gaussian-height-vs-single-reserve.md) and the [irrational rotation law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0a93dadfb92c2922d3e8e906e0d7333c81eeb985/sources/two-anchor-gaussian-normalized-height-distribution.md). Write π_g=2−i, R_m=5^(m/2), and J_m for the determinant of the shortest norm-one-cofactor frame. At each rung, ask whether another frame has height ≤ C R_m and strictly smaller determinant than J_m. For 0≤C≤√5/2 this event requires exactly one possible competing frame: the norm-one-cofactor frame from precision m+1, used one rung earlier.

Put α_+=(1/2)arctan(2/11), α_-=(1/2)arctan(1/7). The exact first aperture below which improvement is impossible is
```
C*= (√5/2) cos(α_+) = 1.1135163644…
```
At equality strict improvement is still impossible. For C*≤C≤√5/2 let δ_C=arccos(2C/√5). The density of improving rungs is
```
((α_+−δ_C)_+ + (α_-−δ_C)_+)/π.
```
The law also holds along every fixed infinite arithmetic progression of rungs. At the upper aperture the density is 0.05120819….

**Why only one competitor.** For an admissible primitive frame a+2di is divisible by π_g^m. Its cofactor norm is at most 5C²≤25/4, and positive Gaussian norms in this range are 1,2,4,5. Norm one gives the reference; norm two makes both coordinates odd and is impossible. Norm four is a doubled unit cofactor. Keeping the original orientation makes the frame imprimitive; the quarter-turn orientation increases determinant by a factor of four. At norm five, the conjugate π_g times its partner gives a common factor 5 in the frame and fails good reduction. The surviving cofactor is π_g up to the unique rotation modulo sign making the imaginary part even, giving precisely the next-rung optimizer. The reference determinant is also the least among any height ties at the shortest frame, because the only other tying cofactor has norm four and larger determinant.

**Angular computation.** With φ=arg(iπ_g)=arctan(2), put s=(m+1)φ mod π. The competing determinant after dividing by R_m² is 5|sin 2s|/4, versus |sin 2(s−φ)|/4 for the reference. The competing height condition asks for √5·max(|cos s|,sin(s)/2)≤C. In particular |cos s|≤1/2, so write s=π/2±δ with 0≤δ≤π/6. Improvement independently forces 5 sin(2δ)<1 and hence δ<0.101. Now sin 2φ=4/5 and cos 2φ=−3/5; on the plus side improvement is tan(2δ)<2/11, on the minus side tan(2δ)<1/7. The cosine part of the height condition is automatic in these small intervals when C≥C*. The sine part is precisely δ≥δ_C. If C<C* it eliminates both intervals. Irrational angular distribution makes each surviving interval contribute its length divided by π. This gives strict better-determinant witnesses arbitrarily close above the first aperture without claiming their optimality at larger caps.

The mark, anchors, and local precision rule are unchanged throughout. This is an exact height-versus-determinant crossover in one fixed two-anchor comparison, not a statement about unrestricted absolute shtuka gluing.
