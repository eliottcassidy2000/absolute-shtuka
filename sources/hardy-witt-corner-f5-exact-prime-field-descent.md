# Exactly when the sharp two-variable Witt corner descends over F5

The [geometric complete-intersection bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b42f9e348f7e1c1a29cb77c823c567723aa294af/sources/witt-corner-exact-first-prime-step-complete-intersection.md) concerns retaining x^(L−p)y^(L−p) in the truncated two-variable box, L=p^r. For p=5 and r≥2 the geometric optimum **(L−7)(L−1)** is attained over F5 **if and only if r has a prime divisor in {2,3,5,7}**. This settles descent of the geometric optimum, not the exact larger cost when descent fails.

## Composite as well as prime exponents can obstruct descent

Put e=2p−2 and p≥5. Extend the [large-prime exponent obstruction](https://github.com/eliottcassidy2000/math/blob/2f3786d96a98025fa994b452065cc029dba310cd/research/witt-two-coordinate-corner-sharp-syzygy-bound.md) to every r coprime to lcm(1,…,e). Equality in the geometric dimension bound requires a homogeneous marked factor g of degree e, with nonzero coefficient x^(p−1)y^(p−1), dividing a nonzero degree-(L+1) member of (x^L,y^L). Indeed the lowest component of a dual functional representing an optimum must have degree e (lower degrees already force a larger rank), and the complete-intersection bound forces its first relation to have degree L−e+1. Multiplying that relation by g supplies the pencil member.

If the degree-(L+1) pencil member has matrix rank one, it is a product of a pure Lth power and one linear factor over F_p. Its degree-e divisors are pure powers or a pure (e−1)st power times one linear factor. Their marked coefficients all vanish: Lucas gives zero for binom(2p−2,p−1), binom(2p−3,p−1) and binom(2p−3,p−2).

If the pencil matrix has rank two, its projective roots satisfy σ^r(z)=M(z), where σ is p-Frobenius and M is a Möbius map over F_p. There are no repeated roots: in affine coordinates the equation is a degree-L Frobenius map equal to an invertible Möbius map, whose derivative is nonzero (use local coordinates at infinity). A root of g has Frobenius orbit length d≤e. The action of M on that orbit is the rth power of the cycle σ, so when gcd(r,d)=1 it still has order d. Pick one integer u with ur≡1 mod lcm(1,…,e). All these roots satisfy σ(z)=M^u(z), a single Frobenius–Möbius equation with at most p+1 projective roots. Since e>p+1 for p≥5, g cannot exist.

For large enough L, the next possible annihilator degree increases the dimension by at least e−3: the bound becomes (L−e+2)(L−2), rather than (L−e+1)(L−1). To include nonhomogeneous dual representatives at this next floor, the lower-degree estimate L(L−e+1) is sufficient when L≥2e−4, which holds here. At p=5 this is a gap of at least five dimensions.

## Over F5 this obstruction is the only one to attaining the geometric value

The even case follows from the prime-field construction in the linked complete-intersection proof. For an odd exponent not coprime to lcm(1,…,8), there is a divisor d∈{3,5,7}. Choose the indicated degree-eight factor:
```
d=3:  (X^3+X+1)(X^5−X)
d=5:  (X^5+4X+1)(X^3−X)
d=7:  (X^7+X^3+X^2+2X+2) X
```
In each row the degree-d factor is irreducible over F5, the other factor has distinct rational roots, and the coefficient at X^4 is respectively 4,4,1. Every root lies in F_(5^d)⊆F_(5^r). Hence the degree-eight factor divides X^L−X; homogenizing it makes it divide x^L y−xy^L. This supplies the least-degree annihilator in the complete-intersection proof and attains the geometric optimum. The three irreducibility checks are exact: for d prime, gcd(q,X^5−X)=1 and X^(5^d)≡X mod q suffice.

This is an arithmetic descent distinction even for one nonzero surviving corner, separate from the inseparable field cost of choosing an optimal scalar carry. It does not identify a Lean lattice or compare its primes.

## Replay for the three F5 factors

```js
const p=5, trim=a=>{while(a.length&&a.at(-1)===0)a.pop();return a;},mod=x=>(x%p+p)%p;
function rem(a,b){a=a.slice();const v=Array.from({length:p},(_,i)=>i).find(i=>i*b.at(-1)%p===1);
 while(a.length>=b.length){const k=a.length-b.length,t=a.at(-1)*v;for(let j=0;j<b.length;j++)a[j+k]=mod(a[j+k]-t*b[j]);trim(a);}return a;}
function gcd(a,b){while(b.length)[a,b]=[b,rem(a,b)];return a;}
function mul(a,b){const c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=mod(c[i+j]+a[i]*b[j]);return trim(c);}
function irr(a,n){let x=[0,1];for(let i=1;i<=n;i++){let z=[1];for(let j=0;j<5;j++)z=rem(mul(z,x),a);x=z;let w=x.slice();while(w.length<2)w.push(0);w[1]=mod(w[1]-1);trim(w);if(i===1&&gcd(a,w).length!==1)return false;if(i===n&&w.length)return false;}return true;}
const ans=[];
for(const [n,lin] of [[3,[0,4,0,0,0,1]],[5,[0,4,0,1]],[7,[0,1]]]){
 let found=null;for(let s=0;s<5**n;s++){
  const q=Array.from({length:n},(_,i)=>Math.floor(s/5**i)%5).concat(1);if(!q[0])continue;
  const g=mul(q,lin);if(!g[4]||!irr(q,n))continue;found={n,q,lin,g,mid:g[4]};break;
 }
 ans.push(found);
}
if(ans.map(o=>o?.mid).join()!=='4,4,1')throw Error(ans);
console.log(ans);
```
