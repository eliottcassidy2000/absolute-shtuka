# Exact prime and root minimum for seven disjoint nonblind cycles at intrinsic depth three

This sharpens [Heraclitus's seven-cycle rank-optimal construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/243e9e64974fff1a43f4a20ce9e99a256808d346/research/heraclitus-project03-seven-cycle-sharp-third-depth-and-prime-price.md), using [Parmenides's cycle-minor polytope](https://github.com/eliottcassidy2000/abstract-structures/blob/4c007674b102d46b9c9030ff0535e75019a812be/abstract-concepts/project03-cycle-minor-polytope-and-sharp-disjoint-three-cycle-prime.md). Work in the same saturated local model: q=2, pairwise coprime clock counts m<n,h, seven vertex-disjoint ordinary cycles avoiding the first two blind labels, residual rank 7, intrinsic length 3. No assumption that m,n are prime.

**Theorem.** The exact minimum prime in this subclass is P=182059122744415104337, and the exact minimum count of physical nonpivot roots is 6746464304. Both attained simultaneously by a single cyclic p³ Smith channel. This is a symbolic construction; the billions of roots are not materialized. This does not bound configurations with overlapping cycles, more clocks, or extra residual rank.

## Lower bound and complete finite exclusion

Write B for sum of seven half-lengths. Distinct nonblind vertices imply B<=m-1. The signed incidence determinant estimate gives p³<=product l_i<=(B/7)^7. Rank seven requires h>=8. Since 2mnh divides p-1, Heraclitus's inequality p>(2h*49)^7 forces h=8 for p<=P (already h=9 exceeds P). Likewise writing p-1=16mnk forces k=1, by the identical bound with 16k in place of 16. Thus p=16mn+1 and m,n odd coprime; n>=m+2. From p³>16³m⁶ and (m-1)^7< m^7 follows m>16³7^7=3373232128.

For each odd m with 16m²+1<P, enumerate odd n>m with 16mn+1<P, gcd(m,n)=1. The largest product of seven positive integer half-lengths of total <=m-1 is a^(7-r)(a+1)^r where a=floor((m-1)/7), r=(m-1) mod7. This follows by smoothing any two differing by >=2. Eliminate smaller products. Exactly ten candidates remain; each fails the base-2 Fermat test.

- m=3373232141, n=3373232143, p=182059121341150530609
- m=3373232143, n=3373232145, p=182059121557037387761
- m=3373232145, n=3373232147, p=182059121772924245041
- m=3373232147, n=3373232149, p=182059121988811102449
- m=3373232147, n=3373232151, p=182059122096754531153
- m=3373232149, n=3373232151, p=182059122204697959985
- m=3373232149, n=3373232153, p=182059122312641388753
- m=3373232151, n=3373232153, p=182059122420584817649
- m=3373232151, n=3373232155, p=182059122528528246481
- m=3373232153, n=3373232155, p=182059122636471675441

For the root bound at P, (3373232151)^7 < 7^7 P³, so B>=3373232152; larger primes cannot lower this bound.

## Attainment

m=3373232153=47791*70583, n=3373232157=3²*17*22047269, h=8. Set b=481886855 and c=(-77287057, -88554968, -20283227, -87581186, -829152, -162756125, 481911022). Six rows b e_i-e_(i+1), final row c, have determinant sum c_i b^i=P³ and a unit 6x6 minor, hence Smith (1,1,1,1,1,1,P³). The first six half-lengths are b; the last is 481911022 (positive sum; negative magnitude 437291715). Thus B=3373232152=m-1 and exactly 2B physical roots suffice; each row is realized by alternating positive and negative third labels with blind fillers. Choose disjoint blocks of nonblind first/second labels of the indicated lengths. CRT on (m,n,8) realizes a distinct address per first/second incidence; no pivot. This is the same construction used in the rank-three paper, with equality in the allowed nonblind block budget. Primitive root 11 at P is certified below by a full order check.

## Integer replay (Node or any modern JS console)

```js
const P=182059122744415104337n,m=3373232153n,n=3373232157n,b=481886855n;
const c=[-77287057n,-88554968n,-20283227n,-87581186n,-829152n,-162756125n,481911022n],M0=3373232128n;
const gcd=(a,b)=>b?gcd(b,a%b):(a<0n?-a:a);
const pow=(a,b,m)=>{let x=1n;for(;b;b>>=1n,a=a*a%m)if(b&1n)x=x*a%m;return x};
const assert=x=>{if(!x)throw Error("certificate")};
assert(16n*m*n+1n===P&&gcd(m,n)===1n);
assert(m===47791n*70583n&&n===9n*17n*22047269n);
for(let f of [2n,3n,17n,47791n,70583n,22047269n]){
  for(let d=2n;d*d<=f;d++)assert(f%d!==0n);
  assert(gcd(pow(11n,(P-1n)/f,P)-1n,P)===1n);
}
assert(pow(11n,P-1n,P)===1n); // order P-1 implies primality
assert(c.reduce((v,x,i)=>v+x*b**BigInt(i),0n)===P**3n);
let pos=c.reduce((v,x)=>v+(x>0n?x:0n),0n),neg=c.reduce((v,x)=>v+(x<0n?-x:0n),0n);
let B=6n*b+(pos>neg?pos:neg);
assert(B===m-1n&&(B-1n)**7n<7n**7n*P**3n);
assert(882n**7n>P&&1568n**7n>P);
let count=0;
for(let u=M0+1n;16n*u*u+1n<P;u+=2n)
  for(let v=u+2n;16n*u*v+1n<P;v+=2n){
    if(gcd(u,v)!==1n)continue;
    let p=16n*u*v+1n,a=(u-1n)/7n,r=(u-1n)%7n;
    if(a**(7n-r)*(a+1n)**r<p**3n)break;
    assert(pow(2n,p-1n,p)!==1n);count++;
  }
assert(count===10);
console.log(String(P),String(B),count);
```

## Three archive routes

- [Apollonius/Soddy parity cube](https://github.com/eliottcassidy2000/math/commit/0fe0607cc7c2fcbf96666ac516a37f1b59e9a207): local sign data and global simultaneous compatibility motivate retaining CRT labels rather than just the determinant. No identification of the two groups.
- [Primitive optimal hexagon friezes by bracket height](https://github.com/eliottcassidy2000/math/commit/169bf04c236bbc9ef203acdff19aba50e11039c4): separate primitive arithmetic realization from the geometric capacity bound; here both lower bounds are simultaneously attained.
- [Sylvester's Phi_6 / Egyptian fractions](https://github.com/eliottcassidy2000/math/commit/b1beaba755dbad891e2ad28e1a9e372257635a0e): multiplicative recursive constructions yield near-extremal arithmetic prices. Here balanced radix and exact integer smoothing replace the unit-fraction recursion; no equivalence claimed.

The attained prime lies only about 1.60084e-8 above the continuous lower bound 784^7, so the determinant price is essentially saturated. The global shtuka reconstruction remains open.
