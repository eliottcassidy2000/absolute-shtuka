# Exact binary four-trace numerator threshold: degree 31

A primitive polynomial vector over \(\mathbf F_2\) can force all four traces with **degree 31**, and not with degree 30. This settles the local affine, denominator-one threshold. The lower bound is the [CRT exclusion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fcaead298ecde3d87a7be3d9ec096b0b245fd5b7/sources/project04-binary-four-trace-numerator-excludes-degree-30.md), independently reproduced by the [Frobenius double-dual census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1b8611b6a65d35796e1e7ad1b645ccb96fc71592/sources/project04-binary-degree-thirty-four-trace-frobenius-dual-reduction.md). This is not a proof of a global shtuka theorem.

## The affine witness

Write binary polynomial coefficients as decimal bit masks. Take
\[
P=(3648630518,\ 2507504758,\ 536571209,\ 1380724471).
\]
Its coordinate degrees are \((31,31,28,30)\) and its gcd is 1. In increasing order of nonzero binary target masks \(1,\ldots,15\), the following irreducible polynomials carry the marked direction:
```
55, 117, 13, 115, 31, 19, 7, 87, 25, 11, 3, 2, 47, 59, 41
```
All fifteen factors are **finite**, distinct, and have a nonzero scalar residue on exactly the active bits of their direction. Hence any three binary trace rows have a common kernel line with a named finite factor. All three contractions vanish there, falsely reporting a common divisor of a primitive vector. This checks every possible three-row bank, not only a selected menu.

A second, independently obtained primitive degree-31 witness has masks
```
3050074247, 2890925101, 1599465234, 4073983274
```
with the corresponding irreducible factor masks
```
61, 117, 2, 115, 59, 19, 31, 67, 7, 3, 11, 13, 25, 47, 37
```

## How a low-dimensional orbit syndrome finds it

The [logarithmic tangent reconstruction and Walsh bounds](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d11de6a71ada700379f817a36b14d788752f7a92/sources/project04-binary-first-rungs-projection-tangent-collapse.md) make support degree 61 a candidate at the first affine rung. Allow infinity to be an active pole and choose fifteen finite irreducibles; their total degree is 60. For the first witness take the ordered finite support
```
2,3,7,11,13,19,25,31,41,47,55,59,117,115,87
```
and the common square factor \(G^2\) with \(G\) of mask 25213 (degree 14). The syndrome column of \(f\) is the binary coefficient vector of \(f'/f\bmod G^2\); \(G\) is coprime to the support. Its kernel has basis masks \(2006,6462,11173,19275\) on those fifteen places. For each basis element, sum its selected logarithmic terms \(f'/f\). Clear the common product of the fifteen factors and remove the common gcd. The resulting four polynomials are exactly the displayed witness. The raw numerator has maximum degree 59 and the canceled square has degree 28. What must be small is this one orbit syndrome kernel, not the space of unrestricted degree-31 coordinate tuples.

The second witness uses finite support \(2,3,7,11,13,19,25,31,37,47,59,61,117,115,67\), common square root 25881, and basis \(3533,5035,10224,17246\). No assertion is made that these are the only witnesses of degree 31. The projective bracket also improves to **29–31**, using the [projective degree-28 exclusion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d427127c9ff769c3415de9aa1a3738caa8e2b713/sources/project04-binary-projective-degree-28-excluded-log-code.md).

## Standalone verifier


```js

const cases=[
 [[3648630518n,2507504758n,536571209n,1380724471n],
  [55,117,13,115,31,19,7,87,25,11,3,2,47,59,41]],
 [[3050074247n,2890925101n,1599465234n,4073983274n],
  [61,117,2,115,59,19,31,67,7,3,11,13,25,47,37]]
];
const deg=x=>x===0n?-1:x.toString(2).length-1;
function rem(a,b){for(let j;(j=deg(a)-deg(b))>=0;)a^=b<<BigInt(j);return a;}
function gcd(a,b){while(b)[a,b]=[b,rem(a,b)];return a;}
for(const [P,A] of cases){
 if(P.reduce(gcd)!==1n||Math.max(...P.map(deg))!==31||new Set(A).size!==15)throw Error("input");
 for(let i=0;i<15;i++){
  const f=BigInt(A[i]),x=i+1;
  for(let a=2n;2*deg(a)<=deg(f);a++)if(rem(f,a)===0n)throw Error("reducible");
  const R=P.map(p=>rem(p,f)),v=R.find(r=>r!==0n);
  if(!v||R.some((r,j)=>r!==((x>>j&1)?v:0n)))throw Error("mark");
 }
}
console.log("both primitive degree-31 witnesses realize all fifteen finite directions");

```
