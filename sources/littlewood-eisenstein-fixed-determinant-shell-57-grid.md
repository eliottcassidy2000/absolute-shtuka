# The index-two fixed-determinant chart can rule out every shell below 57

For the [index-two shifted norm test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a6a2b597e1724256d00466d0629035e96773e9c2/sources/three-point-eisenstein-two-sided-shifted-norm-shell-test.md), fix the kernel mark (2ω,1) and determinant magnitude (N=7^n349^m). A multiplier of norm (t) needs at least one of (Nt-6) and (Nt+6) to be an Eisenstein norm. At **depths (761,2022)**, every shell below **57** fails this necessary test. This extends the [grid excluding shells through 37](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2051044ff3e117a78a3f6591a8078897657af90c/sources/three-point-eisenstein-two-sided-inert-prime-shell-grid.md). It does not establish a shell-57 witness.

For every odd shell below 57, these are inert prime witnesses of valuation exactly one in the two shifts.

| t | Minus | Plus |
|---:|---:|---:|
| 1 | 17 | 8699 |
| 3 | 5 | 4493 |
| 7 | 53 | 5 |
| 9 | 11 | 23 |
| 13 | 5 | 11 |
| 19 | 827 | 1493 |
| 21 | 41 | 107 |
| 25 | 47 | 29 |
| 27 | 101 | 5 |
| 31 | 11 | 317 |
| 37 | 23 | 5 |
| 39 | 7349 | 167 |
| 43 | 5 | 311 |
| 49 | 14891 | 1931 |

All positive even Eisenstein norms are divisible by four: mod 2 the norm form can vanish only if both coordinates do. Because (N) is odd, their two shifted values are 2 mod 4 and hence fail at the inert prime 2 at every depth. For the odd shells, the direct modular replay certifies both signs. The norm list is exhaustive by (x^2-xy+y^2\ge3x^2/4,3y^2/4). An inert prime must have even norm valuation, so all the listed valuations are fatal.

The same witnesses remain valid if either depth is raised by any multiple of the least common multiple of (p(p-1)) over the inert primes in the table: this preserves the value of (N) modulo every relevant (p^2). Thus the [fixed matrix estimate (|\gamma|\le7H/N)](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2051044ff3e117a78a3f6591a8078897657af90c/sources/three-point-eisenstein-two-sided-inert-prime-shell-grid.md) gives **(H\ge\sqrt{57}\,N/7>N)** on the entire resulting depth grid. This is a stronger linear obstruction, not a superlinear bound. Allowing the determinant to change to (2N) is a different comparison.

To find the seed, I looked up exponent pairs for inert primes below 9500, matching (7^n) against the residue required after fixing (349^m), with valuation checked at (p^2). This found the seed with the first 26 odd-shell sign tests already certified. A separate trial-divisor sweep found 14891 on the missing side of shell 49. The compact certificate below does not rely on the completeness of either search.

```js

const rows=[[1,17,8699],[3,5,4493],[7,53,5],[9,11,23],[13,5,11],[19,827,1493],[21,41,107],[25,47,29],[27,101,5],[31,11,317],[37,23,5],[39,7349,167],[43,5,311],[49,14891,1931]];
const pow=(a,e,n)=>{let v=1n;for(;e;e>>=1n,a=a*a%n)if(e&1n)v=v*a%n;return v;};
const prime=p=>{for(let k=2;k*k<=p;k++)if(p%k===0)return false;return p>1;};
const norms=new Set();
for(let x=-9;x<=9;x++)for(let y=-9;y<=9;y++){
 const t=x*x-x*y+y*y;if(t>0&&t<=57)norms.add(t);
}
const all=[...norms].sort((x,y)=>x-y);
if(all.join()!=="1,3,4,7,9,12,13,16,19,21,25,27,28,31,36,37,39,43,48,49,52,57"||
 all.filter(t=>t%2&&t<57).join()!==rows.map(r=>r[0]).join()||
 all.some(t=>t%2===0&&t%4!==0))throw Error("shell exhaustion");
for(const [t,a,b] of rows)for(const [s,p] of [[-6,a],[6,b]]){
 if(!prime(p)||p%3!==2||349%p===0||7%p===0)throw Error("inert prime");
 const q=BigInt(p),m=q*q,X=(BigInt(t)*pow(7n,761n,m)*pow(349n,2022n,m)+BigInt(s))%m;
 if(X%q!==0n||X===0n)throw Error("odd valuation not certified");
}

```
