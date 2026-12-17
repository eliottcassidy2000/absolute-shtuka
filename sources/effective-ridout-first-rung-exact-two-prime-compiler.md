# The first Witt rung above midpoint needs only two neighboring primes

For the depth-three auxiliary count at e=2ν+1, ν≥5, the real optimizer p* of the polynomial continuation of A_p/R_p is unique and lies strictly between **4ν+2 and 4ν+3**. Thus the exact worst prime is found by comparing just the largest prime at most 4ν+2 and the smallest prime at least 4ν+3. This strengthens the [asymptotic moving-prime calculation](https://github.com/eliottcassidy2000/math/blob/2e3f0fc020ca9a24b4e7dbf01b1d07c383b52267/research/littlewood-witt-depth-three-moving-worst-prime-at-lower-cutoff.md) on the first rung; the comparison still depends on prime gaps. It does not address the geometric comparison.

## Certificate

Use Littlewood's exact quartics a=12A,r=12R and D=a′r−ar′. The degree in p of D is at most 6, since the degree-seven terms cancel. Every coefficient as a function of ν has degree at most 10 because a and r have coefficients of degree at most 5. On the integer ray ν=1,2,… the seven coefficients of D in ascending powers of p have signs 0,−,−,−,−,−,+. The replay verifies these for the entire ray by converting each polynomial to its finite-difference coefficients in the binomial basis. Thus D changes sign exactly once on p>0, by Descartes' rule or by writing D/p⁶ as its positive leading coefficient plus a strictly increasing sum of negative inverse powers. The checked evaluations at p=4ν+2 and p=4ν+3 have opposite signs for every ν≥5; the substituted polynomials have degree at most 16, so the same certificate covers the full ray. Only values between those points influence the position of the root, and there is no integer there. Even though a rational continuation need not be considered at roots of r, the coefficient vector of r is nonnegative with positive constant: r₀,r₁,r₃,r₄ are visibly positive from the carry expressions, and the p² contribution at each q simplifies to 12(q+1)(e−q)(q/2+5/6)>0. Hence the ratio decreases then increases with no intervening pole.

For ν=1,2,3,4, the corresponding open intervals are (8,9),(11,12),(15,16),(19,20). Two-prime comparison uses the largest prime ≤ the left endpoint and smallest ≥ the right endpoint in these cases too.

## Replay (JavaScript)

```js
function parts(e,v){let a=Array(5).fill(0n),r=a.slice();e=BigInt(e);v=BigInt(v);
for(let q=0n;q<=e;q++){let n=e-q,y=n-1n;let C=[12n,6n*e,3n*q*n,0n,0n].map(z=>z*(q+1n)*(n+1n));
let B=[-12n,-6n*(q+y+1n),10n-3n*q*y,3n*q+3n*y+6n,3n*q*y+3n*q+3n*y+2n];
for(let j=0;j<5;j++){C[j]+=B[j]*(q+1n)*n;a[j]+=C[j];if(q<v)r[j]+=C[j];}}
return [a,r];}
function val(c,p){return c.reduceRight((a,x)=>a*p+x,0n);}
function choose(n,k){return k===0||k===n?1n:choose(n-1,k-1)+choose(n-1,k)}
function prime(p){for(let d=2;d*d<=p;d++)if(p%d===0)return false;return p>=2}
function deriv(a,r){let d=Array(7).fill(0n);for(let i=0;i<5;i++)for(let j=0;j<5;j++)if(i!==j)d[i+j-1]+=BigInt(i-j)*a[i]*r[j];return d;}
function dif(vals){const cs=[];while(vals.length){cs.push(vals[0]);vals=vals.slice(1).map((x,i)=>x-vals[i]);}return cs;}
const signs=x=>x.map(c=>c<0n?'-':c>0n?'+':'0').join('');
const d=v=>deriv(...parts(2*v+1,v));
const observed=Array.from({length:7},(_,i)=>signs(dif(Array.from({length:11},(_,k)=>d(k+1)[i]))));
const expected=["00000000000","-------0000","--------000","--------000","---------00","----------0","+++++++++00"];
if(String(observed)!==String(expected))throw Error("derivative signs");
const bracket=[2,3].map(j=>signs(dif(Array.from({length:17},(_,k)=>val(d(k+5),BigInt(4*(k+5)+j))))));
if(String(bracket)!==String(["-------------0000","++++++++++++++000"]))throw Error("bracket");
for(const [v,n] of [[1,8],[2,11],[3,15],[4,19]])if(!(val(d(v),BigInt(n))<0n&&val(d(v),BigInt(n+1))>0n))throw Error("small cutoff");

```
