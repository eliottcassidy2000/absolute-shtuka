# No diagonal restriction at three for unit arcs in signed chain tournaments

In the [previous unit-arc note](https://github.com/eliottcassidy2000/absolute-shtuka/blob/66f16f3511e3406e95c69b44d2085299fef98664/research/signed-tournament-unit-arcs-all-odd-primes-crt.md), p>=5 works for arbitrary diagonals: if unequal modulo p, place differing residues at the ends and use the two-weight penultimate trade. This preliminary fact alone would not permit changing vertex orders independently at different primes. Here is a uniform fixed-order expansion: the last four rails work for **arbitrary ordered diagonal residues over F_3**, without any reordering.

For n=6 over F_3 use the exact table below. Its 243 rows are all ordered diagonals after common shift, and all 81 targets appear in every row. For n>=7 retain the lengths n-3 through n, totaling ten unknown weights. No two intervals from these four rails are disjoint, since 2(n-3)>n. Thus the last four coefficients are an affine linear map in the ten unit variables. Each weight multiplies minus the product of the characteristic polynomials of the short prefix and suffix left outside its interval. Their total length is at most three, so the map depends only on the first three and last three diagonal marks and the first/last triangle weights. The endpoint triple case uses its triangle weight in its constant. All earlier rails can be chosen with units to match the prescribed earlier coefficients; the last four rails only affect their own coefficient block. In particular both triangle weights are already nonzero by construction when n>=7.

### Surjectivity of the carrier

In F_3 the complete 972-case table (243 translated endpoint diagonal sextuples, four unit triangle pairs) has all 81 outputs per case, computed by accumulating sets of linear contributions. Translation is a coordinate change on the four-dimensional target: if every diagonal changes by d, all four low-degree residual polynomials undergo Y->Y-d. The same shift explains the n=6 reduction.

For p>=5 with identical first and last diagonal, examine the rail of length n-1 (two intervals); fix its sum. Its weighted difference is zero in the constant, so it buys no room. If any two positions among the three length-(n-2) intervals have *different sum of unused diagonals*, instead use their sum-preserving trade. The resulting degree-one coefficient changes; this can be compensated freely by the penultimate rail's total, but it need not ensure its two weights are units if p=3. Rather than infer unrestricted fixed-order surjectivity for p>=5 from this observation, we only assert it as proven here when the endpoints differ or all diagonals agree, as in the prior note. Consequently, simultaneous unrestricted fixed-order lifting is proved at 3 together with any other primes meeting those order conditions; it does not claim a general reordering compatible simultaneously across all primes.

### Exact lifting

The leading coefficient of each interval variable at its own rail is -1. After any prescribed finite-field lifts are matched in the same fixed order, use CRT to set residue representatives and restore the integer coefficients successively via one pivot per rail. Adjustments are multiples of the combined modulus, so no unit label changes. Endpoint transfer is the original delayed impulse, not only a characteristic-polynomial match.

### Archive mechanisms
- [Moser unit spines](https://github.com/eliottcassidy2000/math/blob/62d9bc39817e22d0befd50cec5f8fd56efd3611b/07-reflections/unit-distance-moser-unit-spine-gauge-separation-s626.md): a fixed unit path needs its ordering kept through all residue tests.
- [S66 miss-count partition function](https://github.com/eliottcassidy2000/math/blob/62d9bc39817e22d0befd50cec5f8fd56efd3611b/07-reflections/the-miss-count-partition-function-and-its-zeros.md): enumerate actual surviving complementary pieces rather than use only their number; the two triple ends are the only nonlinear short carriers.
- [June determinant lens](https://github.com/eliottcassidy2000/math/blob/62d9bc39817e22d0befd50cec5f8fd56efd3611b/07-reflections/the-determinant-lens-sgn-vs-chi-and-the-three-geometries.md): the coefficient tests and oriented support are separate invariants; the fixed-order residue condition keeps that distinction.

### Complete reproducible F_3 tables
~~~js

const mod=x=>(x%3+3)%3;
function mul(a,b){let c=Array(a.length+b.length-1).fill(0);a.forEach((x,i)=>b.forEach((y,j)=>c[i+j]+=x*y));return c.map(mod)}
function addIndex(a,b){let j=0;for(let i=0;i<4;i++)j+=mod(Math.floor(a/3**i)+Math.floor(b/3**i))*3**i;return j}
function longRails(d,u,v){
 function side(ds,w){let t=[[1]];for(const a of ds)t.push(mul(t.at(-1),[-a,1]));t[3][0]=mod(t[3][0]-w);return t}
 const a=side(d.slice(0,3),u),b=side(d.slice(3),v);let C=[0];
 for(let c=0;c<=3;c++)for(let j=0;j<=c;j++){
  const z=mul(a[j],b[c-j]).reduce((x,c,i)=>x+c*3**i,0),w=addIndex(z,z);
  C=[...new Set(C.flatMap(x=>[addIndex(x,z),addIndex(x,w)]))];
 }return C.length;
}
function six(d){
 let C=new Set();
 for(let mask=0;mask<1024;mask++){
  let j=0,W=Array.from({length:7},(_,l)=>Array.from({length:l<3?0:7-l},()=>1+((mask>>j++)&1)));
  const P=[[1]];
  for(let k=1;k<=6;k++){let a=mul(P[k-1],[-d[k-1],1]);
   for(let i=0;i<=k-3;i++)for(let r=0;r<=i;r++)a[r]-=P[i][r]*W[k-i][i];
   P.push(a.map(mod));
  }C.add(P[6].slice(0,4).join(""));
 }return C.size;
}
let a=0,b=0;
for(let k=0;k<243;k++){
 const d=[0];for(let i=0;i<5;i++)d.push(Math.floor(k/3**i)%3);
 if(six(d)!==81)throw Error("six: "+d);a++;
 for(let x=1;x<=2;x++)for(let y=1;y<=2;y++){
  if(longRails(d,x,y)!==81)throw Error("tail: "+[d,x,y]);b++;
 }
}console.log({six:a,longRails:b});

~~~
