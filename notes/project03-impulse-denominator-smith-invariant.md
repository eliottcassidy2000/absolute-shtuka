# The simple-root impulse denominator is a largest Smith invariant

Take the [intrinsic Project 03 impulse denominator](https://github.com/eliottcassidy2000/absolute-shtuka/blob/328a22af0d99fd1204fa03aad822eb4ba735d4c4/sources/project03-intrinsic-integral-scale-from-subsequence-impulse.md) for monic square-free P with nonzero constant term. Use the étale rational algebra E=Q[X]/(P), the order A=Z[X]/(P), and its normalization B (the product of the factor rings of integers). Let A* be the trace dual of A.

**The exact uniform rational integer C is the exponent of A*/B.** Equivalently it is the largest Smith invariant of the integral pairing matrix T whose (i,j) entry is Tr(a_i b_j), with a_i an integral basis of A and b_j one of B. The discriminant controls the product of the invariant factors only, and does not determine this largest one.

To prove the equality, the étale algebra trace of h(X)/P'(X) equals the coefficient of X^(n−1) in the remainder of h modulo P, by Lagrange interpolation at the n distinct roots. In the power basis this pairing, after reversing one axis, is triangular with integral entries and unit diagonal. Consequently A*=A/P'(X). The simple-root impulse coefficient is 1/P'(b) in each field; integrality in the common splitting field is equivalent to integrality in its root field. Thus C clears the impulse exactly when C/P'(X) lies in B, or equivalently C A*⊆B. The trace pairing with A identifies A* with Z^n and sends B to T Z^n. This proves the asserted Smith formula and also gives the dual condition C B*⊆A.

Moreover
```
|A*/B| = |disc(P)|/[B:A] = sqrt(|disc(P)| · |disc(B)|).
```
The first equality follows from the index of A in A*, and the second is the discriminant-index formula. A separate bound can be much sharper for its exponent. For a rational prime p, choose any p-adic embedding of the roots and normalize v(p)=1. The sum of all pairwise difference valuations is v_p(disc(P))/2; each derivative only sums the pairs incident to one selected root. All these valuations are nonnegative. Therefore
```
v_p(C) ≤ ceil(v_p(disc(P))/2),   C² divides |disc(P)| · rad(|disc(P)|).
```
The exponent cannot be sharpened using v_p(disc(P)) alone: split quadratic roots separated by p^k attain it at even valuations. At odd valuations use X²−p^(2k+1); at p=2 this realizes every possible odd discriminant valuation starting at 3.

## A marked four-root counterexample and a nonmaximal order

The all-integral root lists (1,2,3,10) and (1,2,4,8) both have Vandermonde determinant magnitude 1008, and both normalize to Z⁴. They have the same polynomial discriminant 1008² and the same normalization discriminant 1. Their Smith lists nevertheless differ: (1,1,2,504) versus (1,1,6,168). Thus the exact denominator differs by a factor of three after the discriminant has been held exactly fixed.

For P=X²−12, take bases (1,2sqrt(3)) for A and (1,sqrt(3)) for B. The correct pairing is diag(2,12), giving C=12. The trace matrix on A alone is diag(2,24), giving a strictly excessive answer. The normalization is not an optional change of basis.

These results specialize to the simple-root branch. A repeated root needs ordinary-coefficient conversion from the jet lattice as in the impulse note, and the normalization of the reduced algebra by itself cannot account for factorials. This is a denominator computation, not a replacement of the original height budget or a Lean build.

## Replay: determinantal divisors of the two marked root arrays

~~~js
const g=(a,b)=>b===0n?(a<0n?-a:a):g(b,a%b);
const det=A=>A.length===0?1n:A[0].reduce((s,a,j)=>s+(j%2?-a:a)*det(A.slice(1).map(r=>r.filter((_,i)=>i!==j))),0n);
const choose=(n,k)=>{const a=[];function f(i,p){if(p.length===k){a.push(p);return;}for(let j=i;j<n;j++)f(j+1,p.concat(j));}f(0,[]);return a;};
const out=[];
for(const roots of [[1,2,3,10],[1,2,4,8]]){
 const A=roots.map(x=>roots.map((_,j)=>BigInt(x)**BigInt(j))), G=[1n];
 for(let k=1;k<=4;k++){let u=0n;for(const I of choose(4,k))for(const J of choose(4,k))u=g(u,det(I.map(i=>J.map(j=>A[i][j]))));G.push(u);}
 out.push([roots,G[4].toString(),G.slice(1).map((x,i)=>String(x/G[i]))]);
}
if(JSON.stringify(out)!==JSON.stringify([[[1,2,3,10],"1008",["1","1","2","504"]],[[1,2,4,8],"1008",["1","1","6","168"]]]))throw Error(JSON.stringify(out));
console.log(out);
~~~
