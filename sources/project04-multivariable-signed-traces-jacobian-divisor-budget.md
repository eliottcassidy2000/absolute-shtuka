# Project 04: a Jacobian divisor budget gives the sharp multivariable signed trace height

Let P be a primitive d-tuple in Q[X₁,…,Xₘ], meaning the entries have gcd one, with total degree at most n. A rational vector in this chart is J P with scalar J∈Q(X₁,…,Xₘ); the signed clearing scalar is the reciprocal of J up to a unit. Select r independent integral rows using the input P. We ask that the projected tuple still have gcd one, so its signed valuation minimum recovers every irreducible factor of J and invents none.

**If the projective direction map [P] has generic rank at least two**, the worst-case height for 2≤r<d is exactly

    Θ_(d,r)((n+1)^(1/r - 1/d)).

The upper bound does not depend on m or on coefficient sizes; the matching lower examples already use two variables and have J=1. In rank one the earlier [projective-curve bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2f6289104e20aae2b7964f882c3ba281ab230448/sources/project04-full-signed-trace-height-by-projective-curve-avoidance.md) applies instead, with its larger upper exponent 1/(r−1)−1/(d−1). The proof concerns divisors, not common zeros of codimension ≥2 or the absolute-shtuka comparison.

## One Jacobian minor records every rational contracted divisor

In a codimension-one projection with rational kernel line a, a new common factor f must be a ground prime polynomial for which P modulo f lies on the fixed line a over the residue function field. Conversely that condition creates a common factor. The nonzero direction is unique for f since the original P is primitive. If e_f is the common-factor exponent in such a projection, it is equivalently the largest e with P=a p+f^e B for a polynomial p and polynomial vector B; obtain p by using any coordinate of a that is nonzero. This equivalence is independent of the basis of rows orthogonal to a.

Choose one nonzero component Δ of P∧∂ᵢP∧∂ⱼP. It exists by the rank≥2 assumption and has total degree ≤3n−2. Substituting P=a p+f^e B shows f^(2e−1) divides Δ: the potentially lowest-order term uses the two f^(e−1) derivative terms of f^e B, but they are parallel to B and wedge to zero. The next terms have at least 2e−1 powers. This gives the stronger simultaneous charge

    Σ_f (2e_f−1) deg f ≤ 3n−2

over all ground irreducibles contracted to rational lines, no matter which lines they map to. In particular we need avoid only O(n) rational kernel directions, not the whole surface swept out by [P]. The degree charge matters here; multiple contracted divisors can have the same target direction.

The multiplicity factor is attained locally: P=(1,F(T)^e,S F(T)^e) with F squarefree has Δ=e F^(2e−1) F′ and every factor of F contracts to the same direction with depth e. The number of different directions can already grow linearly: P=(1,T,S F(T)) for F a product of n−1 different rational linear factors has n−1 distinct contractions.

## Keep rank two until the last projection

In dimension j, avoid the O(n) bad lines above using the [short-normal hyperplane count](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c8f46b046338d26eeed3c0f3245e98af0abe129f/sources/project04-joint-trace-codimension-one-sharp-height-all-degrees.md). It supplies Ω(R^j) rational normal lines of normal height O(R) and row height O(R^(1/(j−1))). If at least three output dimensions remain, also avoid the three-dimensional subspace spanned by P and the two derivatives at a rational nonsingular rank-two witness point. A nonzero polynomial minor guarantees such a point. In j≥4 this extra subspace accounts for only O(R³) lines (project to three pivot coordinates), so R≫(n+1)^(1/j) still suffices with dimension-only constants. The projected matrix preserves rank at least two at that point. In the last projection to two output coordinates there is no need to preserve rank two. The tuples stay primitive and degree never increases. Composing integer row bases multiplies the bounds and sums exponents Σ_{j=r+1}^d 1/(j(j−1))=1/r−1/d. If the original image has rank one, restrict to a rational affine line on which [P] is nonconstant; its image is dense in the same irreducible curve and has degree at most n after removing any base factor. The curve avoidance result covers the original divisorial directions. Rank zero is a constant direction and one coordinate already sees it.

## Matching lower bound on actual rank-two inputs

Every integer r-row bank of height ≤H has a primitive nonzero common normal of height O_(d,r)(H^(r/(d−r))) by comparing r dot products of integer vectors in a sufficiently large positive box. List those s=O_(d,r)(H^(rd/(d−r))) short directions and assign each one a distinct rational parameter t_a. Let F(T)=∏(T−t_a). Interpolate a vector V(T) taking the prescribed direction at each t_a. Choose rational linear coordinates λ₁,λ₂ on the coefficient space with λ₁ nonzero at every assigned direction and λ₂/λ₁ taking at least two different values on the assigned set. Modify λ₁(V) by adding F, and modify λ₂(V) by a generic scalar times F, so the first two polynomials are coprime while retaining all assigned values. Leave the other coordinates polynomial of degree at most s. Now add S F(T)c for a nonzero vector c in ker λ₁∩ker λ₂. The resulting P stays primitive; λ₂(P)/λ₁(P) is nonconstant in T and a third linear-coordinate ratio varies in S with nonzero derivative, giving generic rank at least two. At T=t_a the vector still has the prescribed direction, so every short bank creates at least one factor T−t_a. Total degree is at most s+1. This proves the lower exponent, even for numerator-only input, without any dependence on the height of the coefficient chart.

Vandermonde packing of the good basis gives the same upper exponent at effective rank r=N−2t−h≥2 for N whole reports with t errors and h flagged erasures, using the (t+1)-st smallest signed valuation. The geometry-of-numbers choice is input-selected; the lower bound above is already for no faults.

The [older conductor calculation](https://github.com/eliottcassidy2000/math/blob/07695d3952a73da55f0e5edf5e986174a229f634/01-canon/theorems/THM-4772-twisted-root-algebras-over-normal-bases-square-root-ideals-mixed-reduced-roots-port-classes-and-the-conductor-valuation-matrix.md) supplies the archive analogy: control the height-one carriers and do not demand that the remaining quotient be free of all higher-codimension defects.

## Exact multiplicity audit

The following checks 216 finite instances of the local 2e−1 charge. The theorem is the divisibility argument above.

```js
function mul(a,b){const c=Array(a.length+b.length-1).fill(0n);a.forEach((x,i)=>b.forEach((y,j)=>c[i+j]+=x*y));return c;}
function pow(a,k){let v=[1n];for(let i=0;i<k;i++)v=mul(v,a);return v;}
function D(a){return a.slice(1).map((c,i)=>c*BigInt(i+1));}
function divideLinear(a,t){if(a.length<2)return [[],a[0]??0n];const b=a.slice(1);for(let j=b.length-2;j>=0;j--)b[j]+=t*b[j+1];return [b,a[0]+t*b[0]];}
function ord(a,t){let e=0;for(;;){const [b,l]=divideLinear(a,t);if(l!==0n)return e;a=b;e++;}}
let checks=0;
for(let s=1;s<=8;s++){
 const marks=Array.from({length:s},(_,j)=>BigInt(j+1));const F=marks.reduce((p,t)=>mul(p,[-t,1n]),[1n]);
 for(let e=1;e<=6;e++) {
  const G=pow(F,e), delta=mul(D(G),G);
  for(const t of marks){if(ord(G,t)!==e||ord(delta,t)!==2*e-1)throw Error([s,e,t]);checks++;}
 }
}
console.log(checks);
```
