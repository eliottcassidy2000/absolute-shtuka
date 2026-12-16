# Project 04: five binary traces need degree at least 81; degree 127 works

A primitive polynomial vector over F₂, with five coefficients and **denominator 1**, can force five input-selected traces. The least maximum coordinate degree is between **81 and 127**. This extends the projective incidence argument for the [binary four-trace threshold](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fcaead298ecde3d87a7be3d9ec096b0b245fd5b7/sources/project04-binary-four-trace-numerator-excludes-degree-30.md). The upper example is explicit; the interval is not an exact threshold.

## Higher jets add charges even with no prescribed multiplicities

In coefficient dimension d, write n=2^d−1. Each of the n probe hyperplanes must have a distinct irreducible marked factor. For such a factor f of degree k, its hyperplane consists of vectors divisible by f. Restrict reduction mod f^j to that hyperplane: its image lies in (f)/(f^j), of binary dimension (j−1)k. Therefore at least 2^max(0,d−1−(j−1)k)−1 nonzero trace polynomials are divisible by f^j. This counts unavoidable extra multiplicities, not additional required factors.

The degree charge of f, summed over all nonzero trace polynomials, is at least
```
J_d(k) = k * sum_{i>=0, d-1-i*k>0} (2^(d-1-i*k)-1).
```
The total degree available is at most nD−(n−d). Indeed a basis with increasing degrees has its jth basis element of degree at most D−(d−j) for j=1,...,d; exactly 2^(j−1) traces have that highest basis index. For dimensions in the replay, the score J_d(k) is nondecreasing in k (check k≤d; beyond that it is linear), so choose the cheapest n distinct factor degrees for a universal lower bound.

At d=5 the 31 cheapest degrees sum to 162. First-order incidence alone counts 2430, but the two linear factors have 11 extra charges each, the quadratic has six, and the two cubics have three apiece. The corrected total is 2464, which with the degree-flag loss 26 gives D≥ceil(2490/31)=81 instead of 80. The same aggregate bound gives 204, 488, and 1142 in dimensions six, seven, and eight. The aggregate bounds need not be attainable.

## A degree-127 witness

Use the low-bit-first binary masks in the verifier below. They realize every nonzero projective direction at its own named irreducible, have coordinate gcd 1, and have maximum degree 127. This comes from canceling high coefficients of the product-over-one-factor interpolation basis. The verification uses no heuristic search assumption.

```js
const deg=x=>x.toString(2).length-1;
function rem(a,b){while(a&&deg(a)>=deg(b))a^=b<<BigInt(deg(a)-deg(b));return a}
function gcd(a,b){while(b)[a,b]=[b,rem(a,b)];return a}

const F=[2,3,7,11,13,19,25,31,37,41,47,55,59,61,67,73,87,91,97,103,109,115,117,131,137,143,145,157,167,171,185].map(BigInt), normals=[7,28,5,18,21,12,30,27,9,4,25,16,14,2,1,20,22,13,31,23,15,6,29,17,19,11,10,8,3,26,24], V=["33574384540242804767839474515036902395","238733098607856208246022145934706535899","134156174894940646788800472716133135859","109101827653967624821802918760951609764","236388416406478144621583506606176717806"].map(BigInt);
if(V.reduce(gcd)!==1n||Math.max(...V.map(deg))!==127||new Set(normals).size!==31||new Set(F).size!==31)throw Error("witness");
for(let i=0;i<F.length;i++){
 const f=F[i],m=normals[i],a=V.map(v=>rem(v,f)),s=a.find(Boolean);
 if(!s||a.some((x,j)=>x!==((m>>j&1)?s:0n)))throw Error("residues");
 for(let h=2n;2*deg(h)<=deg(f);h++)if(!rem(f,h))throw Error("reducible");
}
function floor(d){
 const n=2**d-1, I=[0], W=[];
 for(let k=1;W.length<n;k++){
  I[k]=(2**k-I.reduce((y,e,j)=>j&&k%j===0?y+j*e:y,0))/k;
  W.push(...Array(I[k]).fill(k));
 }
 W.length=n;
 function cost(k){let s=0;for(let h=d-1;h>0;h-=k)s+=k*(2**h-1);return s;}
 for(let k=2;k<=d;k++)if(cost(k)<cost(k-1))throw Error("cost ordering");
 return Math.ceil((W.reduce((s,k)=>s+cost(k),0)+n-d)/n);
}
if(String([2,3,4,5,6,7,8].map(floor))!=="2,9,29,81,204,488,1142")throw Error("floors");

```

## Stronger lower bound

Ramanujan's independent [two-slice Walsh argument](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6ecc1df7d632a789a00909ac6332c4e6868807ba/sources/project04-binary-five-trace-numerator-degree-82-to-127.md) excludes degree 81, raising the combined bracket to **82–127**. The 81 here is the lower bound from the reusable higher-jet count alone; the two proofs are separate. The degree-127 tuples in the two notes are independent witnesses.
