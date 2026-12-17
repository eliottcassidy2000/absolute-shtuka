# Depth-three Witt count: the half-step center and two-prime bracket

Let v be the strict first-slot cutoff, e=2v+s with fixed positive integer s, and F_v(p)=A_p/R_p in the [depth-three count](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3773c1e96d75077ee2624a3193dc6b2184e459bd/sources/effective-ridout-depth-three-exact-prime-two-switch.md). The [moving-prime theorem](https://github.com/eliottcassidy2000/math/blob/2e3f0fc020ca9a24b4e7dbf01b1d07c383b52267/research/littlewood-witt-depth-three-moving-worst-prime-at-lower-cutoff.md) locates every minimizing prime at p/v→4/s. Here is a finer rule, at fixed s as v→∞:

* There is a real local minimizer at **`p* = (4v+2)/s + O_s(1/v)`**, unique in a fixed relative neighborhood of 4v/s. Every minimizing prime is one of the two primes bracketing p*. If p* is prime it is the unique minimum over primes.
* The approximate comparison of the bracketing primes P<Q uses their **harmonic mean**, not their arithmetic midpoint. If the harmonic mean lies above (4v+2)/s by more than a suitable C_s/v, the smaller prime P wins; if below by more than C_s/v, the larger Q wins. Inside the band compare exact rational counts.
* At (v,s)=(25,4), the center estimate is 25.5, yet the unique worst prime is 29, not the closer prime 23. This is an exact all-prime comparison for that record, not a counterexample to the asymptotic rule outside its error band.

For s=1 there is also a [nonasymptotic interval compiler](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d4ddb68e5c888924a1db82309d8981506123eacb/sources/effective-ridout-first-rung-exact-two-prime-compiler.md) valid for v≥5. The argument here concerns every fixed s and the reciprocal-prime comparison.

## Two further coefficients

Scale both count polynomials by 69120 and denote the coefficients of the scaled A,R by a_j,b_j. Define D_j=a_j b_4−a_4 b_j. The carry-count interpolation below gives
```
D_2 = 159252480 v^9 + (716636160+637009920 s) v^8 + O_s(v^7)
D_3 = −79626240 s v^8 − 318504960 s(s+1) v^7 + O_s(v^6)
D_1 = O_s(v^8),   D_0 = O_s(v^7)
b_4 ∼ 9216 v^5,   b_j = O_s(v^4) for j<4.
```
This is exact polynomial extraction. The three remainder cases give summands of degree at most four in (q,e) at fixed p. Summing over q gives total degree at most five in (v,s); the cross products have total degree at most ten. Therefore eleven evaluations in s certify the coefficient identities, with the v-polynomials obtained by exact interpolation. The other interpolation is justified by the known quartic degree in p. The weights of both slots and strict cutoff are unchanged.

Set y=v/p and consider y in a fixed positive compact interval. Uniformly there, with two derivatives in y,
```
v³ (F_v(v/y)−F_v(∞)) = (v D_2 y²+v² D_3 y)/b_4² + O_s(v^−2).
```
Indeed R(p)/(b_4 p⁴)=1+O_s(v^−2), and the contributions of D_1,D_0 are O_s(v^−2) and O_s(v^−4). The quadratic coefficient tends to 15/8. Its real vertex is
```
y_0=−v D_3/(2D_2)=(s/4)(1−1/(2v))+O_s(v^−2).
```
The derivative bound and positive curvature imply a unique real local minimum at y=y_0+O_s(v^−2), giving the asserted p*. The moving-prime theorem localizes the discrete minimizer in that neighborhood. The nearest primes on either side are in it by the prime number theorem, so strict monotonicity on each side leaves only those two candidates. For pair comparison divide the difference of the scaled ratios by y_P−y_Q>0. The quadratic contribution has the sign of (y_P+y_Q)/2−y_0; the remaining difference quotient is O_s(v^−2) by the first derivative bound. Since this mean equals v divided by the harmonic mean of P,Q, inversion converts the uncertainty to O_s(1/v) in p. No short-interval prime theorem is needed.

For the numerical example, if B0=R(29) and A0=A(29), the positive gap between F_v(∞) and F_v(29) is (a_4 B0−b_4 A0)/(b_4 B0). Positivity of D_0,D_1,D_2 and b_j bounds the possible negative gap at p by (−D_3)/(b_4² p), ruling out every p>52. The replay compares all primes through 52 exactly.

**Transfer.** The old [Gilbreath first-hit fold card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/fold-right-edge-preimages-and-addressed-bit-audits.md) and [Pascal reset deficit](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/top-reset-pascal-fermat-candidate-rail.md) both retain the first displaced layer rather than identifying near-equal terminal values. Here retaining one more layer converts an asymptotic scale into a two-candidate audit, but only for the lattice count. It supplies neither the missing integral comparison nor geometric absolute-shtuka descent.

```js
function fourCounts(e,v,p){let A=0n,R=0n;p=BigInt(p);e=BigInt(e);v=BigInt(v);for(let q=0n;q<=e;q++){let n=e-q;
let c=(q+1n)*(n+1n)*(2n+q*p)*(2n+n*p);
for(let j=1n;j<p;j++)c+=(q+1n)*n*(2n*j+2n+q*p)*(2n*p-2n*j+2n+(n-1n)*p);
for(let j=0n;j<p;j++)c+=(q+1n)*n*(p-1n)*(2n*j+2n+q*p)*(2n*p-2n*j+(n-1n)*p);
A+=c;if(q<v)R+=c;}return [A,R];}
const add=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]??0n)+(b[i]??0n));const sc=(a,c)=>a.map(x=>x*c);const mul=(a,b)=>a.reduce((r,x,i)=>add(r,[...Array(i).fill(0n),...sc(b,x)]),[]);const fac=i=>i<1?1n:BigInt(i)*fac(i-1);
function ip(vals,x){let basis=[1n],out=[],d=fac(vals.length-1);for(let i=0;vals.length;i++){out=add(out,sc(basis,vals[0]*d/fac(i)));basis=mul(basis,[-BigInt(x+i),1n]);vals=vals.slice(1).map((z,j)=>z-vals[j]);}return out;}
const ev=(a,x)=>a.reduceRight((r,c)=>r*x+c,0n);
function coeff(delta) {const f=fourCounts;let o=[[],[]];for(let v=1;v<=7;v++){const M=[2,3,4,5,6].map(p=>f(2*v+delta,v,p));for(let b=0;b<2;b++)o[b].push(ip(M.map(x=>x[b]),2));}return o.map(m=>[0,1,2,3,4].map(j=>ip(m.map(v=>v[j]??0n),1)));}
const checks = (p,d,c) => {
 if(p[d]!==c || p.slice(d+1).some(x=>x!==0n)) throw Error("leading coefficient");
};
for(let s=0;s<=10;s++){
 const [a,b]=coeff(s);
 const D=a.map((f,j)=>add(mul(f,b[4]),sc(mul(a[4],b[j]),-1n)));
 checks(D[0],7,637009920n);
 checks(D[1],8,637009920n);
 checks(D[2],9,159252480n);
 checks(D[3],8,-79626240n*BigInt(s));
 checks(b[4],5,9216n);
 if(D[2][8]!==716636160n+637009920n*BigInt(s))throw Error("D2 next term");
 if(D[3][7]!==-318504960n*BigInt(s*(s+1)))throw Error("D3 next term");
 for(let j=0;j<4;j++)if(b[j].slice(5).some(x=>x!==0n))throw Error("R degree");
}

const [a,b]=coeff(4).map(c=>c.map(f=>ev(f,25n)));
const A=ev(a,29n),B=ev(b,29n),dif=a[4]*B-b[4]*A;
const D=a.map((x,j)=>x*b[4]-a[4]*b[j]);
if(dif<=0n||D.slice(0,3).some(x=>x<0n)||D[3]>=0n||b.some(x=>x<0n))throw Error("bound");
const cap=(-D[3]*B)/(b[4]*dif);
if(cap!==52n)throw Error("tail cap");
for(let p=2n;p<=cap;p++){
 let prime=true;for(let j=2n;j*j<=p;j++)if(p%j===0n){prime=false;break;}
 if(prime&&p!==29n&&ev(a,p)*B<=A*ev(b,p))throw Error("not unique");
}

```
