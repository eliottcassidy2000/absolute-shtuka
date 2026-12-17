# Effective Ridout: the sharp depth-three, cutoff-one dimension gate

Use [the exact carry interpretation of M35427 and M87136](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4d630b32809558e6122b3da5d2b30bc91238ad99/sources/effective-ridout-witt-carry-exact-dimension-gate.md). Let the integer weights in each slot be (1,p,p²), let total weight be e·p², and let R count assignments with first-slot weight strictly below p². Let A count unrestricted assignments at that total weight. The exact all-prime condition at the dimension step is dR<A for every prime p. Unlike depth two, the worst prime generally is **not** infinity, and it is not always 2.

Write
```
a_e(p) = 180 + 90e p + 5e(3e+7)p² + 15e(e+1)p³ + e(3e²+6e+1)p⁴
r_e(p) =  12 +  6e p +       10e p² +  3e(e+1)p³ + e(3e−1)p⁴.
A/R = (e+1)(e+2) a_e(p)/(30 r_e(p)).
```
At e=1,2 the infima are the unattained limits 1 and 2. For e=3,4,5,6,7 the minimizing primes are respectively 7,5,3,3,2. For every e≥8 the minimizing prime is 2. The exact largest allowable integer d for e=1,…,8 is thus
```
1, 2, 3, 6, 9, 14, 20, 27.
```
For e≥8 in general evaluate the displayed ratio at 2, take its ceiling, and subtract 1 because the limiting prime is attained. At degree five the large-p limiting ratio is 10.6 but the true minimum is 1026/103<10: the limit would admit one too many forms.

## Count

Write a slot weight as t=p²q+pr+s, 0≤r,s<p. Its multiplicity is (q+1)(pq/2+r+1): after fixing the exponent of weight p², the exponent of weight p ranges from zero to the remaining quotient and the weight-one exponent is forced. For t=q p², the companion has quotient y=e−q and zero remainder. Otherwise y=e−q−1. For each such q,y let a=pq/2+1,b=py/2+1. Divide the product of the two slot counts by (q+1)(y+1). The nonzero remainder contributes
```
sum_{r=1}^{p−1} (a+r)(b+p−r)
  + (p−1) sum_{r=0}^{p−1} (a+r)(b+p−1−r).
```
Twelve times this expression is
```
(3qy+3q+3y+2)p⁴ + (3q+3y+6)p³
  + (10−3qy)p² − 6(q+y+1)p − 12.
```
Sum with the factor (q+1)(y+1); for A include all q, and for R include just q=0. Vandermonde gives the two displayed polynomials, with 12R=r_e and 12A=(e+1)(e+2)a_e/30.

## Minimization

Let D=a'_e r_e−a_e r'_e. The following coefficient signs list its coefficients in increasing powers of p−2, stopping at degree six:
```
e=1   -----00
e=2   ------0
e=3   -----++
e=4   ----+++
e=5   ---++++
e=6   --+++++
e=7   -++++++
```
For e≥8 all coefficients of D in (p−2,e−8) are positive. This is a direct finite coefficient check of the two stated polynomials and gives monotonicity for every e≥8 without bounding p. The decreasing cases e=1,2 are strict, so their limiting integers pass the strict dimension gate. In the other five small cases Descartes' rule gives one real minimum on p≥2. Exact derivative evaluations place it between consecutive primes (7,11), (3,5), (3,5), (2,3), (2,3), respectively. Cross multiplication at those pairs gives the stated minimizing primes.

## Replay

```js
const A=[[180],[0,90],[0,35,15],[0,15,15],[0,1,6,3]];
const R=[[12],[0,6],[0,10],[0,3,3],[0,-1,3]];
function choose(n,k){let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return a;}
function val(x,t){return x.reduceRight((s,v)=>s*t+v,0);}
function shift(x,b){return x.map((_,k)=>x.slice(k).reduce((s,z,i)=>s+z*choose(i+k,k)*b**i,0));}
const d=Array.from({length:7},()=>Array(6).fill(0));
for(let i=0;i<5;i++)for(let j=0;j<5;j++)if(i!==j)
 for(let a=0;a<A[i].length;a++)for(let b=0;b<R[j].length;b++)
   d[i+j-1][a+b]+=(i-j)*A[i][a]*R[j][b];
const M=d.map((_,i)=>Array.from({length:6},(_,j)=>shift(d.map(x=>x[j]),2)[i]));
const signs=["-----00","------0","-----++","----+++","---++++","--+++++","-++++++"];
for(let e=1;e<=7;e++)
 if(M.map(x=>val(x,e)).map(x=>x>0?"+":x<0?"-":"0").join("")!==signs[e-1])throw Error("signs");
if(M.some(x=>shift(x,8).some(z=>z<=0)))throw Error("positive orthant");
const pair=[[7,11],[3,5],[3,5],[2,3],[2,3]], expected=[7,5,3,3,2];
for(let e=3;e<=7;e++){
 const [p,q]=pair[e-3], D=d.map(x=>val(x,e));
 if(!(val(D,p)<0&&val(D,q)>0))throw Error("root interval");
 const a=A.map(x=>val(x,e)),r=R.map(x=>val(x,e));
 const winner=val(a,p)*val(r,q)<val(a,q)*val(r,p)?p:q;
 if(winner!==expected[e-3])throw Error("minimizer");
}
for(const p of [2,3,5,7,11])for(let e=1;e<=16;e++){
 const N=e*p*p,count=t=>{let s=0;for(let j=0;j*p*p<=t;j++)s+=1+Math.floor((t-j*p*p)/p);return s;};
 let all=0, restricted=0;
 for(let t=0;t<=N;t++){const k=count(t)*count(N-t);all+=k;if(t<p*p)restricted+=k;}
 if(12*restricted!==val(R.map(x=>val(x,e)),p)||
    360*all!==(e+1)*(e+2)*val(A.map(x=>val(x,e)),p))throw Error([p,e]);
}
```

This is an exact dimension count in the auxiliary-form construction. It does not establish the other hypotheses of effective Ridout or construct a global Frobenius-compatible shtuka.
