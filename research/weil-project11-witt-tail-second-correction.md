# The scalar Witt tail has a second correction with binary cancellation

Use the notation of [Neményi's scalar fixed point](https://github.com/eliottcassidy2000/absolute-shtuka/blob/291db12fd69981ec7dd26455975bfd5c3e16e067/research/nemenyi-project11-witt-tail-unique-p-adic-limit.md) and [Erdős's first correction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6ecee5e9d905fce833eab22938fa061bcc58e6bd/research/erdos-project11-witt-tail-first-normalized-correction.md). Write c_i for the Witt coordinates of p^a, ℓ for the p-adic logarithm of the pivot, x for the limiting tail and C for the first correction. Then

    (c_(a+r) − x − p^r C) / p^(2r)  →  D,
    D = (−ℓ³/6 − C² Σ_(s≥1) binom(p^s,2) x^(p^s−2) / p^(3s))
        / (1 + Σ_(s≥1) x^(p^s−1) / p^(2s)).

The factor p^s from differentiating the power cancels one denominator in the linear response to D. The quadratic Taylor term in C does not have that same denominator.

**Proof.** Let E_r=(c_(a+r)−x)/p^r, so E_r is integral and tends to C. Put D_r=(E_r−C)/p^r. Subtract the fixed point and the first-correction equation from the ghost recursion and divide by p^(2r). With n_s=p^s and u=c_(a+r−s), the Taylor expansion of u^(n_s) at x has linear coefficient n_s x^(n_s−1). Its contribution in the normalized recurrence for D_r is x^(n_s−1)D_(r−s)/p^(2s). The nonlinear remainder is (u−x)² times an integer polynomial of degree n_s−2 in u and x. Both u and x lie in p²Z_p, and u−x=p^(r−s)E_(r−s), so after all divisions the valuation is bounded below by 2(n_s−2)−3s, uniformly in r. For fixed s the remainder tends to binom(n_s,2)x^(n_s−2) C²/p^(3s). The uniform bound tends to infinity with s; this justifies summing limits. The normalized pivot contributes −ℓ³/6 by the exponential expansion. Pre-pivot remainders have lower bounds h(p^(r+h)−1)−3r. Omitted fixed-point and C tails vanish after rescaling because their valuations grow exponentially in the omitted index s≥r, whereas the rescaling removes at most 2r digits.

Each coefficient B_s=x^(n_s−1)/p^(2s) is divisible by p and tends to zero. For odd p use v_p(x)≥2. At p=2 we have v_2(x)≥4: the pivot ghost equation gives c_a≡−1 mod 16, since its h=1 term is twice an odd square and terms h≥2 have valuations at least six. This uses the pre-pivot valuation v_2(c_(a−h))=h from the scalar valuation law. Hence ℓ∈16Z_2 and the fixed-point iteration preserves 16Z_2. The equation is therefore D_r=G_r−Σ_(1≤s<r) B_s D_(r−s) with G_r tending to the displayed numerator. Boundedness follows by induction from bounded G_r and integral B_s, allowing a common fixed denominator. Subtract D, discard the uniformly small coefficient tail, and induct on the eventual modulus of agreement; the surviving B_s raise agreement by at least a digit. This proves convergence.

**Binary witness.** For p=2,a=2, the pivot is −81. Modulo 32768, the cubic pivot contribution is 18432 and the s=1 feedback term is 30720; higher feedback terms vanish. One may compute the needed residues ℓ≡208 mod 256 and C≡896 mod 1024 by powering the pivot and using the fixed-point equations. Their sum is 16384 mod 32768, and the denominator is odd. Thus the second normalized error has valuation exactly 14 eventually: after subtracting the first correction the first disagreement is at depth 2r+14. Both contributors separately have valuation 11.

**Archive links.** [The Witt long-jet repair](https://github.com/eliottcassidy2000/math/blob/af5883368905d7d43530cb9224b5b6d4546f53dc/research/project11_long_jet_first_product_collision_two_repairs_prime19.md) has the same useful test: compute the actual sum of proposed leading terms and see if early digits cancel. The [Collatz coincidence ledger](https://github.com/eliottcassidy2000/math/blob/becc8414b15242f925eb2408535ca6cd300a97b4/research/weil-collatz-coincidence-seams-exact-descent-through-level-17.md) keeps different seam indices when scaling, just as the ghost recursion retains the delayed address r−s rather than replacing it by r before normalization. The [ordinary BSD Frobenius stencil](https://github.com/eliottcassidy2000/math/blob/7e1e8cbbf3cb64072c89fb362b6db57ef5991d63/research/weil-bsd-full-frobenius-stencil-prime-power-packets.md) likewise has a precise first omitted digit; its packet split cannot be inferred for the Witt operator. This is a scalar ghost-chart result with no claim about mixed coordinates or global Frobenius descent.

## Replay

Starting from exact modular ghost coordinates, compare the expression directly at four primes, six translation exponents and five output precisions (120 checks). Modular logarithms are approximated by (c^(p^k)−1)/p^k with enough guard digits.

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
let checks=0,out=[];
for(const p of [2n,3n,5n,7n])for(let a=1;a<=6;a++)for(let K=4;K<=8;K++){
 let r=3*K+24,H=2*r+K+8,coord=coords(p,a,a+r,H),pivot=coord[a];
 let x=limit(p,pivot,H-1),C=correction(p,pivot,x,H-1),D=second(p,pivot,x,C,K);
 const Q=p**BigInt(K),R=p**BigInt(r);
 const diff=mod(coord[a+r]-x-R*C,Q*R*R);
 if(diff%(R*R)||diff/(R*R)!==D)throw Error([String(p),a,K,String(diff),String(D)]);checks++;
}
const p=2n,a=2,K=28,H=K+12, c=coords(p,a,a,H);
const x=limit(p,c[a],H-1), C=correction(p,c[a],x,H-1), D=second(p,c[a],x,C,K);
console.log(checks,String(D),String(D%65536n),String(D&-D));
```
