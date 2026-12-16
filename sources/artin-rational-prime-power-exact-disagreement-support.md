# Rational prime-power Frobenius: exact disagreement supports

Let the order divide p^J and keep the rank read. For an arbitrary nonempty subset E of {0,...,J-1}, prescribe that the two rational trace words differ **exactly** at p^j for j in E. Let b=max E. The first possible common rank is phi(p^(b+1)), or phi(p^(b+1))+phi(p^J) if both operators must have exact order p^J. Consequently exactly s disagreeing reports first occur at phi(p^s), or phi(p^s)+phi(p^J) with the order promise. At order 8 the first ranks by number of exact disagreements are 1,2,4, or 5,6,8 with exact order. These are exact supports, not “at most s” erasures.

## Lower bound

Write A_j for the signed trace difference, with A_-1=0. By the [integer cycle basis](https://github.com/eliottcassidy2000/absolute-shtuka/blob/47795063c976c53fce61e46df5ab733ea1b75fc6/sources/artin-one-missing-trace-rational-and-exact-order-thresholds.md) the signed cycle masses are A_j-A_(j-1). Since b is the last discrepant index, the largest nonzero cycle difference is -A_b/p^(b+1) at length p^(b+1); it is a nonzero integer. In the rational basis it is also the coefficient of V_(p^(b+1)), because no larger cycle differs. Thus one sign alone needs rank at least phi(p^(b+1)). If both full orders are required, one common V_(p^J) is necessary whether the signed top coefficient is zero or not: after taking positive/negative parts at least one side lacks that block. This adds phi(p^J).

## A positive recursive spectrum realizes every support

For each n construct W_n of rank p^n with a prescribed zero pattern at reads 1,p,...,p^(n-1), and positive values at other reads below p^n. Start with W_0=V_1. Given W_(n-1) with the earlier pattern, if the new read p^(n-1) should be nonzero take p copies of W_(n-1). If the new read should be zero take W_(n-1)+V_(p^n). The added block contributes zero below p^(n-1) and -p^(n-1) on that read, canceling exactly the previous spectrum's rank. Earlier marks are preserved in both cases. The rank is p^n.

Compare V_(p^(b+1)) with (p-1) copies of W_b, taking the zeros of W_b to be exactly the earlier indices outside E. Below b the first spectrum has zero trace, at b it has -p^b versus a positive rank, and above b the two ranks coincide. This proves attainment. One common V_(p^J) makes both orders exact; further trivial padding gives all higher ranks.

For [erased chains](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d89de2c39f4f663a202c66b090b0ee7ca73a10ee/sources/artin-rational-prime-chain-erasure-exact-rank.md) the first possible nonzero slot controls the optimum. Requiring *every named slot* to disagree switches the price to the final slot, while the positive recursion installs any lower pattern without an additional rank penalty. This is a local rational trace theorem, not an unrestricted complex or global Artin statement.

## Exact replay
```js

for(const p of [2,3,5,7])for(let J=1;J<=9;J++)for(let E=1;E<(1<<J);E++){
 const B=31-Math.clz32(E);
 let W=[1];
 for(let n=1;n<=B;n++){
   if(E>>(n-1)&1) W=W.map(x=>p*x).concat(0);
   else W=W.concat(1);
 }
 const tr=(k,j)=>k<=j?(k===0?1:(p-1)*p**(k-1)):k===j+1?-(p**j):0;
 const rank=(p-1)*W.reduce((s,v,k)=>s+v*tr(k,J),0);
 if(rank!==(p-1)*p**B)throw Error("rank");
 for(let j=0;j<=J;j++){
   const diff=tr(B+1,j)-(p-1)*W.reduce((s,v,k)=>s+v*tr(k,j),0);
   if(Number(diff!==0)!==(E>>j&1))throw Error([p,J,E,j]);
 }
}

```
