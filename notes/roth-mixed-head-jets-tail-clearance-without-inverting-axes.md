# Mixed head jets recover the exact tail-clearing ideal without inverting the axes

The [pure-head scalar calculation](../sources/roth-head-jet-chart-repair-and-exact-tail-scalar-price.md) works after inverting the named axes. Here is a precise polynomial-ring extension in a specified derivative range, using the mixed head jets of the same order. It adds **no** claim that all those rows are available inside the released bounded multiplier space.

Let F be a homogeneous integer form, f its squarefree reduction of degree d≥2 over k=F_p with p>d, and R=k[x,y]. In the [first graph relation](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M75506.lean#L99-L116), write
```
L=w−f_X^p u−f_Y^p v−C(x,y).
```
Let I_J be generated in R by the raw additive Witt pure-head and mixed-head jets, of positive total order at most J<p, of L in X,Y (no multipliers x^i y^j are imposed on the generators). Let ε be 1 if y divides f, and 0 otherwise. Then
```
(I_J : T_X L) = ((f/y^ε)^(p−J))
```
as soon as
```
p(d−1)−ε(p−J) ≥ 2(d−1)J−1.
```
In particular when f has no y factor this applies through floor(p/2). The criterion holds with X and Y interchanged. Without this size condition the same principal ideal is still a necessary upper bound on the colon.

## Mixed jets give a homogeneous ideal with no projective base point

For a jet (i,j) with 0<i+j<p, its value is the reduction of the integral coefficient [H^i K^j] F(x+H,y+K)^p/p. This is the [pure-jet ghost cancellation](../sources/roth-head-jet-chart-repair-and-exact-tail-scalar-price.md) on either axis. In a genuinely mixed coefficient the two first binomial increments in F((x+H)^p,(y+K)^p) give p², so that piece disappears after dividing by p, and the two independent first-tail increments have no mixed part. The first-tail derivative itself is −f_X^p.

All these jets are divisible by f^(p−J). Divide the whole ideal by that common factor and focus on the jets of exact order J, so the quotient forms are homogeneous of degree n=(d−1)J. Along f=0 the all-X or all-Y leading jet is a nonzero multiple of f_X^J or f_Y^J, so some survives at every geometric projective point of the reduced form. Away from f=0, take the weighted sum of the order-J jets with weights x^i y^j. Substituting H=xT and K=yT shows the sum before division is (binomial(pd,J)/p) f^p, a nonzero scalar times f^p. After division the same sum is a nonzero scalar times f^J. Thus the divided ideal has no projective base points, including the axes.

Over an algebraic closure choose two linear combinations of these degree-n forms with disjoint projective zero sets: first choose a nonzero form, then avoid the finitely many forbidden coefficient hyperplanes. They form a degree-(n,n) regular pair, so their homogeneous ideal contains every form of degree ≥2n−1, by the exact Hilbert series (1+t+…+t^(n−1))² of the quotient. Since faithful extension does not change membership in any homogeneous component, the same upper cutoff holds for the divided ideal over k.

## Recovering the named tail, and the source limit

Necessity follows from the common factor f^(p−J) and gcd(f,f_X)=y^ε. Indeed every other irreducible factor has nonzero x-derivative over k(y), since p>d and f is squarefree. For sufficiency, multiply the named derivative by (f/y^ε)^(p−J) and divide out f^(p−J). The remaining polynomial f_X^p/y^(ε(p−J)) has degree p(d−1)−ε(p−J). The cutoff just proved makes it an element of the divided ideal. Multiplying back gives the claimed colon in the original axes, not only on the torus.

For J=1 the direct identity also proves the same ideal: after division, f_X^p/y^(ε(p−1)) = f_X(f_X/y^ε)^(p−1), already in (f_X,f_Y). The mixed-jet result is useful for larger J where a Laurent proof does not control whether a denominator consumes a required named axis power. It gives actual degree-J generator support for an unrestricted homogeneous ideal, **not** membership with the later two individual multiplier caps. Checking those caps against a chosen presentation remains necessary.

The [matched higher-address atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/88f6144a29d92174b3dd6bffaa215fea7d9e394d/abstract-concepts/matched-higher-witt-addresses-axis-filtration.md) and [weighted staircase translation](https://github.com/eliottcassidy2000/translations/blob/main/absolute-shtuka/weighted-elimination-marked-staircase.md) both distinguish sustaining an axis from paying only total degree. The [axis-character clearance calculation](../notes/roth-binomial-donor-linear-torsion-axis-annihilator.md) prices a different, donor-linear quotient. The [absolute-shtuka target](https://github.com/eliottcassidy2000/each-problem/blob/main/absolute-shtuka/README.md) is not resolved by either result.
