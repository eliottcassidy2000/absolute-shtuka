# Exact common-shift covariance for the monotone rounding step in Project Zeros

The earlier [marked carry and energy result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2227de0584389423f26de35d03007a783ded2e01/sources/project-zeros-prefix-carry-energy-profile-and-sharp-gluing-gap.md) concerns independently marked atoms. This note instead reaches an actual source lemma: in [M06609, lines 29–54](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M06609.lean#L29-L54), w559687 identifies the squared distance of two nondecreasing maps applied to **the same** object with the integral of the squared map difference against its one law. w850398 is the identity-map case. The source's built-in rounding map is floor, not nearest. Both maps are nondecreasing with the requisite linear growth, so the same-source comparison applies to nearest-grid rounding as well.

## Pair formula

Let Q_i(t;θ) be nearest rounding to the marked grid θ+c_i+δ_i Z, choosing upper values at ties. Compare on the same finite input law μ of mass M. Let δ_i=a h, δ_j=b h for coprime positive integers a,b and h>0, and let θ be uniform on a common period (a multiple of ab h). Write

    x = frac((c_j−c_i)/h + (a−b)/2),    B₂(x)=x²−x+1/6.

The mean squared nearest-rounding error to the input is M δ_i²/12. The same-input mean squared distance between two rounded outputs is exactly

    M [ (δ_i²+δ_j²)/12 − h² B₂(x) ].

The subtracted term is twice the covariance of their signed errors. With the original floor maps instead, the analogous mean squared distance is

    M [ (δ_i−δ_j)²/4 + (δ_i²+δ_j²)/12
          − h² B₂(frac((c_j−c_i)/h)) ].

In particular the factor of four versus the individual floor mean error δ_i²/3 comes from centering, not from asserting independent grid phases. Ties are on a set of measure zero in the shared θ averaging for each fixed input.

## Proof by conditional CRT

For a fixed input t, reducing (t−θ)/h modulo ab leaves J+u with J uniform on the ab integers, independent of uniform u∈[0,1). Conditional on u, the pair of signed errors depends respectively on J mod a and J mod b; these are independent by CRT. Each conditional mean is the centered fractional ramp h({u−c_i/h+a/2}−1/2), because adding the a possible integer residues gives their mean (a−1)/2. The analogous formula has b for the second grid. Multiply the two conditional means and integrate u. The product of two unit centered ramps at relative phase x has integral B₂(x)/2: the individual square integrals are 1/12 and their squared difference integrates to x(1−x), by splitting at the one jump. This proves the stated covariance and the distance formula. For floor, omit the half-width shift in the ramps and add back the two means δ_i/2,δ_j/2. Integration against μ and averaging in θ commute by boundedness of the errors, and w559687 identifies each integrand with the same-object distance in the source model.

For a finite bank of mutually commensurate widths, sum the pair formula against any nonnegative edge weights using one common period, so *one shared θ* attains at most that summed bound. This is a sharp worst-input bound at fixed marked offsets in the scalar measure model: a uniform input law over a common period makes the edge sum constant in θ. It does not say every pair simultaneously attains its own bound at that θ. Also a shared shift changes none of the marked relative offsets. Separately moving an offset to minimize one edge is not a valid operation if that mark is fixed.

## Why the dyadic comparison is different

With aligned grid origins c_i=c_j, the covariance is +h²/12 when a,b are both odd and −h²/24 when they have opposite parity. For rational widths in common integral units this is exactly the test of whether their 2-adic valuations agree. The signed comparison graph is positive within each valuation class and negative across classes. A triangle has negative sign product exactly when its vertices lie in three distinct valuation classes. This is an exact signed edge dictionary, not a claim that the covariance itself is a tournament orientation. For the pair (1,2) the average squared discrepancy per unit mass is 1/2; for (1,3) it is 2/3. Pairing the two errors without retaining their CRT seam would predict 5/12 and 5/6 instead.

The [NIST Bernoulli Fourier series](https://dlmf.nist.gov/24.8.E1) gives the same identity by matching frequencies a k and b k; the conditional proof shows which common residue survives. This is an exact quantitative corollary of the source's same-object comparison law on commensurate marked roundings, not a proof its cross-prime comparisons come from such maps on one law. That identification is still required.

## Integer replay

The following integrates the product of the two ramps exactly on the union of their discontinuities; doubled coordinates avoid half-integers. It checks 11,664 pairs of widths and relative marks.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a, mod=(a,b)=>(a%b+b)%b;
let checks=0;
for(let a=1;a<=12;a++)for(let b=1;b<=12;b++)for(let c=-4;c<=4;c++)for(let d=-4;d<=4;d++){
 const h=gcd(a,b),L=2*a*b/h,B=new Set([0,L]);
 for(const [n,s] of [[a,c],[b,d]])for(let j=mod(2*s-n,2*n);j<L;j+=2*n)B.add(j);
 const p=[...B].sort((u,v)=>u-v);let N=0;
 for(let i=0;i+1<p.length;i++){
  const x=p[i],l=p[i+1]-x,e=mod(x-2*c+a,2*a)-a,f=mod(x-2*d+b,2*b)-b;
  N+=6*l*e*f+3*l*l*(e+f)+2*l*l*l;
 }
 const r=mod(2*(d-c)+a-b,2*h);
 if(N!==L*(3*r*r-6*r*h+2*h*h))throw Error([a,b,c,d,N,L,r]);
 checks++;
}
if(checks!==11664)throw Error("coverage");
```
