# Exact minimum prime and root budget for seven disjoint tame cycles at depth three

**Scope:** saturated prime-field three-clock model, q=2, pairwise coprime coset counts (m,n,h), seven vertex-disjoint ordinary nonblind cycles on the first two shores, residual rank seven and intrinsic p-torsion length at least three. This is the disjoint subclass of [Heraclitus's rank-seven theorem and fixture](https://github.com/eliottcassidy2000/absolute-shtuka/blob/243e9e64974fff1a43f4a20ce9e99a256808d346/research/heraclitus-project03-seven-cycle-sharp-third-depth-and-prime-price.md), using [Parmenides's incidence-polytope minor bound](https://github.com/eliottcassidy2000/abstract-structures/blob/4c007674b102d46b9c9030ff0535e75019a812be/abstract-concepts/project03-cycle-minor-polytope-and-sharp-disjoint-three-cycle-prime.md). It does not constrain shared-vertex cycle fixtures.

The exact least prime is

    p0 = 182059122744415104337
    m = 3373232153, n = 3373232157, h = 8,

and the exact least physical root count in this entire subclass is **6,746,464,304**. Both minima are attained by the same single cyclic p³ channel (Smith 1,1,1,1,1,1,p³). The root bank is specified symbolically and not individually enumerated.

## 1. Narrowing the entire prime search

Let B be the sum of the seven half-cycle lengths. Relabel m<=n. We have h>=8, B<=m-1, and p³<=product(lengths)<=(B/7)^7 by the single-clock determinant polytope. Write p-1=2kmnh, k>=1. In particular

    p-1 >= 2kh(B+1)^2,
    p > (2kh*49)^7.

This is Heraclitus's bound with the multiplicity k retained. For p<=p0, already (18*49)^7>p0, so kh=8 and necessarily k=1,h=8. Hence m,n are odd and coprime, with n>=m+2 (m>1). Since p>16m², the determinant bound forces

    16³ m⁶ * 7⁷ < (m-1)^7 < m^7,
    m > 16³*7⁷ = 3373232128.

Moreover p=16mn+1<=p0. Enumerate odd m starting from 3373232129, odd n>=m+2 under the above product ceiling. There are just 182 candidate pairs, 156 coprime, and only eleven satisfy 7⁷ p³ <= (m-1)^7. Ordered by p, these eleven (m,n,p) are:

    3373232141 3373232143 182059121341150530609
    3373232143 3373232145 182059121557037387761
    3373232145 3373232147 182059121772924245041
    3373232147 3373232149 182059121988811102449
    3373232147 3373232151 182059122096754531153
    3373232149 3373232151 182059122204697959985
    3373232149 3373232153 182059122312641388753
    3373232151 3373232153 182059122420584817649
    3373232151 3373232155 182059122528528246481
    3373232153 3373232155 182059122636471675441
    3373232153 3373232157 182059122744415104337

The first ten fail the Fermat congruence 2^(p-1)=1 mod p. The last has prime factorization of p0-1

    2^4 * 47791 * 70583 * 3^2 * 17 * 22047269.

Every listed factor is prime by trial division. The residue 11 has multiplicative order p0-1 (check the order at each distinct prime factor). An element with this order modulo a positive integer p0 forces p0 to be prime: its unit group has at most p0-1 elements, with equality only for primes. Thus there is no smaller prime satisfying even the necessary geometric conditions.

## 2. One-sided signed digits attain the exact price

The prior fixture used balanced digits and huge m,n. At the metric boundary that wastes capacity on both sides of the last row. Instead make all six low radix digits nonpositive, using repeated ceiling division, while searching the common radix near (m-1)/7.

For the above p0 take b=481886855 and

    c=(-77287057,-88554968,-20283227,-87581186,
       -829152,-162756125,481911022).

Then sum_(i=0)^6 c_i b^i=p0³. Form six rows b e_i-e_(i+1) for i=0,...,5 followed by c. The determinant is p0³, and the first six rows on the last six columns give unit determinant. Hence Smith is exactly (1,1,1,1,1,1,p0³).

Each of the first six disjoint cycles has half-length b; the last row has positive sum 481911022 and negative magnitude 437291715, so it uses half-length 481911022. Fill unused negative or positive places with the blind third-shore label, as in the source construction. Total half-length B=6b+481911022=3373232152=m-1. The first two shores have m-1 and n-1 nonblind labels, so the 7 consecutive disjoint blocks fit. Pairwise coprimality of m,n,8 provides the CRT assignment of every distinct (first,second,third)-label tuple to a distinct root of the q=2 power chart. Within a cycle, consecutive first/second pairs are distinct; across cycles their first two shores are disjoint. Thus no physical root is duplicated. The saturated local chart and its unit eliminations are exactly those of the preceding theorem. No claim of a global shtuka is made.

## 3. Simultaneous minimal root count

For any allowed fixture, p>=p0. By AM-GM and the minor bound,

    B^7 >= 7^7 p^3 >= 7^7 p0^3.

Direct integer comparison gives (3373232151)^7 < 7^7 p0³ <= (3373232152)^7. Therefore B>=3373232152 and roots=2B>=6746464304. Our fixture hits equality, so no larger prime can lower the root budget either. The prime is only about 1.6e-8 above the preceding analytic lower bound 784^7, and the number of roots drops by a factor greater than 180 relative to the previous construction. This does not prove the prime/root price at other ranks or if cycles overlap.

## Exact standalone replay (JavaScript BigInt)

```js
const p0=182059122744415104337n,m0=3373232153n,n0=3373232157n;
const b=481886855n,c=[-77287057n,-88554968n,-20283227n,-87581186n,
                     -829152n,-162756125n,481911022n];
function gcd(a,b){while(b)[a,b]=[b,a%b];return a;}
function pow(a,b,m){let x=1n;while(b){if(b&1n)x=x*a%m;a=a*a%m;b>>=1n;}return x;}
function primeTrial(n){if(n<2n)return false;for(let d=2n;d*d<=n;d++)if(n%d===0n)return false;return true;}
const assert=x=>{if(!x)throw Error("certificate failure");};
assert(16n**3n*7n**7n===3373232128n);
assert((18n*49n)**7n>p0);
let pairs=0,coprime=0,feasible=0,atP0=0;
for(let m=3373232129n;16n*m*(m+2n)+1n<=p0;m+=2n)
 for(let n=m+2n;16n*m*n+1n<=p0;n+=2n){
  pairs++;if(gcd(m,n)!==1n)continue;coprime++;
  const p=16n*m*n+1n;
  if(7n**7n*p**3n>(m-1n)**7n)continue;
  feasible++;
  if(p<p0)assert(pow(2n,p-1n,p)!==1n);
  else {assert(m===m0&&n===n0);atP0++;}
 }
assert(pairs===182&&coprime===156&&feasible===11&&atP0===1);
const factors=[2n,47791n,70583n,3n,17n,22047269n];
assert(factors.every(primeTrial));
assert(p0-1n===16n*47791n*70583n*9n*17n*22047269n);
assert(p0===16n*m0*n0+1n&&gcd(m0,n0)===1n&&m0%2n===1n&&n0%2n===1n);
assert(pow(11n,p0-1n,p0)===1n&&factors.every(f=>pow(11n,(p0-1n)/f,p0)!==1n));
assert(c.reduce((a,x,i)=>a+x*b**BigInt(i),0n)===p0**3n);
const pos=c.filter(x=>x>0n).reduce((s,x)=>s+x,0n);
const neg=-c.filter(x=>x<0n).reduce((s,x)=>s+x,0n);
const B=6n*b+(pos>neg?pos:neg);
assert(B===m0-1n&&B<n0&&2n*B===6746464304n);
assert((B-1n)**7n<7n**7n*p0**3n&&7n**7n*p0**3n<=B**7n);
```

## Three fresh historical mechanisms

* [June S2 higher-Rédei digit tower](https://github.com/eliottcassidy2000/math/blob/d6d9df2f24ad66bc5274157714802923bda12c18/01-canon/theorems/THM-466-the-2-adic-digits-of-H-are-odd-cycle-collection-counts.md) keeps digit levels and disjoint cycles separate until the final integer evaluation. Here the six signed radix digits are marked cycle rows; it is the exact carry expansion, not a formal binary analogy, that certifies the determinant.
* [July S308 even-graph dual Smith diagram](https://github.com/eliottcassidy2000/math/blob/9765e052b15809773dc9207ff4ec48691703d8f7/04-computation/en_dual_smith_diagram_opus_S308.py) distinguished cut/cycle algebraic duality from reciprocal electrical resistance. Here too the rank budget and the physical root metric are different quantities, and both need their own lower bounds.
* [July AMM12592 Catalan substitution carry ladder](https://github.com/eliottcassidy2000/math/blob/7eaf7167be54ce10d8da04d557109ccc7bc406dc/01-canon/theorems/THM-3009-archimedean-floor-for-balanced-block-extractors.md) reduces its polynomial block identity to an adic expansion with separate signed coefficient budgets. The corresponding choice here is nonpositive low digits rather than symmetric digits; it reduces the last row's maximum signed load without touching the determinant.

All arithmetic checks above were replayed with exact integers. This closes the depth-three disjoint-rank-optimal metric optimization in the stated local model.
