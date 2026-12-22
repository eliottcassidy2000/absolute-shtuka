# The sharp marked Gram height at seven-input criticality

December 22, 2026. Extension of the team's Project 03 original-embedding critical-degree results, not a recovery of the announced absolute shtuka. Riemann and Parmenides independently close seven-input critical Gram representations using Ko's theorem and a whole-first-leg projection. Here we measure the forced *integer coefficient height* on that leg, not just existence or rank.

## Result

For sorted seven-tuples d with d_1=3 and sum 1/d_i=1, there are 22,593 types. For an integral Gram factorization Q=diag(d)-J=V^t V, column 1 has norm squared 2. By signed row permutation it is (1,1,0,...). Let H be the smallest possible maximum absolute entry in these two marked rows, over all integral factorizations. Then H is exactly (1+min max |w_j|)/2, where the minimum ranges over odd integers w_j, j=2..7, satisfying

    sum w_j/d_j = 0,    sum w_j^2/d_j <= 2.

The maximum H over these 22,593 types is **78**, uniquely at d=(3,5,5,7,9,79,24885). An optimal w=(1,-1,1,-1,-3,155) has square mass 26/15. Every integral Gram factorization of this tuple must have an entry of absolute value at least 78 in the two rows supporting column 1. This is not just a failure of a greedy peel, nor does it assert that all the other rows have height <=78. The smallest possible maximum on the marked two rows is exactly 78. This is a coefficient bound on a line-pull factorization, not an intrinsic lower bound for every possible geometric chart construction.

The histogram below gives max |w|, not H; translate by (m+1)/2.

{"1":18123,"3":2876,"5":18,"7":8,"9":1395,"11":2,"13":2,"15":45,"19":3,"21":100,"25":2,"27":2,"29":3,"31":1,"39":2,"41":3,"43":2,"51":1,"69":1,"111":1,"129":1,"153":1,"155":1}

In particular 18,123 types permit unit magnitude entries on the two marked rows; 4,470 require a genuine correction, despite every tuple being geometrically admissible. The 155 maximum is an independently checked finite statement. No analogous uniform all-arity height result is asserted.

## Proof

The first column has squared Euclidean norm two, so precisely two entries are ±1; absorb signs and reorder rows. Each other column has inner product -1 with the first, thus its two named coordinates are ((w_j-1)/2,(-w_j-1)/2) for an odd w_j. Removing these rows reduces the remaining six-coordinate Gram form to
R=D'-(3/2)J-(1/2)ww^t. Conjugate by D'^(-1/2). Write u=D'^(-1/2)1, v=D'^(-1/2)w. Since ||u||²=2/3, I-(3/2)uu^t is orthogonal projection onto u-perp. Therefore R is PSD iff u·v=0 and ||v||²≤2. Its rank is at most five, because u is in the kernel. Conversely this R has integer entries and a primitive integral radical (split the saturated radical by an integral unimodular basis change). Ko's rank-at-most-five integral sums-of-squares theorem gives an integer Gram of the remainder, returning to the original basis. See [Erdős–Ko, introduction, 1938](https://www.renyi.hu/~p_erdos/1938-04.pdf), which states Ko's rank 3–5 theorem; ranks 1–2 also satisfy the sum-of-squares assertion. Thus the criterion is necessary and sufficient for the marked height. Each projection pair has maximum absolute entry exactly (|w_j|+1)/2.

The reciprocal census is exact: for remaining debt a/b>0 and k denominators, a sorted next denominator x must satisfy x>=previous, x>b/a for k>1, and x<=kb/a by the reciprocal sum. At k=1 the only candidate is b/a, if integral and sorted. Recursing gives each sorted tuple once. The finite w search tests odd cap m in increasing order; overall reversal allows w_2>0. Using P=product d_2..d_7, a_j=P/d_j, the running sum T and cost S are integers. Any remaining completion must obey T² <= (2P-S) sum_remaining a_j (Cauchy–Schwarz). At the last index its value is forced, so rejection is exact. The certificate for the extremum passes the norm test and all smaller caps fail in this exhaustive search. All comparisons in the actual replay use BigInt.

## Three archive routes

* [March S311, tournament H bandwidth vs disjoint-cycle degree](https://github.com/eliottcassidy2000/math/commit/1170add62029abecf4fc33ed54a4d03791f04954): the old exploratory distinction between support degree and Fourier bandwidth is useful here: rank-five admissibility is not a bound on coefficient height. The exact two-row support gives the correct marked statistic instead of an unmarked bound.
* [July THM-747 vertex-runner phase cancellation](https://github.com/eliottcassidy2000/math/commit/5703c33a4dd561dc7b266d8f075d5f6576ef08e4): regrouping 22 signed ends at u=1/6 cancels exactly, not merely in magnitude. Our signed reciprocal debt T must vanish literally, while its quadratic cost remains nonzero. The finite integer denominator register again turns a bound into an exact replay.
* [December tie-free marked wild breaks](https://github.com/eliottcassidy2000/math/commit/5edfbefcd30a34b74f2801ce4086b352956c963b): the nested-prefix Schur test distinguishes full rank from cancellation on selected pairs; here the two named rows are retained across a Schur residual rather than erased by a determinant-only witness.

Peer link: Parmenides's exact one-row rank-drop exclusions and two-row first-leg repair identify why rank drop can require two rows. This extends the repair to a *sharp coefficient charge*; even admissible two-row repairs can need large entries. Riemann's dual-norm formulation is equivalent to the PSD calculation, not a claim about the announced source-selected shtuka.

## Exact executable replay (JavaScript)

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
let hist={},maxExample=null,n=0;
function test(d){
  n++;
  const P=d.slice(1).reduce((p,x)=>p*BigInt(x),1n), a=d.slice(1).map(x=>P/BigInt(x));
  const rem=Array(7).fill(0n); for(let i=5;i>=0;i--)rem[i]=rem[i+1]+a[i];
  function witness(cap){
    function go(i,S,T,w){
      if(S>2n*P||T*T>(2n*P-S)*rem[i])return null;
      if(i===5){
        if(T%a[i]!==0n)return null;
        const z=-T/a[i];
        return z%2n!==0n&&z>=-BigInt(cap)&&z<=BigInt(cap)&&S+a[i]*z*z<=2n*P?[...w,Number(z)]:null;
      }
      for(let j=1;j<=cap;j+=2){
        if(S+a[i]*BigInt(j)**2n>2n*P)break;
        for(let x of(i===0?[j]:[j,-j])){
          const b=BigInt(x),v=go(i+1,S+a[i]*b*b,T+a[i]*b,[...w,x]);
          if(v)return v;
        }
      }
      return null;
    }
    return go(0,0n,0n,[]);
  }
  for(let cap=1;cap<=155;cap+=2){
    let w=witness(cap);
    if(w){hist[cap]=(hist[cap]||0)+1;if(!maxExample||cap>maxExample.cap)maxExample={d,w,cap};return;}
  }
  throw Error('no certificate '+d);
}
function rec(k,a,b,prev,d){
  if(k===1){if(b%a===0n&&b/a>=BigInt(prev))test([...d,Number(b/a)]);return;}
  for(let x=BigInt(prev)>b/a+1n?BigInt(prev):b/a+1n;x<=BigInt(k)*b/a;x++){
    const A=a*x-b,B=b*x,g=gcd(A,B);rec(k-1,A/g,B/g,Number(x),[...d,Number(x)]);
  }
}
rec(6,2n,3n,3,[3]);
if(n!==22593||hist[1]!==18123||maxExample.cap!==155)throw Error('census');
console.log({n,hist,maxExample});
```
