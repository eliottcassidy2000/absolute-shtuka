# At the Ridout midpoint the worst prime escapes to infinity

This complements the [exact depth-three prime-2 switch](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3773c1e96d75077ee2624a3193dc6b2184e459bd/sources/effective-ridout-depth-three-exact-prime-two-switch.md) at the bottom of its range, e=2ν. At this degree **no prime minimizes** A_p/R_p. The ratios decrease strictly with the integer base p≥2 at depth three; their common infimum over primes is 2, and the strict test dR_p<A_p admits d=2. The unattained infimum and its exact all-prime gate, but not the monotonicity assertion, hold at every depth r≥2. This is local combinatorial counting, not the missing specialization comparison or a construction of an absolute shtuka.

## Midpoint involution, all depths

Use two identical slots with weights 1,p,…,p^(r−1) and total 2M for M=νp^(r−1), ν≥1. Let H(t) count one-slot assignments of weight t. Swapping the two slots exchanges the strict half t<M with t>M, so
```
A_p = 2R_p + H(M)^2.
```
In particular every finite prime has ratio strictly above 2. For fixed ν,r, put a=(r−1)(r−2)/2. Choosing exponents of p,…,p^(r−1) independently, then forcing the weight-one exponent, shows H(t)=O(p^a) for t≤2M. For t∈[M/2,2M], choose the exponent at p^j at most floor(t/(r p^j)) for each j≥1. The weight sum is <t; each interval contributes at least t/(r p^j), or one if that is smaller. Thus H(t) is bounded below by a positive constant times p^a there. Summing H(t)H(2M−t) over integer M/2≤t<M gives R_p=Θ(p^(r−1+2a)) as p→∞; the upper bound follows from the same count ranges. Therefore A_p/R_p−2=Θ(p^(-(r−1))). This proves the limiting gate d≤2, including equality, without singling out a prime.

## Strict monotonicity at depth three

Let U(p,ν)=4A_p and V(p,ν)=4R_p, from the three carry cases in the switch proof. The summed polynomial has degree at most 4 in p and at most 5 in ν: the row expression has total degree at most 4 in q,e, and sum over q raises degree by at most one. Consequently
```
U(2+i,1+k)V(3+i+j,1+k) − U(3+i+j,1+k)V(2+i,1+k)
```
has respective degrees at most 8,4,10 in i,j,k. The replay computes the complete Newton expansion in binom(i,a) binom(j,b) binom(k,c). Of the 495 coefficients, 240 are positive, 255 are zero, and the constant is 18512. All basis functions are nonnegative on nonnegative integers. This proves strict decline between any two distinct integer bases ≥2, uniformly in ν. The finite grid certifies polynomial coefficients, not a bound on ν or the primes tested.

## Exact replay (JavaScript)

```js
function C(p,e,v){p=BigInt(p);let A=0n,R=0n;const sum=(a,b,l,h)=>{let count=h-l+1n,s1=(h*(h+1n)-(l-1n)*l)/2n,s2=(h*(h+1n)*(2n*h+1n)-(l-1n)*l*(2n*l-1n))/6n;return count*a*b+2n*(b-a)*s1-4n*s2};for(let Q=0;Q<=e;Q++){let q=BigInt(Q),n=BigInt(e)-q;let c=(q+1n)*(n+1n)*(2n+q*p)*(2n+n*p);c+=(q+1n)*n*(sum(2n+q*p,2n+(n+1n)*p,1n,p-1n)+(p-1n)*sum(2n+q*p,(n+1n)*p,0n,p-1n));A+=c;if(Q<v)R+=c;}return [A,R];}
const choose=(n,k)=>{let a=1n;for(let i=1;i<=k;i++)a=a*BigInt(n+1-i)/BigInt(i);return a;};
const raw=Array.from({length:9},(_,p)=>Array.from({length:5},(_,w)=>Array.from({length:11},(_,v)=>{
 const [a,b]=C(p+2,2*(v+1),v+1),[c,d]=C(p+w+3,2*(v+1),v+1);
 return a*d-c*b;
})));
let positive=0,zero=0;
for(let i=0;i<=8;i++)for(let j=0;j<=4;j++)for(let k=0;k<=10;k++){
 let x=0n;
 for(let p=0;p<=i;p++)for(let w=0;w<=j;w++)for(let v=0;v<=k;v++)
  x+=((i+j+k-p-w-v)%2?-1n:1n)*choose(i,p)*choose(j,w)*choose(k,v)*raw[p][w][v];
 if(x<0n)throw Error('negative coefficient');
 if(x)positive++;else zero++;
}
if(positive!==240||zero!==255||raw[0][0][0]!==18512n)throw Error('certificate mismatch');
```
