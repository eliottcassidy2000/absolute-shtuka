# One wrapped donor residue: nearly linear integral height, exact square-root rational height

For the [single marked CRT witness at 7 and 349](https://github.com/eliottcassidy2000/absolute-shtuka/blob/731674ec8cd9dfcfaedbf3b19a81026cbb8e58a5/sources/bombieri-lang-wrapped-donor-seven-349-one-crt-witness.md), let Q=7^N·349^M and write r for the selected residue of C=B/3. It solves f(r)=0 mod Q, where f(X)=3X²+3X+1. Fixing the **denominator to 1** in that marked frame changes the sharp height exponent:

- **Integer representative C:** the least height max(1,|C|) is Q^(1+o(1)) as Q grows. More precisely it exceeds Q^(1−ε) at sufficiently large Q for every ε>0. This lower bound is ineffective.
- **Rational representative u/v with v a unit modulo Q:** the exact minimum positive quadratic norm F(u,v)=3u²+3uv+v² is Q. The least max(|u|,|v|) is of order √Q and is given by an exact twelve-candidate rule below.

Both statements preserve the **same** local root r. They do not alter which source sizes g realize the residue or turn local consistency into a characteristic-zero solution.

## Integer lower bound

By Theorem 2.1(i) of [Bugeaud–Evertse–Győry, S-parts of values of polynomials](https://arxiv.org/pdf/1708.08290#page=3), the part of the nonzero integer f(C) supported on the fixed prime set {7,349} is at most a constant times |f(C)|^(1/2+η) for every η>0: the polynomial has degree two and no repeated roots. Since Q divides that part, Q≪(1+|C|)^(1+2η). Taking η small compared with ε yields the claim, and the usual centered representative gives height at most Q/2. The bound is uniform in the two depths, holds for all branch choices, and uses no effective cutoff from the S-part theorem. It sharpens the elementary square-root lower bound specifically in the integral frame.

## Rational norm, and exact shortest height

Work in the Eisenstein integers R=Z[ω], where ω²+ω+1=0 and N(a+bω)=a²−ab+b². The relevant ideal is the kernel of the surjection R→Z/Q sending ω to 1+r⁻¹. Indeed r is a unit because f(0)=1; the polynomial of ω vanishes on the image by f(r)=0. For z=(1−ω)u+v, its image is v−r⁻¹u, so the kernel means exactly u≡rv mod Q. Its index is Q. The Eisenstein norm is Euclidean (round the two coordinates of the quotient to nearest integers; the norm of the rounding error is at most 3/4), hence the kernel has a generator γ of norm Q. All nonzero ideal norms are positive multiples of Q, proving the exact minimum.

The generator has unit denominator: if a prime p|Q divided v, it would also divide u and thus γ, forcing the kernel to be contained in pR. But (1−ω)r+1 in that kernel is not in pR. The same reasoning works for any unit multiple and for multiplying by 1−ω, whose norm 3 is coprime to Q. The rational pairs from both families are primitive: at primes dividing Q this follows from the denominator check; outside Q their gcd squared must divide 1 or 3.

For the **exact sup height**, test the six unit multiples of γ and the six of (1−ω)γ. To see this is enough, rotate γ by a unit to argument θ in [−π/3,0]. In the coordinates z=(1−ω)u+v we have u=−2 Im(z)/√3 and v=Re(z)+√3 Im(z). Both absolute values are then at most √Q. Any strictly better ideal vector has F≤7 max(|u|,|v|)²<7Q, so its multiplier has Eisenstein norm less than 7. The only nonzero such norms are 1,3,4: norms are 0 or 1 mod 3 and an even norm requires both coordinates even. Norm-one multipliers are units; norm-three multipliers are associates of 1−ω; norm-four multipliers are 2 times a unit and cannot improve the height. This proves the twelve-candidate rule. In particular √(Q/7)≤height≤√Q.

### Two marked examples

| (N,M) | Q | Centered integer | Shortest rational | Exact rational sup height |
|---|---:|---:|---:|---:|
| (1,1) | 2443 | 75 | 32/33 | 33 |
| (3,2) | 41777743 | 2582326 | 2389/2540 | 2540 |

In the first row every norm-Q vector has sup height at least 43; a norm-3Q vector wins. In the second row a generator wins. The [shared-height atlas](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/shared-height) distinguishes these two operations: changing the integer frame versus supplying the same residue with a small common denominator. The latter is a rational reconstruction, not a check that this denominator is allowed at each formal Lean interface.

## Exact replay

```js
const mod=(a,m)=>(a%m+m)%m;
const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c-b*d];
const N=([a,b])=>a*a-a*b+b*b;
const conj=([a,b])=>[a-b,-b];
const nearest=(a,b)=>{const r=mod(a,b);return (a-r)/b+(r*2n>b?1n:0n);};
function egcd(A,B){
 while(N(B)){const v=N(B),q=mul(A,conj(B)).map(x=>nearest(x,v));const R=mul(q,B).map((x,i)=>A[i]-x);
 if(N(R)>=v)throw Error('not Euclidean');[A,B]=[B,R];
 }return A;
}

const F=c=>3n*c*c+3n*c+1n;
function lift(p,a,k){
 let q=p;
 for(let j=1;j<k;j++){let t=0n;while(F(a+t*q)%(p*q))t++;if(t>=p)throw Error("no lift");a+=t*q;q*=p;}
 return [a,q];
}
function inv(x,p){
 let a=p,b=mod(x,p),u=0n,v=1n;
 while(b){const k=a/b;[a,b]=[b,a-k*b];[u,v]=[v,u-k*v];}
 if(a!==1n)throw Error("not unit");return mod(u,p);
}
const abs=x=>x<0n?-x:x;
function small(z){
 let best=null;
 for(let i=0;i<6;i++){
  const [a,b]=z,u=-b,v=a+b,H=abs(u)>abs(v)?abs(u):abs(v);
  if(best===null||H<best[0])best=[H,u,v];
  z=mul(z,[1n,1n]);
 }return best;
}
function run(n,m){
 const [a,p]=lift(7n,5n,n),[b,q]=lift(349n,75n,m),Q=p*q,r=mod(a+p*mod((b-a)*inv(p,q),q),Q);
 const z=egcd([Q,0n],[r+1n,-r]);
 const u=small(z),v=small(mul(z,[1n,-1n]));
 return {u,v,Q,r,n,m};
}

const a=run(3,2), b=run(1,1);
if(String(a.u)!=="2540,2389,2540"||a.r!==2582326n||a.Q!==41777743n||a.v[0]<=a.u[0])throw Error("large");
if(String(b.u)!=="43,43,-32"||String(b.v)!=="33,-32,-33"||b.Q!==2443n||b.r!==75n)throw Error("small");
let shaved=0;
for(let i=1;i<=8;i++)for(let j=1;j<=8;j++){
 const z=run(i,j);
 for(const [h,u,v] of [z.u,z.v])if(mod(u-z.r*v,z.Q)!==0n||!mod(v,7n)||!mod(v,349n))throw Error("invalid lift");
 if(z.v[0]<z.u[0])shaved++;
}
if(shaved!==15)throw Error(shaved);

```
