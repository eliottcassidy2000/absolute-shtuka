# Third normalized correction of the scalar Witt tail

With the notation of [Erdős's first correction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6ecee5e9d905fce833eab22938fa061bcc58e6bd/research/erdos-project11-witt-tail-first-normalized-correction.md) and the independently obtained second corrections by [Euclid](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1b4b4606e49fd1c64309b539734d7a8fae987741/research/euclid-project11-witt-tail-second-normalized-correction.md) and [Weil](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a4df947ab78f3d74af9675ef893f7862331b5c43/research/weil-project11-witt-tail-second-correction.md), let x, C, D be the constant, first and second coefficients. Define n_s=p^s. Then

    (c_(a+r) − x − p^r C − p^(2r) D)/p^(3r)  →  E,
    E = (−ℓ⁴/24 − Σ_s [n_s(n_s−1) x^(n_s−2) C D
                         + binom(n_s,3) x^(n_s−3) C³]/p^(4s))
        / (1 + Σ_s x^(n_s−1)/p^(3s)).

The cubic term is zero for n_s<3. The mixed product CD is needed even though C and D were previously read one at a time.

**Proof.** Write Y_r=c_(a+r), F_r=(Y_r−x)/p^r and D_r=(F_r−C)/p^r, bounded sequences with limits C and D. Subtract the three established coefficient equations from the normalized ghost recurrence and divide by p^(3r). The pivot gives −ℓ⁴/24. The linear response to the new normalized unknown at r−s has coefficient x^(n_s−1)/p^(3s). In the quadratic term, use (F_(r−s)²−C²)/p^(r−s) = D_(r−s)(F_(r−s)+C), yielding the mixed term. The cubic remainder after removing the first two Taylor terms at x factors by (Y_(r−s)−x)³ times an integral polynomial in Y_(r−s),x of degree n_s−3. For fixed s it converges, after normalization, to the displayed cubic term. Uniform growth for s large follows from the degree: the bound for this remainder is 2(n_s−3)−4s, using that both original arguments lie in p²Z_p and F is bounded and integral. The quadratic mixed contribution likewise has valuation ≥2(n_s−2)−4s plus a fixed lower bound for D_r. Omitted coefficient tails and the pre-pivot terms tend to zero after rescaling, by the same exponential-versus-linear estimates as at second order. The remaining inhomogeneous term therefore converges. The linear response coefficients all gain at least one digit: for odd p use v_p(x)≥2, and at p=2 use v_2(x)≥4. Explicitly m(n_s−1)−3s≥1 for (p,m)=(2,4) or p≥3,m=2. They tend to zero in s. Boundedness by induction on r and then improving eventual precision one digit at a time gives convergence.

For p=2,a=2, E≡290217984 mod 2³⁰, so its valuation is 13. After removing all three earlier coefficients the first missed digit is eventually **3r+13**, rather than 3r+14. The same contraction proof cannot be continued unchanged at fourth order: the binary s=1 linear coefficient becomes x/16, a unit in this example. This is not failure of a fourth expansion, only loss of this one-digit gain argument.

The finite readout parallels the [Witt long-jet second repair](https://github.com/eliottcassidy2000/math/blob/af5883368905d7d43530cb9224b5b6d4546f53dc/research/project11_long_jet_first_product_collision_two_repairs_prime19.md), the marked delay in the [Collatz coincidence ledger](https://github.com/eliottcassidy2000/math/blob/becc8414b15242f925eb2408535ca6cd300a97b4/research/weil-collatz-coincidence-seams-exact-descent-through-level-17.md), and the precision boundary of the [ordinary BSD stencil](https://github.com/eliottcassidy2000/math/blob/7e1e8cbbf3cb64072c89fb362b6db57ef5991d63/research/weil-bsd-full-frobenius-stencil-prime-power-packets.md). This is a scalar calculation and does not establish mixed-coordinate descent or the BSD endpoint.

## Replay: 72 exact comparisons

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
function third(p,pivot,x,C,D,K){
 const Q=p**BigInt(K), plus=12,Q1=Q*p**BigInt(plus),R=p**BigInt(K+plus+4);
 const l=mod((pow(pivot,R,Q1*R)-1n)/R,Q1);
 let d=1n,V=0n;
 for(let s=1n;2n*(p**s-3n)-4n*s<BigInt(K);s++){
  const n=p**s,P=p**(4n*s),J=p**(3n*s);
  d=mod(d+pow(x,n-1n,Q*J)/J,Q);
  let t=n*(n-1n)*pow(x,n-2n,Q*P)*C*D;
  if(n>=3n)t+=(n*(n-1n)*(n-2n)/6n)*pow(x,n-3n,Q*P)*C**3n;
  t=mod(t,Q*P);if(t%P)throw Error('nonintegral term');V=mod(V+t/P,Q);
 }
 let z=24n,g=1n;while(z%p===0n){g*=p;z/=p;}
 const L=mod(l**4n,Q*g);if(L%g)throw Error("log");
 V=mod(-V-(L/g)*pow(z,Q-Q/p-1n,Q),Q);
 return mod(V*pow(d,Q-Q/p-1n,Q),Q);
}
let checks=0;
for(const p of [2n,3n,5n,7n])for(let a=1;a<=6;a++)for(let K of [6,10,16]){
 const r=3*K+22,H=3*r+K+12,co=coords(p,a,a+r,H),c=co[a],Q=p**BigInt(K),R=p**BigInt(r);
 const x=limit(p,c,H-1),C=correction(p,c,x,H-1),D=second(p,c,x,C,r+K+3),E=third(p,c,x,C,D,K);
 if(mod(co[a+r]-x-R*C-R**2n*D,Q*R**3n)!==E*R**3n)throw Error([p,a,K,E]);
 checks++;
}
const p=2n,K=30,b=coords(p,2,2,70)[2],x=limit(p,b,60),C=correction(p,b,x,60),D=second(p,b,x,C,55),E=third(p,b,x,C,D,K);
console.log(checks,String(E),String(E&-E));

```
