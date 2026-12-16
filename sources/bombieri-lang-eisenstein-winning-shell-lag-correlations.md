# Winning Eisenstein shells are not independent across precision steps

Use the [angular frequency law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3d027fcd137bc2f1e6a64dcc43cb3dfb8d9a62b4/sources/bombieri-lang-eisenstein-marked-height-angle-frequency.md). On the rotation circle of length \(\ell=\pi/3\), the second norm shell wins on \(I=(0,\beta)\), where \(\beta=\arctan(\sqrt3/7)\). Advancing one digit at 7 or 349 rotates by
\[
 u=\arctan(\sqrt3/5),\qquad v=-\arctan(3\sqrt3/37),
\]
respectively. These signs come from the fixed generators \(3+\omega\) and \(17-3\omega\). Let \(\rho=\beta/\ell\).

For any fixed depth lag \((a,b)\), put \(d=\operatorname{dist}(au+bv,\ell\mathbb Z)\). The limiting fraction of pairs of depths for which both use the second shell is exactly
\[
 \frac{\max(0,\beta-d)}{\ell}.
\]
This follows by intersecting \(I\) with its rotation by \(au+bv\) and applying the same uniform rectangular equidistribution as in the frequency law. Because \(\beta<\ell/2\), only one overlap arc can occur. This also gives the covariance by subtracting \(\rho^2\). The formula is for ordered pairs with both coordinates defined; fixed shifts trim at most bounded boundary strips when taking the corresponding initial intervals.

* A one-digit step at **7** cannot join two wins, even at individual finite depths: \(d=u>\beta\).
* A step at **349** can join two, with limiting frequency \((\beta-|v|)/\ell\approx0.098396\).
* A diagonal increment at **both primes** has smaller positive frequency \((\beta-|u+v|)/\ell\approx0.046424\).
* An opposite increment \((1,-1)\) again cannot join two wins.

These are exact absence statements in the zero cases, not just estimates. More generally a finite collection of lagged wins is decided by the intersection of all corresponding rotated arcs. This is one common angular phase, not a product of independent probabilities. It applies to projective height and says nothing about the pinned integral read or the source-size exponent.
