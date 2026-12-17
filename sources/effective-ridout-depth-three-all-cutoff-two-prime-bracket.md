# At every strict depth-three Witt cutoff only two primes need comparing

For all integers ν≥1 and e>2ν, the rational continuation of the two-slot count A(p)/R(p), p≥2, is either strictly increasing or strictly decreases to one minimum and then strictly increases. The exact minimizing prime is therefore 2 when the continuous minimizer is 2, and otherwise one of the primes bracketing the unique real minimizer (or that minimizer itself if it is prime). This extends the [exact first rung](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d4ddb68e5c888924a1db82309d8981506123eacb/sources/effective-ridout-first-rung-exact-two-prime-compiler.md) and the [fixed-offset asymptotic bracket](https://github.com/eliottcassidy2000/absolute-shtuka/blob/09010ff9a886586d2b6243b50ad723818ef5aa7b/sources/effective-ridout-midpoint-prime-bracket-curvature.md) to the entire strict range. This count does not supply geometric comparison.

## Coefficient ratio order

In x=p−2 write a(x)=12A(2+x), r(x)=12R(2+x). The exact carry quartics are from the [moving-prime proof](https://github.com/eliottcassidy2000/math/blob/2e3f0fc020ca9a24b4e7dbf01b1d07c383b52267/research/littlewood-witt-depth-three-moving-worst-prime-at-lower-cutoff.md). Each r_i>0 (already before shifting, the quadratic summand reduces to (q+1)(e−q)(6q+10); the other coefficients follow directly). Write Δ_i=a_(i+1)r_i−a_i r_(i+1). Exact polynomial sign certificates give:

- Δ₃>0 throughout e>2ν.
- Δ₁<0 for 2ν<e≤3ν+1, and Δ₂>0 for e≥3ν+1.
- For ν≥2, Δ₀<0 for 2ν<e≤ceil(7ν/2)+1, and Δ₁>0 for e≥ceil(7ν/2)+2.
- For ν=1, Δ₀<0 at e=3,4,5 and Δ₁>0 at e≥6.

Hence the five ratios a_i/r_i first decrease and then increase, allowing equality at the turning coefficient. Each two-variable certificate is a full Newton expansion with degree at most 10 in each variable; it covers a whole integer region, not a finite census of (e,ν). For the upper line in the third item, split ν by parity. For its lower line write h=e−2ν−1=3t+b, ν=2t+ceil((2b−1)/3)+s, with b=0,1,2. The sole ν=0 parametrization is excluded explicitly.

## From coefficient order to a unique real minimum

For any real level c the coefficients of a−cr have at most two sign changes, and can only have the order positive / negative / positive (allowing empty blocks). Its strict negative set on x>0 is connected by Descartes' rule, with multiplicities: if the sign at 0⁺ is positive, a second negative interval would require at least three positive roots counted with multiplicity; if the sign there is negative, the coefficient sequence has at most one variation. The same connectedness holds on x≥0 by continuity. Therefore the ratio is quasiconvex on the real ray. The ratio is analytic and nonconstant because Δ₃>0. It approaches its limiting ratio from below (the same final adjacent coefficient difference), so a minimum is attained on the ray. If there were two distinct minimizers, connectedness of arbitrarily close sublevels would force the ratio to be constant on the interval between them. Finally quasiconvexity and analyticity give strict monotonicity on either side. Finding the adjacent primes may still require a wide search through composite integers; only two prime *evaluations* are needed.

## Replay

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
const signs=x=>x.map(c=>c<0n?'-':c>0n?'+':'0').join('');function choose2(n,k){let t=1n;for(let j=1;j<=k;j++)t=t*BigInt(n+1-j)/BigInt(j);return t;}const shift=(d,x)=>d.map((_,k)=>d.slice(k).reduce((s,n,i)=>s+n*choose2(i+k,k)*x**BigInt(i),0n));const delta=(v,e,i)=>{let[a,r]=parts(e,v);a=shift(a,2n);r=shift(r,2n);return a[i+1]*r[i]-a[i]*r[i+1];};
function grid(evalFn,d=10){const f=Array.from({length:d+1},(_,i)=>dif(Array.from({length:d+1},(_,j)=>evalFn(i,j))));return Array.from({length:d+1},(_,j)=>dif(f.map(r=>r[j]))).flat();}

function certify(F,positive=true){
 const c=grid(F);
 if(c.some(x=>x<0n)||(positive&&c[0]<=0n))throw Error("sign");
}
for(let r=0;r<3;r++){
 const F=(t,s)=>{let h=3*t+r,v=2*t+Math.ceil((2*r-1)/3)+s;return -delta(v,2*v+1+h,0);};
 if(r)certify(F);else{certify((t,s)=>F(t+1,s));certify((t,s)=>F(t,s+1));}
}
for(let r=0;r<2;r++)certify((t,s)=>{let v=2*(t+1)+r;return delta(v,Math.ceil(7*v/2)+2+s,1);});
certify((t,s)=>{let v=t+1+s;return -delta(v,2*v+1+t,1);});
certify((t,s)=>{let v=t+1+s;return -delta(v,2*v+2+t,1);});
certify((t,s)=>{let v=t+1;return delta(v,3*v+1+s,2);});
certify((t,s)=>{let v=t+1;return delta(v,2*v+1+s,3);});
certify((t,s)=>delta(1,6+s,1));
for(let e=3;e<=5;e++)if(delta(1,e,0)>=0n)throw Error("small cutoff");

```
