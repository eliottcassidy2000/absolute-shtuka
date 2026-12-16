# The shell-37 exclusions on the skew precision lattice

In the [32 inert-prime certificates for the fixed-determinant index-two kernel](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2051044ff3e117a78a3f6591a8078897657af90c/sources/three-point-eisenstein-two-sided-inert-prime-shell-grid.md), all shells through 37 fail at depths (263,391). The rectangle obtained by using a common Euler period is much smaller than the exact residue fiber. Let K_j be the lattice of increments (u,v) for which 7^u·349^v=1 modulo p^j for every certificate prime p. With columns (a,0),(b,c), the exact HNF for K_1 is
```
a=218182644493297494970960
b=37943961190254146132560
c=6589960
```
The replay gives both K_1 and K_2. The step in the second depth drops from a very large common Euler period to c=72,489,560 for K_2, at the price of a nonzero first-depth shear. The K_2 residue fiber is denser than the rectangular Euler fiber by the exact index factor 9847662775843013316778066006328756651197418703105001538.

More importantly, equal residues modulo p² are not required. On the whole starting coset (263,391)+K_1, the exact fraction of increments preserving **all 32 chosen valuation-one witnesses** is
```
70928465152715356971509006097973248000
------------------------------------ = 0.711453709889...
99695123051312276896324256876482265693
```
This is relative density in that lattice coset, not the fraction of all depth pairs whose minimum shell exceeds 37. Exclusions may also occur beyond this certificate family.

## Computation and proof

At each p use a primitive root modulo p^j, and write x,y for the discrete logs of 7 and 349. The condition on a lattice with current basis (a,0),(b,c) is A i+B k=0 mod q for q=φ(p^j), A=xa, B=xb+yc. Put d=gcd(A,q), s=q/d. Then k must be a multiple of j_0=d/gcd(d,B); take i_0 ≡−(Bj_0/d)(A/d)^−1 mod s, setting i_0=0 if s=1. Replace the basis by (as,0),(ai_0+bj_0,cj_0), reducing the second column's first coordinate into [0,as). This gives the entire intersection, not just some known periods.

On K_1, the maps χ_p=(7^u·349^v−1)/p mod p are additive, each either zero or surjective. Distinct active prime targets have pairwise coprime orders; a subgroup of their product surjecting onto each must be the whole product. For a certificate Nt±6, p odd and p inert, the unique excluded active coordinate is −((N_0t±6)/p)(N_0t)^−1 mod p, with N_0=7^263·349^391. Inactive coordinates cannot change the base witness. At p=2 all the audited t are divisible by four, so no further condition arises. At 5 and 23 the character is inactive on K_1; at 11 two different named witnesses exclude different coordinates; each other odd certificate prime excludes one. The product of the exact remaining local fractions gives the displayed density in growing depth rectangles. This is the same keep-the-address principle as the [optional-site prime conflict calculation](https://github.com/eliottcassidy2000/math/blob/71d0cc6dc6a5b8fab355edbaf55bc6b29b3dce8b/research/ramanujan-gilbreath-optional-prime-conflict-hypergraph.md), but the CRT independence here comes from a lattice image, not freely chosen starting residues.

```js
const P=[2,5,11,17,23,41,47,59,191,269,389,599,1097,1487,2843,3467,4073,5981];
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a, mod=(a,m)=>(a%m+m)%m;
function inv(a,m){let [r,s,x,y]=[a,m,1n,0n];while(s){const q=r/s;[r,s,x,y]=[s,r-q*s,y,x-q*y];}if(r!==1n)throw Error("inverse");return mod(x,m);}
function pw(a,n,m){let y=1;for(;n;n=Math.floor(n/2),a=a*a%m)if(n%2)y=y*a%m;return y;}
function factors(n){let a=[];for(let d=2;d*d<=n;d++)if(n%d===0){a.push(d);while(n%d===0)n/=d;}return n>1?[...a,n]:a;}
function logs(p,e){
 const m=p**e,L=p**(e-1)*(p-1),F=factors(L);let g=2;
 while(g%p===0||F.some(q=>pw(g,L/q,m)===1))g++;
 const B=Math.ceil(Math.sqrt(L)), T=new Map();
 for(let i=0,z=1;i<B;i++,z=z*g%m)T.set(z,i);
 const d=pw(g,(L-B%L)%L,m);
 function log(x){for(let i=0;i<=B;i++,x=x*d%m)if(T.has(x))return (i*B+T.get(x))%L;throw Error("log");}
 return [log(7%m),log(349%m),L].map(BigInt);
}
function HNF(e){
 let [a,b,c,L]=[1n,0n,1n,1n];
 for(const p of P){
  const [x,y,k]=logs(p,e);L=L*k/gcd(L,k);
  const A=mod(x*a,k), B=mod(x*b+y*c,k), d=gcd(A,k), s=k/d, j=d/gcd(d,B);
  const i=s===1n?0n:mod(-(B*j/d)*inv(A/d,s),s);
  const Anew=a*s;
  [a,b,c]=[Anew,mod(a*i+b*j,Anew),c*j];
  if(mod(x*a,k)||mod(x*b+y*c,k))throw Error("HNF");
 }
 return {a,b,c,L,index:a*c,gain:L*L/(a*c)};
}

const rows=[[1,4073,11],[3,5,389],[4,2,2],[7,59,5],[9,41,47],[12,2,2],[13,5,1487],[16,2,2],[19,191,1097],[21,11,17],[25,2843,23],[27,599,5],[28,2,2],[31,5981,269],[36,2,2],[37,3467,5]];
const W=(a,n,m)=>{let y=1n;for(;n;n>>=1n,a=a*a%m)if(n&1n)y=y*a%m;return y;};
const pre=HNF(1), exact=HNF(2);
function rates(){
 let den=1n,num=1n;const out=[];
 for(const q of P.filter(x=>x>2)){
  const p=BigInt(q),m=p*p,N=W(7n,263n,m)*W(349n,391n,m)%m;
  const A=(W(7n,pre.a,m)-1n)/p;
  const B=((W(7n,pre.b,m)*W(349n,pre.c,m))%m-1n)/p;
  const bad=new Set();
  for(const [t,a,b] of rows)for(const [s,which] of [[-6,a],[6,b]])if(which===q){
   const h=BigInt(t), F=mod(h*N+BigInt(s),m);
   if(F===0n||F%p!==0n)throw Error("invalid starting certificate");
   bad.add(mod(-F/p*inv(mod(h*N,p),p),p));
  }
  if(A===0n&&B===0n){out.push([q,0]);continue;}
  num*=p-BigInt(bad.size);den*=p;out.push([q,bad.size]);
 }
 return {out,num,den,ratio:Number(num)/Number(den),full:exact.index/pre.index};
}
const F=rates();
if(pre.c!==6589960n||exact.c!==72489560n||
 F.num!==70928465152715356971509006097973248000n||
 F.den!==99695123051312276896324256876482265693n||
 F.full!==F.den)throw Error("lattice certificate");
```
