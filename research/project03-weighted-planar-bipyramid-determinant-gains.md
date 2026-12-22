# Weighted planar bipyramids give rank-seven and rank-nine determinant gains

The [disjoint rank-seven optimum](https://github.com/eliottcassidy2000/absolute-shtuka/blob/63b303aaec3666a28289b703d51666ac1c0c0310/research/shannon-project03-exact-disjoint-seven-cycle-third-depth-minimum.md) and [rank-nine benchmark](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c488600d38df41ae384d5f072e815ab6769e368da/research/shannon-project03-exact-disjoint-nine-cycle-fourth-depth-minimum.md) do not constrain overlapping models. [Euclid's even-subdivision construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/81f05a8350f1f6b763cb711dd3e3db819918c8c3/research/euclid-project03-planar-dual-laplacian-overlap-228-root-torsion.md) realizes the grounded weighted dual Laplacian as an integral cycle matrix with physical root cost 2B, where B is the sum of dual edge weights (half-lengths). We optimize the determinant layer for a different planar topology. This is not attainment of p³ or p⁴ Smith channels, nor a prime or root minimum.

## Exact weighted bipyramid optima

Let D be a bipyramid over the cycle C_s. Weight the s ring edges by a and the 2s apex spokes by b, and set B=s(a+2b), x=2b/(a+2b). The rank is r=s+1. The nonzero Laplacian eigenvalues are sb, (s+2)b, and
```
2b+a(2−2cos(2πj/s)), j=1,…,s−1.
```
The first two follow from the antisymmetric apex vector and the symmetric apex-versus-ring vector; the others are the zero-sum ring Fourier modes. Kirchhoff divides their product by s+2. At fixed total B, log determinant of a positive definite grounded Laplacian is concave in all edge weights. Averaging by the dihedral and apex-swap symmetries therefore never decreases determinant (the cofactor is independent of the ground choice). Hence this two-orbit optimization is global over all positive real edge weights on this topology.

For s=6, set t=B/6. The grounded determinant is
```
(3/2)t^7 x²(3−2x)²(4−3x).
```
The log derivative vanishes exactly at x=(59−sqrt(601))/60≈0.574744978 in (0,1). The positive maximum is 11.360029958 times (B/7)^7, the disjoint product bound, compared with 10.895916421 at uniform edge weights. The logarithm is strictly concave in x (sum of logs of positive affine factors).

For s=8, put t=B/8. Pair the cosines ±sqrt(2)/2 in the eigenvalue product. The grounded determinant is
```
2 t^9 x²(2−x)²(2−x²)²(4−3x).
```
The unique maximum has x≈0.52489392, the solution in (0,1) of
```
2/x−2/(2−x)−4x/(2−x²)−3/(4−3x)=0.
```
Again log of the eigenvalue product is strictly concave in x (before pairing, each eigenvalue is affine). The gain over (B/9)^9 is 24.9620676, versus 22.0748978 at uniform weights. By taking positive integer a,b in the limiting ratios these continuous gains are approached with legal half-length weights. Such rounding does not impose a desired prime-power determinant.

## An upper bound for all simple planar weighted duals

Take n=s+2, r=n−1 and m≤3n−6 occupied edges. With total weight B, the trace of the Laplacian is 2B and its squared trace is sum of weighted degrees squared plus twice the sum of edge weights squared. Cauchy gives
```
tr L² ≥ 4B²/n+2B²/(3n−6).
```
Normalize nonzero eigenvalues by 2B/r to give positive numbers of mean 1, and put
```
v=r²(1/n+1/(2(3n−6)))−r.
```
Their sum of squared deviations from 1 is at least v. The greatest possible product subject to that variance lower bound occurs at variance v: move radially toward the uniform vector until equality and use concavity of the sum of logs. Among positive vectors with variance v and fixed sum, Lagrange multipliers imply two distinct coordinate values a<b. The second variation rules out two or more b coordinates at a maximum: subtracting the stationarity equations gives 2β=−1/(ab), and the constrained Hessian along a tangent swapping two b coordinates has positive coefficient −1/b²+1/(ab). Boundary vectors have product zero; the candidate with one high coordinate has positive product. Therefore the maximal product has one high coordinate 1+h, and r−1 equal smaller coordinates 1−h/(r−1), where h=sqrt(v(r−1)/r). Kirchhoff yields the universal gain bound
```
tau(D)/(B/r)^r <= (2^r/n)(1+h)(1−h/(r−1))^(r−1).
```
At n=8 it gives 13.29916954, at n=10 it gives 38.86004917. Parallel dual edges may be combined into one weight before applying this simple support bound; loops do not contribute to the tree polynomial. The strict planar support loss is thus visible already in the second spectral moment. No p-adic Smith or arithmetic attainment is asserted.

Archive operations: [metagraph electrical invariants](https://github.com/eliottcassidy2000/math/blob/9ad911149ba9c8c1635e1ee8ed0aa4f0a08c95be/05-knowledge/results/metagraph_network_invariants_20261021/PROOF.md) keep the multiplicities of paired physical contacts in the Laplacian; [the electrical ellipsoid certificate](https://github.com/eliottcassidy2000/math/blob/9ad911149ba9c8c1635e1ee8ed0aa4f0a08c95be/05-knowledge/results/electrical_ellipsoid_certificate_20261021/README.md) separates geometric maximum determinant from arithmetic realization; [the June green-conductance comparison](https://github.com/eliottcassidy2000/math/blob/9ad911149ba9c8c1635e1ee8ed0aa4f0a08c95be/07-reflections/lrc14-green-conductance-connectivity-codex-20260628.md) motivates retaining the trace-square support loss rather than only the mean eigenvalue.
