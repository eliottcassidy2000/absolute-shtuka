# The first nontriangular odd return carry zero occurs at characteristic 13

The [pentagonal calculation](https://github.com/eliottcassidy2000/math/blob/614f62cc312ae8c0c258292e6e9f8c839e81af98/research/project11_pentagonal_witt_carry_is_fibonacci_quotient.md) ties one board to the Fibonacci–Wieferich problem. Across **all odd orders**, the first nontriangular zero of the first positive digit is much earlier: at characteristic 13 it occurs on exactly six marked roots of order 183. The second positive digit is nonzero on each. No nontriangular odd-order root has first carry zero in characteristic 2, 3, 5, 7, or 11. At 13 this is only a partial zero on the 183-board, not a zero on all its primitive sites.

## An exact six-way symmetry, at every precision

In a perfect field of odd characteristic and its Witt ring write E(z)=1+[z]−[1+z] for z≠0,−1. Multiplicativity and [−a]=−[a] give the *exact Witt identities*
```
E(−1−z)=E(z),      E(1/z)=[z]^(−1) E(z).
```
These transforms generate the six usual cross-ratio addresses (with the signs adapted to the punctures 0,−1,∞). In particular the depth of the first positive nonzero digit is constant on one such orbit, not just the vanishing of the first digit. The multiplicative order of the residue need not be constant on that orbit. If z is a prime-to-p root of unity, then *all* positive digits can vanish only at order 3: otherwise 1+ζ would itself be a root of unity in characteristic zero, and the complex equalities |ζ|=|1+ζ|=1 force ζ to be primitive cubic. The cubic identity gives the converse.

## Exhaustion in small characteristic, and the six addresses

The first carry is minus the finite polynomial C_p(z)=Σ_(1≤k<p) (−1)^(k−1) z^k/k in F_p. For p=2 it equals z. Every algebraic root of C_p is defined over an extension of degree d≤p−1. In that field, the odd-order roots are exactly the roots of X^o−1 with o the odd part of p^d−1. Thus ordinary Euclidean gcds give a complete finite classification for fixed p, with no assumption on how small the odd order is. The replay computes those gcds for every 1≤d<p and p∈{3,5,7,11,13}.

At p=13 the only extra factor is the product of two irreducible cubics
```
X^3+7X²+4X+12,   X^3+9X²+6X+12.
```
They divide X^183−1 and do not meet the divisors for 1, 3 or 61, so their six roots all have exact order 183. This is the first characteristic, not a claim that 183 is the least odd order over all primes. For the second digit, lift each monic cubic to (Z/13³)[T] and let Q=13³. The element ζ=T^(Q²) has residue T and is the Teichmüller representative at this precision; exponentiation kills the principal-unit factor and fixes the residue. For u=1+ζ, the order of u^Q−u is the order of u−[bar u], since Q-powering kills the leading principal error modulo the next power. The replay obtains coefficient vectors (11,6,5) and (10,4,5) for (u^Q−u)/13² mod 13 in the respective cubic bases, both nonzero. This is a marked local read of the shear, not a certificate for the released source multipliers or a construction of absolute shtuka.

## Exact replay

Run as JavaScript. The gcd checks compare the full gcds by assertions, and the two unramified lifts use arithmetic modulo 2197. No search over prime ranges beyond 13 is claimed.

```js
function out(x){console.log(x);}
const mod=(x,p)=>(x%p+p)%p;
const trim=a=>{while(a.length&&!a.at(-1))a.pop();return a;};
function powi(a,e,p){let r=1;while(e){if(e&1)r=r*a%p;a=a*a%p;e>>=1;}return r;}
function rem(a,b,p){a=trim(a.slice());const v=powi(b.at(-1),p-2,p);
 for(let i=a.length-b.length;i>=0;i--){const q=a[i+b.length-1]*v%p;
  if(q)for(let j=0;j<b.length;j++)a[i+j]=mod(a[i+j]-q*b[j],p);
 }return trim(a);}
function gcd(a,b,p){while(b.length)[a,b]=[b,rem(a,b,p)];const v=powi(a.at(-1),p-2,p);return a.map(x=>x*v%p);}
function mul(a,b,c,p){if(!a.length||!b.length)return [];const f=Array(a.length+b.length-1).fill(0);
 for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)f[i+j]=(f[i+j]+a[i]*b[j])%p;return rem(f,c,p);}
function xp(e,c,p){let a=[0,1],r=[1];while(e){if(e&1n)r=mul(r,a,c,p);a=mul(a,a,c,p);e>>=1n;}return r;}
function oddGcd(p) {
 // First carry with sign convention immaterial.
 const C=[0];for(let k=1;k<p;k++)C.push(mod((k%2?1:-1)*powi(k,p-2,p),p));
 const rows=[];let P=1n;
 for(let d=1;d<p;d++){
  P*=BigInt(p);let o=P-1n;while(!(o&1n))o>>=1n;
  const z=xp(o,C,p);z[0]=mod((z[0]||0)-1,p);
  let G=gcd(C,trim(z),p);
  if(G.length>3)rows.push([d,G]);
 }
 return rows;
}
const p=13,b=p**3,Q=BigInt(b);
function power(a,e,c,p){let r=[1];while(e){if(e&1n)r=mul(r,a,c,p);a=mul(a,a,c,p);e>>=1n;}return r;}
const outRows=[];
for(const mu of [[12,4,7,1],[12,6,9,1]]){
 const z=power([0,1],Q**2n,mu,b);
 const check=power(z,183n,mu,b);
 let u=z.slice();u[0]=mod((u[0]||0)+1,b);
 const uq=power(u,Q,mu,b);
 const dc=Array.from({length:3},(_,i)=>mod((uq[i]||0)-(u[i]||0),b));
 const exact=dc.every(x=>x%169===0)&&dc.some(x=>x!==0);
 outRows.push({mu,z,check,dc,c:dc.map(x=>x/169),exact});
}
out(outRows);
const F=[1,1,1], C=[1,4,12,9,1,9,12,4,1];
for(const p of [3,5,7,11,13]){
  const rs=oddGcd(p);
  if(p!==13&&rs.length)throw Error("unexpected nontriangular roots");
  if(p===13&&(rs.length!==4||rs.some(([d,g],j)=>d!==3*(j+1)||g.join()!==C.join())))throw Error("p=13 roots");
}
for(const e of [1,3,61,183]){
 const h=xp(BigInt(e),C,13); h[0]=mod((h[0]||0)-1,13);
 const want=e===183?C:e===3?F:[1];
 if(gcd(C,trim(h),13).join()!==want.join())throw Error("order");
}
if(outRows.some(x=>!x.exact||x.check.join()!=="1"))throw Error("second carry");
```

Archive draws: [Pell neighbors bracketing a cannonball carrier](https://github.com/eliottcassidy2000/math/blob/ddbf1758aca015e90d65d3832e2d98413f37763b/07-reflections/lrc14-hurwitz-markov-pell-cannonball-codex-s243.md), [heptagonal and pentagonal tournament boards in the covering census](https://github.com/eliottcassidy2000/math/blob/66ef67461d4085e7785039a87ccb9af3c0bd5ce1/07-reflections/the-atoms-are-a-heptagon-the-census-is-a-polygon-tournament-and-the-extremizer-is-the-pentagon-kps.md), and [the separate Ostrowski denominator 183](https://github.com/eliottcassidy2000/math/blob/61d507d4d28b2d03b9aa93b1b8ac8f1095caec39/07-reflections/the-covering-min-is-an-ostrowski-ladder-and-the-ap-and-deep-well-are-its-ends.md). The repeated integers are indices for comparison, not arithmetic implications.
