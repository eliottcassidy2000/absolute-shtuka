# Delayed residue budgets: an exact additivity dichotomy

Use the [delay-chart phase masks](https://github.com/eliottcassidy2000/absolute-shtuka/commit/e5dd07b04d773239d87516bc4bfb4b6c43d8af53) extending our [unshifted height filtration](https://github.com/eliottcassidy2000/absolute-shtuka/commit/581ab69aa30a026c8e1c813af75a9bfced29fa97). Write A=Nf, g=(N+M)f+1=NQ+rho, w(l)=floor(l/N)+(l mod N), and Z=z^f. The phase-mask cost for coefficient i at height j is A i+w(g(j−i)+s), 0<=s<N. For rho>0 put H=Q+rho and L=Q+rho−(N−1). For rho=0 put H=L=Q.

**Dichotomy.**
1. If A>=H, every cap r gives exactly the rational functions of height <=floor(r/A).
2. If A<=L, every cap r gives exactly the rational functions of height <=floor(Nr/g).
3. If L<A<H, the residue image is nonadditive at infinitely many caps. At those caps all monomials 1,Z,...,Z^j are accessible but their sum is not. In particular the known N=3,f=1,M=4 obstruction persists indefinitely, even as the reduced residue height goes to infinity.

The statement refers to the bounded named-coordinate image as a set. Rational-height balls in the first two cases are not asserted closed under addition for arbitrary pairs of rational functions: their **polynomial parts** are full vector spaces at each cap. Case 3 is a failure already among polynomials with that cap's maximum degree. Thus the dichotomy is precisely between an exact height-ball description and persistent polynomial holes.

## Monotone branches

The only increments of w(l+g)−w(l) are H and L (for rho=0 there is just Q). Thus in case 1 the phase-zero costs are nondecreasing with i and end at Aj. No representation with reduced height j can beat Aj since the phase-mask height itself is at least j. In case 2 the costs are nonincreasing with i at every phase. The minimum largest cost occurs at the bottom i=0 and is min_s w(gj+s)=ceil(gj/N), achieved by advancing to a multiple of N. No representation with reduced height j can beat ceil(gj/N), since its phase-mask height cannot be smaller. All coefficient positions attain both extremal budgets simultaneously, proving the descriptions.

## Persistent holes on either side of the slope change

For any k the monomial Z^k is available at cap max(Ak,w(gk)) by phase zero, and more generally universal height k is available at cap ceil(k max(A,g/N))+N−1.

In the strict intermediate band rho cannot be zero, so A≠g/N.
- If A>g/N, take r=Aj with j sufficiently large that (A−g/N)j>=N−1. All monomials of degree i<=j pass by phase zero: Ai<=r and w(gi)<=gi/N+N−1<=r. For S_j=1+Z+...+Z^j, no nonconstant common multiplier is possible since r=Aj. Top coefficient i=j forces s=0. The adjacent coefficient i=j−1 costs A(j−1)+w(g)>Aj because w(g)=H>A. Thus S_j fails.
- If A<g/N, take j a positive multiple of N/gcd(rho,N) and r=gj/N. No nonconstant common multiplier is possible since a higher phase-mask height requires strictly larger cap by the weight lower bound. The top monomial Z^j passes at phase zero. Every smaller i passes from the universal bound, because g/N>A>=N gives at least N units of budget between adjacent reduced heights. The bottom coefficient of S_j requires w(gj+s)=r+s<=r and forces s=0. Then coefficient i=1 costs A+w(g(j−1))=r+A−L>r. Again S_j fails.

This gives an explicit infinite family over every field, even where the effective asymptotic slope is already the larger g/N.

## Closed cap of each monomial

For j>=1 put gj=Nq+h, 0<=h<N. The least cap for Z^j is
```
max(Aj,q)                                              if h=0,
min(max(Aj,q+h), max(Aj+N−h,q+1))                        if h>0.
```
It suffices to retain only two coefficients 0 and j at a phase-shared order; their costs are w(gj+s) and Aj+s. For necessity every representative of Z^j has two occupied positions separated by j (choose any term of the denominator and its shifted copy in the numerator). If those positions are b and b+j in an ambient phase at height J, write g(J−b−j)+s=Nv+s' with 0<=s'<N. The two costs are Ab+v plus the respective costs for positions 0,j at height j and phase s'. Neither can beat the two-slot minimum. On each side of the sole carry both costs rise with s, yielding the formula. Thus a clever common multiplier can change an internal-support test, but cannot make any individual monomial cheaper than its two endpoint slots.

Three archive lenses: [leaf-graded arborescences](https://github.com/eliottcassidy2000/math/commit/8eeae09e5ed315143bdcdcb606b7b449d339b329) separate one exact graded read from other grades; [integer quantization in the reverse compressor](https://github.com/eliottcassidy2000/math/commit/261a9d283f4d5654d9c4fdf380af1684e5abfb7b) records a remainder that cannot be dropped without changing recovery; [one-heavy-root weighted staircase](https://github.com/eliottcassidy2000/math/commit/6fc1cf8aa01e53f1f8195f12b9426a5405ac725d) uses adjacent finite phases to locate the exact threshold rather than just the slope. Local original-coordinate valuation filtration only; no global shtuka claim.
