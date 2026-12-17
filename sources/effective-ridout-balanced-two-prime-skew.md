# The Witt two-prime comparison has a cubic bias toward the larger prime

The [all-depth balanced curvature theorem](effective-ridout-all-depth-balanced-two-prime-curvature.md) identifies the two bracketing candidates. Their almost-tie can be sharpened one order further. Let t=p_*(ν), let p_-<t<p_+ be the prime bracket, and put a=t−p_-, b=p_+−t, G=a+b. If t is itself prime, it wins and no comparison is needed. With r≥2 as in that theorem,
     
    2[Fν(p_+)−Fν(p_-)]/(Fν''(t)G)
      = b−a − [(r+4)/(3t)](a²−ab+b²) + o(G²/t).

The little-o is uniform along the brackets, even if G²/t tends to zero. Hence if t is exactly the midpoint the larger prime wins for all sufficiently large ν. More generally the decision boundary is not the geometric midpoint: in the almost-tie regime it is shifted **toward the smaller prime by (r+4)G²/(24t) to leading order**. For precision, a fixed positive relative margin over the little-o term certifies the comparison; without such a margin use the exact carry polynomial.

## Proof

The fixed-degree coefficient argument in the curvature theorem works for any fixed number of derivatives on compact positive scaled intervals, since the normalized polynomial denominator stays bounded from zero. In the physical coordinate x=p/ν^(1/(r−1)), the scaled limiting objective is K(x^(−r)−aj/(2x)), where the a in this limiting expression denotes the coalition size, not the bracket displacement. Denote the coefficient of 1/x by c. The limiting center x_* obeys c=r x_*^(1−r). Direct differentiation at x_* gives
     
    g''(x_*) = K r(r−1)x_*^(−r−2),
    g'''(x_*) = −K r(r−1)(r+4)x_*^(−r−3).

It follows that Fν'''(t)/Fν''(t)=−(r+4+o(1))/t and that the fourth derivative on the enclosing bracket is O(Fν''(t)/t²): the bracket is o(t) by the prime number theorem already used for curvature. Taylor-expand to third order about t, using Fν'(t)=0. Divide the difference by Fν''(t)G/2 and use b³+a³=G(a²−ab+b²). The fourth-order remainder is O(G³/t²)=o(G²/t). At an almost-tie b−a=O(G²/t), the quadratic factor is G²/4+o(G²); since b−a is twice the geometric midpoint minus twice t, the claimed shift follows. The cubic sign is a feature of the local dimension count, not a new assertion about prime gap sizes or absolute shtuka descent.
