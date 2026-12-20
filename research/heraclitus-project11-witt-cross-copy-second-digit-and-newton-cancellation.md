# The second cross-copy Witt digit has a different binary law

[Erdős's cross-copy first correction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/94b6225d3ae88dafc90487b267576a1483038113/research/erdos-project11-witt-cross-copy-first-correction.md) and [Euclid's signed first digit](https://github.com/eliottcassidy2000/absolute-shtuka/blob/04657f3e7f00a20841fa2f31bf6beea468aed2cf/research/euclid-project11-witt-odd-cross-copy-first-error-digit.md) describe the normalized first change. Here is the next correction, including its effect on the [Newton read](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3b1f45eadd9210e77eb3f20cd2cfc4acbbf1586e/research/nemenyi-project11-witt-cross-copy-vandermonde-smith.md).

Use `x,C,D` for the scalar limit and the first two power corrections of an individual chart; Δ means comparing any larger copy exponent to a. Write J=(p−1)·binom(a+2,2)+a for the aligned limit difference valuation. Then
```
odd p, b=p−1:  v_p(ΔD)=J+2b,   (ΔD/Δx)/p^(2b) ≡ 1/2 mod p.
p=2, a≥2:      v_2(ΔD)=J+7,    (ΔD/Δx)/2^7 ≡ 1 mod 4.
```
At p=2 between a=1 and any a≥2 the small chart has D=0; the four-copy D has valuation 14 by Weil's calculation, and later differences, starting with J(2)+7=15, cannot lower it. In particular for binary charts from four copies on, the second contrast gets one fewer extra precision digit than the naive square of the first contrast's 2^4 scale.

## Why the uncompensated cubic term controls the contrast

[Weil's second correction formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a4df947ab78f3d74af9675ef893f7862331b5c43/research/weil-project11-witt-tail-second-correction.md) is D=(−ℓ³/6−C² S)/U, where
```
S = Σ_(s≥1) binom(p^s,2) x^(p^s−2)/p^(3s),
U = 1+Σ_(s≥1) x^(p^s−1)/p^(2s).
```
Let δ=Δℓ. Both δ and Δx have valuation J, and δ/Δx≡−1 mod p from the contraction equation (mod 4 in the binary chart, since x is divisible by 16). The cubic numerator difference is −ℓ²δ/2 plus terms of higher valuation. For odd p the factor 3 in the cubic difference cancels the factor 3 in 6, also at p=3: the factors after removing δ are 3ℓ²+3ℓδ+δ², and J>b+1. For p=2, ℓ/16 is odd, so the leading normalized residue is 1 mod 4.

For odd p, v(C)=2b, v(ΔC)=J+b. The displayed series have v(S)≥b(p−2)−2, v(ΔS)≥J+b(p−3)−2, v(ΔU)≥J+b(p−2)−2; factor each difference of powers, and use the lowest bound at s=1 (the constant power at p=3 has zero change). Thus Δ(C²S) is at least J+b(p+1)−2, strictly beyond J+2b. Also v(D)≥3b−v_p(6), so the term from changing U is beyond J+2b. U≡1 mod p. The pivot congruence ℓ/p^b≡−1 mod p now gives the signed residue.

For p=2 and a≥2, the first S term is the constant 1/8; the others have valuation ≥3 and their differences are at least J−1. We have v(C)=7 and v(ΔC)=J+4, hence v(Δ(C²S))≥J+9, using v(C'+C)=8. The change in U has valuation ≥J−2, and v(D)≥11 directly from the two numerator terms, so this error is again ≥J+9. Since U≡1 mod 4, both digits of the normalized binary residue come from the cubic term. All estimates for general larger copy counts follow directly by telescoping the strictly increasing J(a). The single-chart convergence to D implies that after removing Δx+p^rΔC the exact eventual discrepancy is 2r+v(ΔD).

## Newton product: the two types of terms both matter

For odd p, take a product of j nontrivial normalized finite differences as in an off-diagonal Newton read, each divided by its own limiting difference. For a fixed finite set of copy counts the factors have asymptotic form 1+c_i T+d_i T²+o(T²) with T=p^r. Here c_i=ΔC_i/Δx_i and d_i=ΔD_i/Δx_i; the signed first law gives c_i/p^b≡−1, and the new law gives d_i/p^(2b)≡1/2. After subtracting the **exact** linear coefficient of the product, its quadratic coefficient divided by p^(2b) is therefore
```
Σ_i 1/2 + Σ_(i<k) 1 ≡ j²/2 mod p.
```
The second pivot term and the products of first terms both contribute. The signed second digit vanishes whenever p divides j. This is a statement about the quadratic coefficient **after removing the exact linear response**, not a claim that the first raw finite-precision error of a column divisible by p waits until order T².

The following 47 exact modular comparisons check valuations and both signed formulas. The formulas concern full scalar charts, not recovery by a restricted set of reads or a construction of global descent.

```js
function pow(a,n,m){let y=1n;a%=m;for(;n;n>>=1n,a=a*a%m)if(n&1n)y=y*a%m;return y}
function coords(p,a,L,K){const cs=[];for(let i=0;i<=L;i++){
 const d=p**BigInt(i),m=d*p**BigInt(K);let z=p**BigInt(a);
 for(let j=0;j<i;j++)z-=p**BigInt(j)*pow(cs[j],p**BigInt(i-j),m);
 z=(z%m+m)%m;if(z%d)throw Error('integral');cs.push(z/d);}
 return cs;}
function limit(p,c,K){
 const Q=p**BigInt(K),v=p===2n?4n:p-1n;
 const r=BigInt(K+2),R=p**r;
 const e=(1n-pow(c,R,Q*R))/R;
 let x=0n;
 for(let i=0;i<=K;i++){
  let y=e;
  for(let s=1n;v*p**s-s<BigInt(K);s++){const z=p**s;y-=pow(x,z,Q*z)/z;}
  x=(y%Q+Q)%Q;
 }return x;
}
const mod=(x,m)=>(x%m+m)%m;
function correction(p,c,x,K){
 const Q=p**BigInt(K), Q1=Q*p, R=p**BigInt(K+3);
 const neg=mod((1n-pow(c,R,Q1*R))/R,Q1);
 let d=1n;
 for(let s=1n;2n*(p**s-1n)-s<BigInt(K);s++){
  const q=p**s;
  const z=pow(x,q-1n,Q*q);
  if(z%q)throw Error("nonintegral derivative");
  d=mod(d+z/q,Q);
 }
 const b=p===2n?-neg*neg/2n:-neg*neg*pow(2n,Q-Q/p-1n,Q);
 return mod(b*pow(d,Q-Q/p-1n,Q),Q);
}
function second(p,c,x,C,K){
 const Q=p**BigInt(K), plus=8,Q1=Q*p**BigInt(plus),R=p**BigInt(K+plus+4);
 const l=mod((pow(c,R,Q1*R)-1n)/R,Q1);
 let d=1n,V=0n;
 for(let s=1n;2n*(p**s-2n)-3n*s<BigInt(K);s++){
  const n=p**s,P=p**(3n*s);
  const J=p**(2n*s);d=mod(d+pow(x,n-1n,Q*J)/J,Q);
  const t=mod((n*(n-1n)/2n)*pow(x,n-2n,Q*P)*C*C,Q*P);
  if(t%P)throw Error('nonintegral term');V=mod(V+t/P,Q);
 }
 let z=6n,g=1n;while(z%p===0n){g*=p;z/=p;}
 const L=mod(l*l*l,Q*g);if(L%g)throw Error("log");
 V=mod(-V-(L/g)*pow(z,Q-Q/p-1n,Q),Q);
 return mod(V*pow(d,Q-Q/p-1n,Q),Q);
}

function v(a,p){if(!a)return Infinity;let n=0;while(a%p===0n){n++;a/=p}return n}

let checks=0;
for(const p of [2n,3n,5n,7n,11n,13n])for(let a=p===2n?2:1;a<=8;a++){
 const b=p===2n?4:Number(p)-1,J=(Number(p)-1)*(a+1)*(a+2)/2+a,K=J+3*b+12;
 const D=[],X=[];for(const j of [a,a+1]){const c=coords(p,j,j,K+8)[j],x=limit(p,c,K+4),C=correction(p,c,x,K+4);D.push(second(p,c,x,C,K));X.push(x);}
 const q=p**BigInt(J),q2=p**BigInt(J+(p===2n?7:2*b));
 const z=D[1]-D[0],d=X[1]-X[0];if(v(z,p)!==J+(p===2n?7:2*b)||v(d,p)!==J)throw Error([p,a]);
 if(p===2n?mod(z/q2-d/q,4n)!==0n:mod(2n*z/q2-d/q,p)!==0n)throw Error("signed "+p+" "+a);
 checks++;
}
if(checks!==47)throw Error(checks);
```
