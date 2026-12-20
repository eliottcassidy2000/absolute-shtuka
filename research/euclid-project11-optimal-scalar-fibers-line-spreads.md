# Scalar equality at fiber size p is exactly a pinned affine line partition

[Hardy's derivative test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8019f8c445cf7481d896870dc023443449fb62e5/research/hardy-project11-packed-partial-equality-common-functional.md) characterizes sharp scalar packs by their individual fiber polynomials. At fiber size exactly p it admits a uniform classification, and gives **nonlinear sharp examples in every odd characteristic as soon as the packed hyperplane has dimension at least two**.

Use the depth-one pack of e−1 binary-or-prime-field outputs over F_(p^e), where e≥2. Fix an F_p-linearly embedded target hyperplane H and a transverse vector v. We seek a scalar retraction onto H reading the whole labeled register, with reduced degree Q−p, Q=p^e. Each fiber has exactly p points by the root bound. The derivative test says its monic root polynomial has constant nonzero derivative. A degree-p polynomial with this property in characteristic p must be X^p+aX+b with a≠0. Because it has p roots in F_Q, its roots form an affine F_p-line: the difference of two roots lies in the additive kernel of X^p+aX, which has exactly p points. Conversely every affine F_p-line has such a root polynomial and attains the fiber-degree bound.

Every fiber meets H in exactly its pinned label x. Therefore it has a unique transverse direction normalized to v+g(x), where g(x)∈H. Its points are
```
x+t(g(x)+v),       t∈F_p.
```
These fibers partition the field iff x↦x+t g(x) is a permutation of H for every t. Equivalently, for x≠y, g(x)−g(y) may not be a **nonzero** F_p-multiple of x−y. This is an exact condition on the whole nonlinear equality family, not just on a single fiber.

If dim H=1, this forces g to be constant, so all sharp retractions are additive (in particular the F9→F3 example has its three parallel choices). If p=2, the only nontrivial check is t=1, yielding exactly |H|! retractions for the fixed pinning. For every p and dim H≥2, write H=F_p×V and choose
```
g(x,z)=(φ(z),0),       φ:V→F_p arbitrary .
```
Each t-map is a shear, hence a permutation. This gives p^(p^(e−2)) sharp scalar retractions in the fixed hyperplane chart; only the constant φ choices give parallel fibers and additive retractions. A nonconstant φ already gives a genuinely nonlinear sharp example for F27→F3². The result concerns this packed point-equality case, without clock invariance or integral descent.
