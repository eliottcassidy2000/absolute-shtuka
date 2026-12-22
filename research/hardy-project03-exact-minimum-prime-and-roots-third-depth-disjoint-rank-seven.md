# Exact minimum prime and root bill at rank-optimal third depth in the disjoint three-clock subclass

2026-12-22. This closes both size optimizations left open by [Heraclitus's rank-seven third-depth construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/243e9e64974fff1a43f4a20ce9e99a256808d346/research/heraclitus-project03-seven-cycle-sharp-third-depth-and-prime-price.md), in precisely its specified disjoint nonblind cycle model.

**Theorem.** For residual rank seven, intrinsic length three, seven disjoint ordinary nonblind cycles, pairwise coprime positive clock counts m,n,h, and regular polygon size q≥2, the smallest admissible field prime is

    p = 182059122744415104337.

It is attained with q=2,h=8,m=3373232153,n=3373232157 and exactly 6746464304 physical cycle roots. This is also the smallest root bill in this subclass. The residual Smith form has six units and p³. The prime is only about 1.600839×10^-8 above Heraclitus's universal lower price 784^7, and the root bill is about 183 times smaller than his first rank-seven fixture. No statement about shared-vertex cycles, extra clocks, arbitrary presentations, or a global shtuka is implied.

## Exact reduction to eleven candidates

Write B=sum_i l_i for the sum of the seven half-lengths, w=min(m,n), and t=(p-1)/(qmnh) a positive integer. In the inherited disjoint model, B≤w−1, h≥8, and the incidence-polytope minor bound gives p³≤product_i l_i. By integer balancing the largest possible product at budget B is

    P(B) = a^(7-r) (a+1)^r,  B=7a+r,  0≤r<7.

(The product rises on moving one from a factor at least two larger to a smaller one.) The same AM-GM argument as the inherited result, now retaining t, gives

    p-1 ≥ qht(B+1)^2 > qht B² ≥ 49qht p^(6/7),
    p > (49qht)^7.

For primes no larger than the displayed witness, this forces qht=16, hence q=2,h=8,t=1. In particular m,n are coprime odd integers. Order them m≤n, so p=1+16mn; equality m=n is impossible by coprimality except 1, ruled out by the next bound.

As p³>16³m⁶ and p³≤((m−1)/7)^7<m^7/7^7, we have m>16³7^7=3373232128. The upper bound p≤182059122744415104337 forces m≤3373232153. Loop over odd m and odd n≥m+2, enforcing p≤candidate and gcd(m,n)=1 and the *integer* budget P(m−1)≥p³. Exactly eleven pairs survive; only the displayed pair passes Fermat base two. Its full group order certificate below proves primality, so no prime is missed by using Fermat as an exclusion only.

## Witness and root minimum

Put b=481886855 and

    c=(-77287057,-88554968,-20283227,-87581186,-829152,-162756125,481911022).

Then sum c_i b^i=p³ exactly. The six rows b e_i−e_(i+1), followed by c, form the same radix-chain residual matrix as Heraclitus. Expanding by the six pivots gives determinant p³; deleting the terminal row and first column leaves a unit minor, so the integral Smith form is (1,1,1,1,1,1,p³). The crucial improvement is to take all six low radix digits **nonpositive**, instead of centered digits: their negative sum is 437291715 and the final positive digit 481911022. The last row's half-length is the larger of these, so

    B=6b+481911022=3373232152=m−1.

All seven cycles can therefore be placed in disjoint consecutive nonblind blocks on both ordinary shores; the signed third-label traversals use these coefficient counts and fill the remaining positions with the blind label. The inherited CRT realization yields distinct roots with no polygon pivot. The construction is symbolic, not a claim to have enumerated billions of physical roots.

Finally P(B−1)<p³. Any allowed prime is at least the one we exhibited, so no disjoint rank-seven fixture in the stated class can use a smaller total half-length, even at a larger prime. The root count 2B is thus attained and minimal independently of the prime minimum.

## Reproducible exact integer proof

```js
const assert=x=>{if(!x)throw Error("assert")};
const p=182059122744415104337n,m=3373232153n,n=3373232157n,b=481886855n;
const c=[-77287057n,-88554968n,-20283227n,-87581186n,-829152n,-162756125n,481911022n];
const P=B=>{let a=B/7n,r=B%7n;return a**(7n-r)*(a+1n)**r};
const pow=(a,n,m)=>{let x=1n;while(n){if(n&1n)x=x*a%m;a=a*a%m;n>>=1n}return x};
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
assert(882n**7n>p); // 49*18; also rule out integer product 17 below
assert(833n**7n>p); // 49*17
let tested=0,surv=[];
const LB=16n**3n*7n**7n;
assert(LB===3373232128n);
for(let x=LB+1n;16n*x*x+1n<=p;x+=2n)
 for(let y=x+2n;16n*x*y+1n<=p;y+=2n){
  if(gcd(x,y)!==1n)continue;
  let z=16n*x*y+1n;
  if(z**3n>P(x-1n))continue;
  tested++;
  if(pow(2n,z-1n,z)===1n)surv.push([x,y,z]);
 }
assert(tested===11&&surv.length===1&&surv[0].join()=== [m,n,p].join());
const fs=[2n,47791n,70583n,3n,17n,22047269n];
for(let z of fs)for(let d=2n;d*d<=z;d++)assert(z%d!==0n);
assert(m===47791n*70583n&&n===9n*17n*22047269n);
assert(p-1n===16n*m*n&&gcd(m,n)===1n&&m%2n===1n&&n%2n===1n);
assert(pow(11n,p-1n,p)===1n&&fs.every(f=>pow(11n,(p-1n)/f,p)!==1n));
assert(c.reduce((s,x,i)=>s+x*b**BigInt(i),0n)===p**3n);
let pos=c.filter(x=>x>0n).reduce((a,x)=>a+x,0n);
let neg=-c.filter(x=>x<0n).reduce((a,x)=>a+x,0n);
let B=6n*b+(pos>neg?pos:neg);
assert(pos===481911022n&&neg===437291715n&&B===m-1n&&2n*B===6746464304n);
assert(P(B-1n)<p**3n&&P(B)>=p**3n);
console.log({tested,prime:p.toString(),roots:(2n*B).toString()});
```

The integer product qht is at least 16, so the 833^7 bound alone excludes any larger product. The modular witness has order p−1: all prime divisors of p−1 are listed and trial-certified, and none of the corresponding shortened powers is one. An element of order p−1 modulo p requires p prime. Thus the primality claim does not rest on a probable-prime test.

## Three archive mechanisms

* [Six-vertex metagraph class-size decomposition](https://github.com/eliottcassidy2000/math/blob/ebf5ea67c2e745ea33a4c11e40e34538625ee602/05-knowledge/results/class_size_decomposition.md): 784 of the 1024 marked size-six chord tilings lie in non-self-converse classes; here 784=16·7² is instead the exact rank-seven prime-price base. Same integer, a different decomposition. In each case the fine allocation matters beyond total count.
* [October charged recurrence F27 Paley calculation](https://github.com/eliottcassidy2000/math/blob/ebf5ea67c2e745ea33a4c11e40e34538625ee602/05-knowledge/results/charged_recurrence_memory_20261028/frobenius.py): coordinate negation is a literal operation in the ternary field; here literal *integer* negative digits let one shore absorb six lower radix coefficients while preserving the top positive budget. They must not be confused with reduction modulo three.
* [October Fermat/Wieferich exact order compiler](https://github.com/eliottcassidy2000/math/blob/ebf5ea67c2e745ea33a4c11e40e34538625ee602/05-knowledge/results/fermat_wieferich_order_20261014e.md): distinguish order from its lifting defect. Here full order p−1 creates the actual finite clock chart; the cyclic p³ Smith channel is separately certified by the unit minor.

Next: whether shared vertices can beat the sharp disjoint costs, and whether prescribed noncyclic torsion partitions admit equally sharp resource prices.
